"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

type TradesMenuProps = {
  /** The trade pages, in the order to list them. The header passes these in from content/trades.ts. */
  items: { href: string; label: string }[];
};

/**
 * "Trades" in the header menu: a button that opens a short list of the trade pages.
 *
 * A click opens and closes it. Escape closes it and puts the keyboard back on the button.
 * A click anywhere else, tabbing out of it, choosing a page, and arriving on another page all close it.
 * The links are in the page's HTML whether the list is open or not, so search engines always see them.
 */
export function TradesMenu({ items }: TradesMenuProps) {
  const pathname = usePathname();
  // The page the list was opened on. Remembering the page, not just "open", closes it by itself when the page changes.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(event.target as Node)) setOpenOn(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      className="menu"
      ref={wrap}
      onBlur={(event) => {
        // Tabbing out closes the list. A blur with nowhere to go (a mouse press in some browsers) is left
        // to the click handlers, so a link is never hidden between the press and the release.
        const next = event.relatedTarget as Node | null;
        if (next && !event.currentTarget.contains(next)) setOpenOn(null);
      }}
    >
      <button
        ref={button}
        type="button"
        className="menu__button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        <span className="menu__label">Trades</span>
        <svg className="menu__chevron" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul id={listId} className="menu__list" hidden={!open}>
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpenOn(null)}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
