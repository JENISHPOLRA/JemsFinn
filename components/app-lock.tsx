"use client";
import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { createClient } from "@/lib/services/client";

// A screen lock for this device only. It hides the app; the account is still protected by the Supabase login.
const KEY = "pb-lock";
type Lock = { salt: string; hash: string; face?: string };
type Mode = "checking" | "open" | "locked" | "new" | "confirm" | "manage";

const b64 = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b)));
const bytes = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const random = () => crypto.getRandomValues(new Uint8Array(32));
const read = (): Lock | null => { try { return JSON.parse(localStorage.getItem(KEY) ?? "null"); } catch { return null; } };
const write = (l: Lock) => localStorage.setItem(KEY, JSON.stringify(l));

async function hashPin(pin: string, salt: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
  return b64(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: bytes(salt), iterations: 100000 }, key, 256));
}

export default function AppLock({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("checking");
  const [pin, setPin] = useState("");
  const [first, setFirst] = useState("");
  const [note, setNote] = useState("");
  const [tries, setTries] = useState(0);
  const [wait, setWait] = useState(false);

  // decide before the first paint, so the cover does not linger
  useLayoutEffect(() => {
    setMode(read() && location.pathname !== "/login" ? "locked" : "open");
  }, []);

  useEffect(() => {
    const go = (m: Mode) => { setPin(""); setNote(""); setMode(m); };
    let hidden = 0;
    const seen = () => {
      if (document.visibilityState === "hidden") hidden = Date.now();
      else if (hidden && Date.now() - hidden > 30000 && read() && location.pathname !== "/login") go("locked");
    };
    const setup = () => go(read() ? "manage" : "new");
    document.addEventListener("visibilitychange", seen);
    addEventListener("pb:lock", setup);
    return () => { document.removeEventListener("visibilitychange", seen); removeEventListener("pb:lock", setup); };
  }, []);

  async function enter(value: string) {
    setPin(value);
    if (value.length < 4) return;
    if (mode === "new") { setFirst(value); setPin(""); setNote(""); setMode("confirm"); return; }
    if (mode === "confirm") {
      if (value !== first) { setPin(""); setMode("new"); setNote("PINs did not match. Try again."); return; }
      const salt = b64(random());
      write({ salt, hash: await hashPin(value, salt) });
      setPin(""); setNote(""); setMode("manage"); return;
    }
    const lock = read();
    if (lock && (await hashPin(value, lock.salt)) !== lock.hash) {
      setPin("");
      const n = tries + 1;
      setTries(n);
      if (n % 5) return setNote("Wrong PIN");
      setWait(true); setNote("Too many tries. Wait 30 seconds.");
      setTimeout(() => { setWait(false); setNote(""); }, 30000);
      return;
    }
    setTries(0); setPin(""); setNote(""); setMode("open");
  }

  async function addFace() {
    try {
      const c = (await navigator.credentials.create({ publicKey: {
        challenge: random(), rp: { name: "Jemsfinn" }, user: { id: random(), name: "jemsfinn", displayName: "Jemsfinn" },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }],
        authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required" },
      } })) as PublicKeyCredential;
      write({ ...read()!, face: b64(c.rawId) });
      setNote("Face ID / Touch ID is on.");
    } catch { setNote("Could not set up Face ID here. Your PIN still works."); }
  }

  async function useFace() {
    try {
      await navigator.credentials.get({ publicKey: { challenge: random(), userVerification: "required", allowCredentials: [{ type: "public-key", id: bytes(read()!.face!) }] } });
      setNote(""); setMode("open");
    } catch { setNote("Face ID did not work. Enter your PIN."); }
  }

  async function forgot() {
    const { error } = await createClient().auth.signOut({ scope: "local" });
    if (error) return setNote("Could not log out. Check your connection.");
    localStorage.removeItem(KEY);
    location.href = "/login";
  }

  const locked = mode === "locked" || mode === "checking";
  const keypad = mode === "locked" || mode === "new" || mode === "confirm";
  return (
    <>
      <div inert={mode !== "open"} className="contents">{children}</div>
      {mode !== "open" && (
        <div role="dialog" aria-modal="true" aria-label="App lock" className="fixed inset-0 z-[300] flex flex-col items-center justify-center gap-5 bg-[#0d0c13] p-6 text-center text-[#f4fafc]">
          <img src="/logo.svg" alt="" className="h-16 w-16" />
          {mode !== "checking" && <h2 className="text-lg font-bold">{{ locked: "Enter your PIN", new: "Choose a 4-digit PIN", confirm: "Enter it again", manage: "App lock is on" }[mode as "locked"]}</h2>}
          {mode === "checking" && (
            <>
              <p className="text-sm opacity-70">Opening…</p>
              {/* a plain link, so it works even if the app's scripts never loaded */}
              <a href="" className="pb-late rounded-full border border-white/20 px-5 py-2 text-sm">Taking too long? Reload</a>
            </>
          )}
          {keypad && (
            <>
              <div aria-label={`${pin.length} of 4 digits entered`} className="flex gap-4">{[0, 1, 2, 3].map((i) => <span key={i} className={`h-3 w-3 rounded-full border border-[#ff9152] ${i < pin.length ? "bg-[#ff9152]" : ""}`} />)}</div>
              <div className="grid grid-cols-3 gap-3">
                {["1","2","3","4","5","6","7","8","9","","0","⌫"].map((k) => k ? (
                  <button key={k} disabled={wait} onClick={() => k === "⌫" ? setPin(pin.slice(0, -1)) : enter(pin + k)} className="h-16 w-16 rounded-full bg-white/10 text-2xl active:bg-white/25 disabled:opacity-40">{k}</button>
                ) : <span key="gap" />)}
              </div>
            </>
          )}
          <p role="status" className="min-h-5 text-sm text-[#ff9152]">{note}</p>
          {mode === "locked" && read()?.face && <button onClick={useFace} className="rounded-full bg-[#ff9152] px-6 py-3 font-bold text-[#ffffff]">Unlock with Face ID</button>}
          {mode === "manage" && (
            <>
              <button onClick={addFace} className="rounded-full bg-[#ff9152] px-6 py-3 font-bold text-[#ffffff]">{read()?.face ? "Set up Face ID again" : "Turn on Face ID"}</button>
              <button onClick={() => { localStorage.removeItem(KEY); setMode("open"); }} className="text-sm text-red-300">Turn off app lock</button>
            </>
          )}
          {mode === "locked" && <button onClick={forgot} className="text-sm opacity-60">Forgot PIN? Log out</button>}
          {!locked && <button onClick={() => setMode("open")} className="text-sm opacity-70">{mode === "manage" ? "Done" : "Cancel"}</button>}
        </div>
      )}
    </>
  );
}
