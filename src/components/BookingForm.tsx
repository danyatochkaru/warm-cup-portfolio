"use client";

import { useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import Modal from "@/components/Modal";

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

function formatPhone(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("8")) digits = "7" + digits.slice(1);
  if (digits.length === 0) return "";
  if (!digits.startsWith("7")) digits = "7" + digits;
  digits = digits.slice(0, 11);
  const rest = digits.slice(1);
  let result = "+7";
  if (rest.length > 0) result += ` (${rest.slice(0, 3)}`;
  if (rest.length > 3) result += `) ${rest.slice(3, 6)}`;
  if (rest.length > 6) result += `-${rest.slice(6, 8)}`;
  if (rest.length > 8) result += `-${rest.slice(8, 10)}`;
  return result;
}

function toISODate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(
    2,
    "0",
  )}`;
}

function todayISO(): string {
  return toISODate(new Date());
}

// Ровно месяц вперёд от base с клампом дня (31 янв -> 28/29 фев)
function maxBookingDate(base: Date = new Date()): Date {
  const max = new Date(base.getFullYear(), base.getMonth() + 1, 1);
  const lastDay = new Date(max.getFullYear(), max.getMonth() + 1, 0).getDate();
  max.setDate(Math.min(base.getDate(), lastDay));
  return max;
}

function maxBookingISO(): string {
  return toISODate(maxBookingDate());
}

const MONTH_NAMES = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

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
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [viewYear, setViewYear] = useState(2000);
  const [viewMonth, setViewMonth] = useState(0);
  const [todayInfo, setTodayInfo] = useState<{
    iso: string;
    yearMonth: number;
    maxIso: string;
    maxYearMonth: number;
  }>({
    iso: "",
    yearMonth: 0,
    maxIso: "",
    maxYearMonth: 0,
  });
  const [policyOpen, setPolicyOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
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
    } else if (date > maxBookingISO()) {
      nextErrors.date =
        "Бронирование открыто только на месяц вперёд — выберите, пожалуйста, более раннюю дату";
    }

    if (nextErrors.name || nextErrors.phone || nextErrors.date) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setFormError("");
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          date,
          comment,
        }),
      });
      if (!response.ok) {
        throw new Error("Booking request failed");
      }
      setSubmitted(true);
    } catch {
      setFormError("Не удалось отправить заявку. Попробуйте ещё раз.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setSubmitted(false);
    setPhone("");
    setDate("");
    setComment("");
    setErrors({});
    setFormError("");
  }

  function openCalendar() {
    const now = new Date();
    const maxDate = maxBookingDate(now);
    setTodayInfo({
      iso: todayISO(),
      yearMonth: now.getFullYear() * 12 + now.getMonth(),
      maxIso: toISODate(maxDate),
      maxYearMonth: maxDate.getFullYear() * 12 + maxDate.getMonth(),
    });
    if (date) {
      const [year, month] = date.split("-").map(Number);
      setViewYear(year);
      setViewMonth(month - 1);
    } else {
      setViewYear(now.getFullYear());
      setViewMonth(now.getMonth());
    }
    setCalendarOpen(true);
  }

  function prevMonth() {
    if (viewMonth - 1 < 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  }

  function nextMonth() {
    if (viewMonth + 1 > 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  }

  function dayISO(day: number): string {
    return `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function selectDay(day: number) {
    setDate(dayISO(day));
    if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
    setCalendarOpen(false);
  }

  function handleCalendarKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key)) return;
    const active = document.activeElement;
    if (!(active instanceof HTMLButtonElement)) return;
    const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not([disabled])")];
    const index = buttons.indexOf(active);
    if (index < 0) return;
    const offset =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : event.key === "ArrowDown" ? 7 : -7;
    const next = buttons[index + offset];
    if (next) {
      event.preventDefault();
      next.focus();
    }
  }

  const trimmedName = name.trim();
  const formattedDate = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        weekday: "long",
      })
    : "";

  const today = todayInfo.iso;
  const firstWeekdayOffset = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const isPrevDisabled =
    todayInfo.iso !== "" && viewYear * 12 + viewMonth <= todayInfo.yearMonth;
  const isNextDisabled =
    todayInfo.maxIso !== "" &&
    viewYear * 12 + viewMonth >= todayInfo.maxYearMonth;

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

        <div className="relative z-10 mx-auto mt-10 max-w-2xl rounded-[2rem] border border-coffee/10 bg-card/70 p-6 shadow-sm backdrop-blur-md sm:p-10">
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
                Подтвердим бронь на {formattedDate} по телефону{" "}
                <span className="whitespace-nowrap">{phone}</span>.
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
                    setPhone(formatPhone(event.target.value));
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
                  <button
                    id="booking-date"
                    type="button"
                    onClick={openCalendar}
                    aria-haspopup="dialog"
                    className={`${fieldBase} ${errors.date ? fieldError : fieldOk} flex items-center justify-between gap-3 text-left`}
                  >
                    <span className={date ? "text-coffee" : "text-muted"}>
                      {date ? formattedDate : "Выберите дату визита"}
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-caramel"
                    >
                      <rect
                        x="3.5"
                        y="5.5"
                        width="17"
                        height="15"
                        rx="2.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M3.5 10h17"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
                {errors.date ? (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    {errors.date}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-comment" className={labelBase}>
                  Комментарий{" "}
                  <span className="text-xs font-normal text-muted">(необязательно)</span>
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
                {formError ? (
                  <p
                    role="alert"
                    className="mb-4 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    {formError}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-caramel px-8 py-3.5 font-medium text-card transition hover:bg-caramel/85 disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? "Отправляю…" : "Забронировать"}
                </button>
                <p className="mt-4 text-xs text-muted">
                  Нажимая кнопку, вы соглашаетесь с{" "}
                  <button
                    type="button"
                    onClick={() => setPolicyOpen(true)}
                    className="font-medium text-coffee underline decoration-caramel underline-offset-2 transition hover:text-caramel"
                  >
                    политикой обработки персональных данных
                  </button>
                  .
                </p>
              </div>
            </form>
          )}
        </div>

        <div id="booking-cup" aria-hidden="true" className="relative z-0 mx-auto mt-10 w-40 overflow-visible sm:w-48">
          <svg viewBox="0 0 220 185" className="h-auto w-full overflow-visible" fill="none">
            <ellipse cx="110" cy="170" rx="48" ry="5" fill="#eadbc8" opacity="0.5" />
            <path
              d="M186 76 C 213 79, 224 100, 213 123 C 203 141, 185 148, 168 142 L 174 124 C 186 128, 197 121, 202 108 C 206 96, 200 88, 188 86 Z"
              fill="#fffdf8"
              stroke="#34251c"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M28 62 C 27 100, 34 136, 58 152 C 70 161, 80 166, 92 166 L 128 166 C 140 166, 150 161, 162 152 C 186 136, 193 100, 192 62 Z"
              fill="#fffdf8"
              stroke="#34251c"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <ellipse cx="110" cy="62" rx="82" ry="16" fill="#f3e7d3" />
            <ellipse cx="110" cy="69" rx="68" ry="11" fill="#835736" />
            <path
              d="M28 62 A 82 16 0 0 1 192 62"
              fill="none"
              stroke="#34251c"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path d="M62 68 L 86 64" stroke="#faf4ea" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
            <path d="M140 66 L 160 68" stroke="#faf4ea" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
            <g
              id="booking-steam"
              style={{ opacity: 0 }}
              stroke="#c98a4b"
              strokeWidth="5"
              strokeLinecap="round"
            >
              <path className="steam-wisp" d="M84 56 C 78 44, 90 36, 84 14" />
              <path className="steam-wisp" style={{ animationDelay: "0.7s" }} d="M110 58 C 104 44, 116 36, 110 10" />
              <path className="steam-wisp" style={{ animationDelay: "1.4s" }} d="M136 56 C 130 44, 142 36, 136 14" />
            </g>
            <ellipse cx="110" cy="69" rx="68" ry="11" fill="none" stroke="#faf4ea" strokeWidth="2.5" opacity="0.55" />
            <path
              d="M28 62 A 82 16 0 0 0 192 62"
              fill="none"
              stroke="#34251c"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M54 88 C 56 104, 60 119, 66 131"
              fill="none"
              stroke="#34251c"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.55"
            />
            <path
              d="M68 140 L 72 148"
              fill="none"
              stroke="#34251c"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        </div>
      </div>

      <Modal
        open={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        title="Выберите дату визита"
      >
        <div>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={prevMonth}
              disabled={isPrevDisabled}
              aria-label="Предыдущий месяц"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-coffee/15 text-coffee transition hover:bg-latte/60 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <polyline
                  points="14.5 5 7.5 12 14.5 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="font-display text-xl text-coffee">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </div>

            <button
              type="button"
              onClick={nextMonth}
              disabled={isNextDisabled}
              aria-label="Следующий месяц"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-coffee/15 text-coffee transition hover:bg-latte/60 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <polyline
                  points="9.5 5 16.5 12 9.5 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div
            className="mt-5 grid grid-cols-7 gap-1 text-center"
            onKeyDown={handleCalendarKeyDown}
          >
            {WEEKDAYS.map((d) => (
              <span
                key={d}
                className="text-xs font-semibold uppercase tracking-wide text-muted"
              >
                {d}
              </span>
            ))}

            {Array.from({ length: firstWeekdayOffset }, (_, i) => (
              <span key={`empty-${i}`} aria-hidden="true" />
            ))}

            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
              const iso = dayISO(day);
              const isPast = iso < today;
              const isTooFar = todayInfo.maxIso !== "" && iso > todayInfo.maxIso;
              const isSelected = iso === date;
              const isToday = iso === today;

              return (
                <button
                  key={day}
                  type="button"
                  disabled={isPast || isTooFar}
                  onClick={() => selectDay(day)}
                  aria-label={`${day} ${MONTH_NAMES[viewMonth]} ${viewYear}`}
                  aria-pressed={isSelected}
                  className={
                    "flex aspect-square items-center justify-center rounded-full text-sm transition " +
                    (isSelected
                      ? "bg-caramel font-semibold text-card"
                      : isPast || isTooFar
                        ? "cursor-not-allowed text-coffee/25"
                        : "text-coffee hover:bg-latte" + (isToday ? " ring-1 ring-caramel" : ""))
                  }
                >
                  {day}
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-center text-sm text-muted">
            {date ? `Выбрано: ${formattedDate}` : "Ждём вас каждый день!"}
          </p>
        </div>
      </Modal>

      <Modal
        open={policyOpen}
        onClose={() => setPolicyOpen(false)}
        title="Политика обработки персональных данных"
      >
        <div className="space-y-4">
          <p className="leading-relaxed text-muted">
            Этот текст — демонстрационный. Сайт кофейни «Тёплая чашка» создан для
            портфолио: кофейня вымышлена, а форма бронирования никуда не отправляет
            и не сохраняет введённые данные.
          </p>
          <p className="leading-relaxed text-muted">
            На настоящем сайте здесь была бы полноценная политика обработки
            персональных данных с оператором, целями и сроками обработки. Для
            демо-проекта она не создаётся и не имеет юридической силы.
          </p>
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => setPolicyOpen(false)}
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
