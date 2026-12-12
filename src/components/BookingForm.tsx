"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type FieldErrors = {
  name?: string;
  phone?: string;
  date?: string;
};

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) return true;
  if (digits.length === 10) return true;
  return false;
}

function todayISO(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

const fieldBase =
  "w-full rounded-2xl border bg-cream/50 px-4 py-3 text-coffee placeholder:text-muted/70 outline-none transition focus:border-caramel focus:ring-2 focus:ring-caramel/30";

const fieldOk = "border-coffee/15";
const fieldError = "border-red-400";

const labelBase = "block text-sm font-medium text-coffee mb-2";

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FieldErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Укажите ваше имя";
    }

    if (!isValidPhone(phone)) {
      nextErrors.phone = "Укажите телефон полностью, например: +7 (999) 123-45-67";
    }

    if (!date) {
      nextErrors.date = "Выберите дату визита";
    } else if (date < todayISO()) {
      nextErrors.date = "Дата не может быть в прошлом";
    }

    if (nextErrors.name || nextErrors.phone || nextErrors.date) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  }

  function handleReset() {
    setSubmitted(false);
    setPhone("");
    setDate("");
    setComment("");
    setErrors({});
  }

  const trimmedName = name.trim();
  const formattedDate = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        weekday: "long",
      })
    : "";

  return (
    <section id="booking" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-caramel">Бронирование</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">Забронировать столик</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Оставьте имя и телефон — перезвоним в течение 15 минут и подтвердим бронь.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-[2rem] border border-coffee/10 bg-card p-6 shadow-sm sm:p-10">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-latte">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-8 w-8 text-caramel"
                >
                  <path
                    d="M5 12.5l4.5 4.5L19 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3 className="mt-6 font-display text-2xl sm:text-3xl">
                {trimmedName ? `Спасибо, ${trimmedName}! Мы перезвоним` : "Спасибо! Мы перезвоним"}
              </h3>

              <p className="mt-4 text-muted">
                Подтвердим бронь на {formattedDate} по телефону {phone}.
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="mt-8 rounded-full border border-coffee/15 px-6 py-3 font-medium text-coffee transition hover:bg-latte/60"
              >
                Забронировать ещё один столик
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="booking-name" className={labelBase}>
                  Ваше имя
                </label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Как к вам обращаться?"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  className={`${fieldBase} ${errors.name ? fieldError : fieldOk}`}
                />
                {errors.name ? (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="booking-phone" className={labelBase}>
                  Телефон
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+7 (___) ___-__-__"
                  value={phone}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  className={`${fieldBase} ${errors.phone ? fieldError : fieldOk}`}
                />
                {errors.phone ? (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-date" className={labelBase}>
                  Дата визита
                </label>
                <div className="w-full max-w-sm">
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    onChange={(event) => {
                      setDate(event.target.value);
                      if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                    }}
                    className={`${fieldBase} ${errors.date ? fieldError : fieldOk}`}
                  />
                </div>
                {errors.date ? (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    {errors.date}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-comment" className={labelBase}>
                  Комментарий
                </label>
                <textarea
                  id="booking-comment"
                  rows={3}
                  placeholder="Пожелания: столик у окна, детский стул, тихий уголок…"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  className={`${fieldBase} ${fieldOk} resize-none`}
                />
              </div>

              <div className="pt-2 sm:col-span-2">
                <button
                  type="submit"
                  className="w-full rounded-full bg-caramel px-8 py-3.5 font-medium text-card transition hover:bg-caramel/85 sm:w-auto"
                >
                  Забронировать
                </button>
                <p className="mt-4 text-xs text-muted">
                  Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных. Это
                  демонстрационная форма — данные никуда не отправляются.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
