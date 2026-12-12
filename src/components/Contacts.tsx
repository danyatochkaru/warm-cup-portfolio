"use client";

import { useState } from "react";
import Modal from "@/components/Modal";

export default function Contacts() {
  const [demoOpen, setDemoOpen] = useState(false);
  const openDemo = () => setDemoOpen(true);

  return (
    <section id="contacts" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-caramel">
          Контакты
        </p>
        <h2 className="mt-3 font-display text-3xl text-coffee sm:text-4xl">
          Как нас найти
        </h2>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-coffee/10 bg-card p-7 sm:p-8">
            <dl className="space-y-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-caramel">
                  Адрес
                </dt>
                <dd className="mt-2 text-lg text-coffee">
                  <button
                    type="button"
                    onClick={openDemo}
                    className="text-left transition-colors hover:text-caramel"
                  >
                    Москва, ул. Тверская, 12
                  </button>
                </dd>
                <dd className="mt-1 text-sm text-muted">
                  2 минуты от станции метро Тверская
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-caramel">
                  Часы работы
                </dt>
                <dd className="mt-2 text-lg text-coffee">Пн–Пт: 8:00–22:00</dd>
                <dd className="mt-1 text-lg text-coffee">Сб–Вс: 9:00–23:00</dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-caramel">
                  Телефон
                </dt>
                <dd className="mt-2 text-lg">
                  <a
                    href="tel:+74951234567"
                    className="text-coffee transition-colors hover:text-caramel"
                    onClick={(event) => {
                      event.preventDefault();
                      openDemo();
                    }}
                  >
                    +7 (495) 123-45-67
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-caramel">
                  Почта
                </dt>
                <dd className="mt-2 text-lg">
                  <a
                    href="mailto:privet@teplaya-chashka.ru"
                    className="text-coffee transition-colors hover:text-caramel"
                    onClick={(event) => {
                      event.preventDefault();
                      openDemo();
                    }}
                  >
                    privet@teplaya-chashka.ru
                  </a>
                </dd>
              </div>
            </dl>

            <p className="mt-6 text-sm text-muted">
              Нажмите на адрес, телефон или почту — покажем пояснение об этом
              сайте.
            </p>
          </div>

          <div className="w-full">
            <iframe
              src="https://maps.google.com/maps?q=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%A2%D0%B2%D0%B5%D1%80%D1%81%D0%BA%D0%B0%D1%8F%2012&t=&z=15&ie=UTF8&iwloc=&output=embed"
              title="Карта — кофейня Тёплая чашка, Москва, Тверская 12"
              loading="lazy"
              className="h-full min-h-[320px] w-full rounded-3xl border border-coffee/10"
            />
          </div>
        </div>
      </div>

      <Modal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        title="Это демонстрационный проект"
      >
        <div className="space-y-4">
          <p className="leading-relaxed text-muted">
            Кофейня «Тёплая чашка» вымышлена, а этот сайт — демонстрационный
            проект для портфолио. Адрес на Тверской, телефон +7 (495) 123-45-67
            и почта privet@teplaya-chashka.ru тоже ненастоящие.
          </p>
          <p className="leading-relaxed text-muted">
            Поэтому клик по контактам никуда не ведёт: звонок не совершится и
            письмо не уйдёт. Форма бронирования на этой странице тоже никуда не
            отправляет данные — она просто показывает, как выглядит экран
            успеха.
          </p>
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => setDemoOpen(false)}
              className="rounded-full bg-caramel px-6 py-3 font-medium text-card transition hover:bg-caramel/85"
            >
              Понятно
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
