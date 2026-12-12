"use client";

import { Moon, Sun } from "@phosphor-icons/react";

export function ThemeToggle() {
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("acdl-theme", next); } catch { /* 浏览器关闭了本地存储。 */ }
  }

  return (
    <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label="切换明暗主题" title="切换明暗主题">
      <Moon className="theme-icon-light" size={20} />
      <Sun className="theme-icon-dark" size={20} />
    </button>
  );
}
