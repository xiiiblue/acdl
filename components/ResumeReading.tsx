"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { findChapter } from "@/lib/content";

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("pageshow", update);
  };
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
  const resume = chapter && chapter.id !== "04" && chapter.id !== "01" ? chapter : null;
  return (
    <Link className="primary" href={`/chapters/${resume?.id ?? "01"}`} title={resume?.title}>
      {resume ? `续读${resume.label}` : "开始阅读"}<ArrowRight size={19} weight="bold" />
    </Link>
  );
}
