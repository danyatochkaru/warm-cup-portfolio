"use client";

import { useState } from "react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from "@/data/menu";

function formatPrice(price: number): string {
  return `${price} ₽`;
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("coffee");

  const visibleItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory,
  );

  return (
    <section id="menu" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-caramel uppercase tracking-widest text-xs font-semibold">
          Меню кофейни
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl text-coffee">
          Что подаём
        </h2>
        <p className="mt-4 text-muted max-w-2xl">
          Кофе варим на свежей обжарке, десерты печём каждое утро, а завтраки
          подаём весь день.
        </p>

        <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={
                  isActive
                    ? "rounded-full border bg-coffee text-cream border-coffee px-5 py-2.5 text-sm font-medium transition"
                    : "rounded-full border bg-card text-coffee border-coffee/15 px-5 py-2.5 text-sm font-medium transition hover:border-caramel hover:text-caramel"
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div
          key={activeCategory}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-3 rounded-3xl border border-coffee/10 bg-card p-6 shadow-sm transition hover:shadow-md"
            >
              <h3 className="font-display text-xl text-coffee">{item.name}</h3>
              <p className="flex-1 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="rounded-full bg-latte/70 px-3 py-1 text-xs font-medium text-coffee">
                  {item.serving}
                </span>
                <span className="text-lg font-semibold text-caramel">
                  {formatPrice(item.price)}
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted">
          Цены указаны в рублях. Если у вас аллергия на какой-то продукт —
          скажите бариста, подберём альтернативу.
        </p>
      </div>
    </section>
  );
}
