"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { findChapter } from "@/lib/content";

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  return () => window.removeEventListener("storage", update);
}

function lastChapter() {
  try {
    return localStorage.getItem("acdl-chapter");
  } catch {
    return null;
  }
}

export function ResumeReading() {
  const last = useSyncExternalStore(subscribe, lastChapter, () => null);
  const chapter = last && findChapter(last);
  return chapter ? (
    <Link href={`/chapters/${chapter.id}`}>继续阅读 · {chapter.title}<ArrowRight size={16} /></Link>
  ) : <span>12章正文 · 3篇附录</span>;
}
