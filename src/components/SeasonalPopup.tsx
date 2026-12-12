"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "warm-cup-seasonal-popup-dismissed";

export default function SeasonalPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      dismissed = false;
    }
    if (dismissed) return;
    const timer = window.setTimeout(() => setVisible(true), 5000);
    return () => window.clearTimeout(timer);
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // localStorage может быть недоступен — просто скрываем на эту сессию
    }
  }

  function handleCtaClick() {
    dismiss();
    window.dispatchEvent(new CustomEvent("warm-cup:open-seasonal"));
    const menu = document.getElementById("menu");
    if (menu) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      menu.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Предложение попробовать сезонное меню"
      className="popup-enter fixed inset-x-4 bottom-4 z-[90] rounded-3xl border border-coffee/10 bg-card p-5 shadow-xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-80"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Закрыть"
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-coffee transition hover:bg-latte/60"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-4 w-4" aria-hidden="true">
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </svg>
      </button>
      <p className="text-xs font-semibold uppercase tracking-widest text-caramel">Сезонное меню</p>
      <p className="mt-2 pr-6 leading-relaxed text-coffee">
        Загляните в сезонное меню — там пряничный латте, какао с маршмеллоу и штоллен.
      </p>
      <button
        type="button"
        onClick={handleCtaClick}
        className="mt-4 rounded-full bg-caramel px-5 py-2.5 text-sm font-medium text-card transition hover:bg-caramel/85"
      >
        Смотреть сезонное меню
      </button>
    </div>
  );
}
