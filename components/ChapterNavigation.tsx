"use client";

import Link from "next/link";
import { CaretDown, ListBullets, TextAlignLeft } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { groups } from "@/lib/guide";

type Props = { currentId: string; toc: { title: string; id: string }[] };

export function ChapterNavigation({ currentId, toc }: Props) {
  const [open, setOpen] = useState<"chapters" | "toc" | null>(null);
  const [active, setActive] = useState("");
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { localStorage.setItem("acdl-chapter", currentId); } catch { /* 关闭本地存储时仍可正常阅读。 */ }
    const nav = menu.current?.querySelector<HTMLElement>("#reader-chapters");
    const current = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !current) return;
    const observer = new ResizeObserver(() => {
      if (!nav.clientHeight) return;
      const top = current.offsetTop - nav.scrollTop;
      if (top < 0 || top + current.offsetHeight > nav.clientHeight) {
        nav.scrollTop = current.offsetTop - nav.clientHeight / 2;
      }
    });
    observer.observe(nav);
    return () => observer.disconnect();
  }, [currentId]);

  useEffect(() => {
    const headings = toc.map(item => document.getElementById(item.id));
    function update() {
      let id = "";
      for (const heading of headings) {
        if (!heading || heading.getBoundingClientRect().top > 160) break;
        id = heading.id;
      }
      setActive(id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [toc]);

  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (!menu.current?.contains(event.target as Node)) setOpen(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        menu.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        setOpen(null);
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div className="chapter-navigation" ref={menu}>
      <div className="reading-tools">
        <button type="button" aria-expanded={open === "chapters"} aria-controls="reader-chapters" onClick={() => setOpen(open === "chapters" ? null : "chapters")}>
          <ListBullets size={17} />章节目录<CaretDown size={13} />
        </button>
        <button type="button" aria-expanded={open === "toc"} aria-controls="reader-toc" onClick={() => setOpen(open === "toc" ? null : "toc")}>
          <TextAlignLeft size={17} />本章目录<CaretDown size={13} />
        </button>
      </div>
      <nav className={open === "chapters" ? "is-open" : ""} id="reader-chapters" aria-label="章节导航">
        {groups.map(group => (
          <div key={group.id}>
            <p>{group.title}</p>
            {group.items.map(item => (
              <Link prefetch={false} aria-current={item.id === currentId ? "page" : undefined} href={`/chapters/${item.id}`} key={item.id} onClick={() => setOpen(null)}>
                <span>{group.id === "A" ? item.label.slice(-1) : item.id}</span>{item.title}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <nav className={open === "toc" ? "is-open" : ""} id="reader-toc" aria-label="本章目录">
        <p>本章目录</p>
        {toc.map(item => (
          <a href={`#${item.id}`} key={item.id} onClick={() => setOpen(null)} aria-current={item.id === active ? "location" : undefined}>{item.title}</a>
        ))}
      </nav>
    </div>
  );
}
