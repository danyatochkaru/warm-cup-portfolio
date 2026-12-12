"use client";

import { useState } from "react";
import Modal from "@/components/Modal";

type LegalDoc = "privacy" | "offer";

const NAV_LINKS = [
  { href: "#menu", label: "Меню" },
  { href: "#about", label: "О нас" },
  { href: "#gallery", label: "Галерея" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#contacts", label: "Контакты" },
];

export default function Footer() {
  const [legalDoc, setLegalDoc] = useState<LegalDoc | null>(null);

  return (
    <footer className="border-t border-coffee/10 bg-latte/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 py-12 md:grid-cols-3">
          <div>
            <div className="font-display text-xl text-coffee">Тёплая чашка</div>
            <p className="mt-3 text-sm text-muted">
              Маленькая кофейня в центре города: свежая обжарка, завтраки весь
              день и десерты каждое утро.
            </p>
            <div className="mt-5 flex flex-col items-start gap-2 text-sm">
              <span className="font-semibold text-coffee">
                Правовая информация
              </span>
              <button
                type="button"
                onClick={() => setLegalDoc("privacy")}
                className="text-muted transition-colors hover:text-caramel"
              >
                Политика конфиденциальности
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc("offer")}
                className="text-muted transition-colors hover:text-caramel"
              >
                Публичная оферта
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-coffee">Навигация</h3>
            <ul className="mt-3 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted transition-colors hover:text-caramel"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-coffee">Контакты</h3>
            <p className="mt-3 text-sm text-muted">
              Калининград, Ленинский проспект, 30
            </p>
            <p className="mt-2 text-sm">
              <a
                href="tel:+74951234567"
                className="text-muted transition-colors hover:text-caramel"
              >
                +7 (495) 123-45-67
              </a>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Пн–Пт: 8:00–22:00 · Сб–Вс: 9:00–23:00
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-coffee/10 py-6 text-sm text-muted sm:flex-row sm:justify-between">
          <span>© 2026 Кофейня «Тёплая чашка»</span>
          <span>
            Демонстрационный сайт · сделано{" "}
            <a
              href="https://danyatochka.ru"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-coffee transition-colors hover:text-caramel"
            >
              danyatochka.ru
            </a>
          </span>
        </div>

        <Modal
          open={legalDoc !== null}
          onClose={() => setLegalDoc(null)}
          title={legalDoc === "offer" ? "Публичная оферта" : "Политика конфиденциальности"}
        >
          <div className="space-y-4">
            <p className="leading-relaxed text-muted">
              Это демонстрационный пример документа. Кофейня «Тёплая чашка» вымышлена,
              все реквизиты и контактные данные на сайте тоже ненастоящие, поэтому у
              этого текста нет юридической силы.
            </p>
            <p className="leading-relaxed text-muted">
              {legalDoc === "offer"
                ? "На реальном сайте в оферте были бы условия бронирования, цены и порядок оплаты. Здесь она показывает только то, где в подвале живут такие ссылки."
                : "На реальном сайте в политике были бы оператор персональных данных, цели, сроки обработки и права пользователя. Здесь она показывает только то, где в подвале живут такие ссылки."}
            </p>
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="rounded-full bg-caramel px-6 py-3 font-medium text-card transition hover:bg-caramel/85"
              >
                Понятно
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </footer>
  );
}
