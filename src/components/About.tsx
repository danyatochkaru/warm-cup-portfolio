import Image from "next/image";

const STATS = [
  { value: "7", label: "лет работы" },
  { value: "12", label: "сортов зерна" },
  { value: "9000+", label: "чашек в месяц" },
  { value: "4,9", label: "рейтинг гостей" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] bg-latte"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1400&auto=format&fit=crop"
                alt="Бариста готовит кофе"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-caramel">
              О нас
            </p>
            <h2 className="mt-3 font-display text-3xl text-coffee sm:text-4xl">
              Маленькая кофейня с большой любовью к зерну
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Мы открылись в 2019 году в центре Калининграда — с одной кофемашиной,
              шестью столиками и убеждением, что хорошая кофейня начинается с
              честного зерна и спокойного места, где можно выдохнуть.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Сегодня мы сами обжариваем зерно каждую неделю, печём десерты в
              собственной маленькой пекарне и подаём завтраки весь день. Заходите
              на кофе, на завтрак или просто погреться у окна.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl text-caramel sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
