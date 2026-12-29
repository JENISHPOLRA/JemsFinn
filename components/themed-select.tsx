"use client";

import { Check, ChevronDown } from "lucide-react";
import { Children, isValidElement, ReactNode, SelectHTMLAttributes, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Option = { value: string; label: ReactNode; disabled?: boolean };

function readOptions(children: ReactNode): Option[] {
  return Children.toArray(children).flatMap((child): Option[] => {
    if (!isValidElement(child)) return [];
    const props = child.props as { value?: string | number; children?: ReactNode; disabled?: boolean };
    if (child.type !== "option") return readOptions(props.children);
    return [{ value: String(props.value ?? props.children), label: props.children, disabled: props.disabled }];
  });
}

/** A themed drop-in for <select>: same props and <option> children. */
export default function ThemedSelect({ value, onChange, children, className = "", disabled, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ left: number; width: number; top?: number; bottom?: number; max: number } | null>(null);
  const options = readOptions(children);
  const selected = options.find((o) => o.value === String(value ?? "")) ?? options[0];

  const open = () => {
    const r = button.current!.getBoundingClientRect();
    const width = Math.max(r.width, 180);
    const below = window.innerHeight - r.bottom - 16;
    const up = below < 220 && r.top > below;
    setBox({
      width,
      left: Math.max(8, Math.min(r.left, window.innerWidth - width - 8)),
      ...(up ? { bottom: window.innerHeight - r.top + 6 } : { top: r.bottom + 6 }),
      max: Math.min(280, up ? r.top - 16 : below),
    });
  };

  useEffect(() => {
    if (!box) return;
    menu.current?.querySelector<HTMLButtonElement>('[aria-selected="true"], button:not(:disabled)')?.focus();
    const close = (e: Event) => {
      if (!menu.current?.contains(e.target as Node) && !button.current?.contains(e.target as Node)) setBox(null);
    };
    const resize = () => setBox(null);
    document.addEventListener("pointerdown", close);
    document.addEventListener("scroll", close, true);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", resize);
    };
  }, [box]);

  const keys = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" || e.key === "Tab") {
      e.stopPropagation();
      setBox(null);
      button.current?.focus();
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = Array.from(menu.current!.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"));
    const next = items.indexOf(document.activeElement as HTMLButtonElement) + (e.key === "ArrowDown" ? 1 : -1);
    items[(next + items.length) % items.length]?.focus();
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        id={rest.id}
        aria-label={rest["aria-label"]}
        aria-haspopup="listbox"
        aria-expanded={!!box}
        disabled={disabled}
        onClick={() => (box ? setBox(null) : open())}
        className={`${className} pb-select inline-flex items-center justify-between gap-3 text-left disabled:opacity-50`}
      >
        <span className="truncate">{selected?.label}</span>
        <ChevronDown size={16} className={`shrink-0 text-[var(--accent)] transition-transform ${box ? "rotate-180" : ""}`} />
      </button>

      {box &&
        createPortal(
          <div
            ref={menu}
            role="listbox"
            onKeyDown={keys}
            onClick={(e) => e.stopPropagation()}
            style={{ left: box.left, width: box.width, top: box.top, bottom: box.bottom, maxHeight: box.max }}
            className="fixed z-[100] overflow-y-auto rounded-xl border border-[var(--border)] bg-[#ffffff] p-1.5 shadow-2xl"
          >
            {options.map((o) => (
              <button
                key={o.value}
                type="button"
                role="option"
                aria-selected={o.value === selected?.value}
                disabled={o.disabled}
                onClick={() => {
                  setBox(null);
                  button.current?.focus();
                  onChange?.({ target: { value: o.value } } as React.ChangeEvent<HTMLSelectElement>);
                }}
                className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[var(--text-primary)] outline-none hover:bg-[var(--surface-hover)] focus:bg-[var(--surface-hover)] disabled:text-[var(--text-muted)] aria-selected:text-[var(--accent)]"
              >
                <span>{o.label}</span>
                {o.value === selected?.value && <Check size={15} className="shrink-0" />}
              </button>
            ))}
          </div>,
          document.body
        )}
    </>
  );
}
