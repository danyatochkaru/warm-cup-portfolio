const ADVANTAGES = [
  {
    title: "Свежая обжарка",
    text: "Обжариваем зерно небольшими партиями каждую неделю, поэтому каждая чашка пахнет именно так, как должна.",
    icon: (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7 text-caramel"
        aria-hidden="true"
      >
        <ellipse
          cx="14"
          cy="14"
          rx="8"
          ry="11"
          transform="rotate(35 14 14)"
        />
        <path d="M8.5 19.5c3.5-2 6-6.5 7-11" />
        <path d="M11 21.5c3.5-2 6.5-7 7.5-12" />
      </svg>
    ),
  },
  {
    title: "Завтраки весь день",
    text: "Каши, тосты, сырники и яйца пашот подаём с открытия и до самого закрытия — утро бывает разным.",
    icon: (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7 text-caramel"
        aria-hidden="true"
      >
        <circle cx="14" cy="14" r="6" />
        <path d="M14 2.5v3M14 22.5v3M2.5 14h3M22.5 14h3" />
        <path d="M6 6l2 2M20 20l2 2M22 6l-2 2M8 20l-2 2" />
      </svg>
    ),
  },
  {
    title: "Уютно, как дома",
    text: "Мягкий свет, запах корицы и столик у окна: можно работать, читать или просто никуда не спешить.",
    icon: (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7 text-caramel"
        aria-hidden="true"
      >
        <path d="M14 23s-8-4.6-8-10.2A4.8 4.8 0 0 1 14 9a4.8 4.8 0 0 1 8 3.8C22 18.4 14 23 14 23Z" />
      </svg>
    ),
  },
];

export default function Advantages() {
  return (
    <section className="bg-cream py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl sm:text-4xl">Почему мы</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ADVANTAGES.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-coffee/10 bg-card p-7 shadow-sm transition hover:shadow-md"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-latte/60">
                {item.icon}
              </span>
              <h3 className="mt-5 font-display text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
