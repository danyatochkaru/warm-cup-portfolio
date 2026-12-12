"use client";

import { useState } from "react";

type Review = {
  text: string;
  name: string;
  role: string;
  rating: number;
};

const REVIEWS: Review[] = [
  {
    text: "Раф с корицей здесь лучший в городе. Хожу сюда каждое утро перед работой — бариста уже знает мой заказ.",
    name: "Анна К.",
    role: "постоянная гостья",
    rating: 5,
  },
  {
    text: "Сырники как дома, а ещё здесь тихо и есть розетки у каждого столика. Идеальное место, чтобы поработать пару часов.",
    name: "Дмитрий",
    role: "работает рядом",
    rating: 5,
  },
  {
    text: "Павлова просто невероятная, а завтрак с ягодами теперь мой любимый план на воскресенье. Иногда приходится подождать столик — но оно того стоит.",
    name: "Мария",
    role: "любительница десертов",
    rating: 4,
  },
  {
    text: "Овсяная каша с ягодами — как в детстве у бабушки, только подача красивее. Теперь это мой субботний ритуал.",
    name: "Игорь",
    role: "заглядывает на завтраки",
    rating: 5,
  },
  {
    text: "Готовлюсь к экзаменам за столиком у окна: тихо, есть вай-фай и всегда подольют воды. Правда, вечером все розетки заняты.",
    name: "Софья",
    role: "студентка",
    rating: 4,
  },
  {
    text: "Флэт уайт делают ровно так, как надо: плотная молочная текстура и ничего лишнего. Видно, что зерно свежеобжаренное.",
    name: "Виктор",
    role: "ценитель кофе",
    rating: 5,
  },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const review = REVIEWS[index];

  function goTo(i: number) {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
  }

  function prev() {
    setDirection(-1);
    setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  }

  function next() {
    setDirection(1);
    setIndex((i) => (i + 1) % REVIEWS.length);
  }

  return (
    <section id="reviews" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-caramel">
            Отзывы
          </p>
          <h2 className="mt-3 font-display text-3xl text-coffee sm:text-4xl">
            Что говорят гости
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <article
            key={review.name}
            className={
              (direction === 1 ? "review-enter-next" : "review-enter-prev") +
              " flex min-h-[260px] flex-col items-center gap-5 rounded-3xl border border-coffee/10 bg-card p-8 text-center shadow-sm sm:p-10"
            }
          >
            <div
              className="flex gap-1 text-lg"
              role="img"
              aria-label={`Оценка ${review.rating} из 5`}
            >
              {Array.from({ length: 5 }, (_, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={i < review.rating ? "text-caramel" : "text-coffee/25"}
                >
                  {i < review.rating ? "★" : "☆"}
                </span>
              ))}
            </div>
            <p className="flex-1 text-lg leading-relaxed text-coffee">{review.text}</p>
            <div>
              <div className="font-semibold text-coffee">{review.name}</div>
              <div className="text-sm text-muted">{review.role}</div>
            </div>
          </article>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Предыдущий отзыв"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-coffee/15 bg-card text-coffee transition hover:bg-latte/60"
            >
              <svg
                className="h-5 w-5 stroke-current"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex items-center gap-2">
              {REVIEWS.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Отзыв ${i + 1}: ${r.name}`}
                  aria-current={i === index || undefined}
                  className={
                    "h-2.5 rounded-full transition-all " +
                    (i === index
                      ? "w-8 bg-caramel"
                      : "w-2.5 bg-coffee/25 hover:bg-caramel/60")
                  }
                />
              ))}
            </div>

            <span
              className="min-w-10 text-center text-sm text-muted"
              aria-hidden="true"
            >
              {index + 1} / {REVIEWS.length}
            </span>

            <button
              type="button"
              onClick={next}
              aria-label="Следующий отзыв"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-coffee/15 bg-card text-coffee transition hover:bg-latte/60"
            >
              <svg
                className="h-5 w-5 stroke-current"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
