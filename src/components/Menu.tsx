"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/Modal";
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
  const [fullOpen, setFullOpen] = useState(false);

  useEffect(() => {
    const handler = () => setActiveCategory("seasonal");
    window.addEventListener("warm-cup:open-seasonal", handler);
    return () => window.removeEventListener("warm-cup:open-seasonal", handler);
  }, []);

  const visibleItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory,
  );

  const previewItems = visibleItems.slice(0, 6);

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
          подаём весь день. И обновляем сезонное меню — сейчас это зимние
          напитки и выпечка.
        </p>

        <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const isSeasonal = cat.id === "seasonal";
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={
                  isActive
                    ? "rounded-full border bg-coffee text-cream border-coffee px-5 py-2.5 text-sm font-medium transition"
                    : isSeasonal
                      ? "rounded-full border border-caramel bg-linear-to-r from-caramel/25 to-latte px-5 py-2.5 text-sm font-semibold text-coffee shadow-sm transition hover:from-caramel/40 hover:to-caramel/20"
                      : "rounded-full border bg-card text-coffee border-coffee/15 px-5 py-2.5 text-sm font-medium transition hover:border-caramel hover:text-caramel"
                }
              >
                {isSeasonal ? (
                  <span
                    aria-hidden="true"
                    className={isActive ? "mr-1.5 text-cream" : "mr-1.5 text-caramel"}
                  >
                    ✦
                  </span>
                ) : null}
                {cat.label}
              </button>
            );
          })}
        </div>

        <div
          key={activeCategory}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {previewItems.map((item) => (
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

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setFullOpen(true)}
            className="rounded-full border border-coffee/20 bg-card px-7 py-3 font-medium text-coffee transition hover:border-caramel hover:text-caramel"
          >
            Смотреть полное меню
          </button>
        </div>

        <p className="mt-8 text-sm text-muted">
          Цены указаны в рублях. Если у вас аллергия на какой-то продукт —
          скажите бариста, подберём альтернативу.
        </p>
      </div>

      <Modal
        open={fullOpen}
        onClose={() => setFullOpen(false)}
        title="Полное меню"
        wide
      >
        <div className="space-y-10">
          {MENU_CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <h3 className="font-display text-2xl text-coffee">{cat.label}</h3>
              <ul className="mt-4 divide-y divide-coffee/10">
                {MENU_ITEMS.filter((item) => item.category === cat.id).map(
                  (item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-4 py-3"
                    >
                      <div>
                        <div className="font-medium text-coffee">
                          {item.name}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-semibold text-caramel">
                          {formatPrice(item.price)}
                        </div>
                        <div className="mt-1 text-xs text-muted">
                          {item.serving}
                        </div>
                      </div>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
      </Modal>
    </section>
  );
}
