const REVIEWS = [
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
];

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-caramel">
          Отзывы
        </p>
        <h2 className="mt-3 font-display text-3xl text-coffee sm:text-4xl">
          Что говорят гости
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="flex flex-col gap-4 rounded-3xl border border-coffee/10 bg-card p-7 shadow-sm"
            >
              <div
                className="flex gap-1 text-lg"
                role="img"
                aria-label={`Оценка ${review.rating} из 5`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <span
                    key={index}
                    aria-hidden="true"
                    className={
                      index < review.rating ? "text-caramel" : "text-coffee/25"
                    }
                  >
                    {index < review.rating ? "★" : "☆"}
                  </span>
                ))}
              </div>

              <p className="flex-1 leading-relaxed text-coffee">{review.text}</p>

              <div>
                <div className="font-semibold text-coffee">{review.name}</div>
                <div className="text-sm text-muted">{review.role}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
