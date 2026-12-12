"use client";

import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

export function HeaderActions({ reader }: { reader: boolean }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const prefix = reader ? "/" : "";

  useEffect(() => {
    if (!open) return;
    function onOutside(event: Event) {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    }
    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  return (
    <nav className="header-nav" aria-label="主导航" ref={menu}>
      <button ref={button} type="button" className="icon-button menu-toggle" aria-label={open ? "收起导航" : "展开导航"} aria-controls="menu-links" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <List size={23} />}
      </button>
      <div id="menu-links" className={open ? "is-open" : ""}>
        <Link href={prefix + "#chapters"} onClick={() => setOpen(false)}>手册目录</Link>
        <Link href={prefix + "#tasks"} onClick={() => setOpen(false)}>按任务查阅</Link>
        <Link href={prefix + "#appendix"} onClick={() => setOpen(false)}>附录速查</Link>
        <a href="https://github.com/xiiiblue/hive-acdl" target="_blank" rel="noopener noreferrer" className="mobile-repo" onClick={() => setOpen(false)}>GitHub</a>
      </div>
    </nav>
  );
}
