"use client";

import { useEffect, useState } from "react";
import TransactionsPage from "@/app/transactions/page";

export const SECTION_IDS = ["overview", "transactions"];

const sections = [
  { id: "transactions", Content: TransactionsPage },
];

// which section is in the middle of the screen
export function useActiveSection() {
  const [active, setActive] = useState("overview");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActive(entry.target.id);
          window.dispatchEvent(new CustomEvent("pb:section", { detail: entry.target.id }));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function PageSections() {
  const [versions, setVersions] = useState<Record<string, number>>({});

  // after any database change, reload the other sections so their numbers stay correct
  useEffect(() => {
    const originalFetch = window.fetch;
    let timer: ReturnType<typeof setTimeout>;
    window.fetch = async (input, init) => {
      const response = await originalFetch(input, init);
      const url = input instanceof Request ? input.url : String(input);
      const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
      if (response.ok && url.includes("/rest/v1/") && ["POST", "PATCH", "DELETE"].includes(method)) {
        clearTimeout(timer);
        timer = setTimeout(() => window.dispatchEvent(new Event("pb:data")), 1000);
      }
      return response;
    };
    const reload = () => {
      const middle = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
      const current = middle?.closest(".pb-section")?.id;
      setVersions((old) => {
        const next = { ...old };
        // never reload the section in use
        SECTION_IDS.filter((id) => id !== current).forEach((id) => {
          next[id] = (next[id] ?? 0) + 1;
        });
        return next;
      });
    };
    window.addEventListener("pb:data", reload);
    // a new transaction from the add dialog: reload every section, including the visible one
    const reloadAll = () =>
      setVersions((old) =>
        Object.fromEntries(SECTION_IDS.map((id) => [id, (old[id] ?? 0) + 1]))
      );
    window.addEventListener("pb:added", reloadAll);
    // open the section named in the address, e.g. /#transactions
    const jump = setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 600);
    return () => {
      window.fetch = originalFetch;
      window.removeEventListener("pb:data", reload);
      window.removeEventListener("pb:added", reloadAll);
      clearTimeout(timer);
      clearTimeout(jump);
    };
  }, []);

  return (
    <>
      {sections.map(({ id, Content }) => (
        <div key={id} id={id} className="pb-section">
          <Content key={versions[id] ?? 0} />
        </div>
      ))}
    </>
  );
}
