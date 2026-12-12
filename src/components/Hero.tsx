import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel">
              Кофейня в центре города
            </p>
            <h1 className="mt-5 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Кофе, ради которого хочется просыпаться раньше
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Тёплая чашка — маленькая кофейня, где зерно обжаривают каждую
              неделю, завтраки подают весь день, а десерты пекут каждое утро.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#booking"
                className="rounded-full bg-caramel px-7 py-3.5 text-center text-sm font-medium text-card transition hover:bg-caramel/85"
              >
                Забронировать столик
              </a>
              <a
                href="#menu"
                className="rounded-full border border-coffee/20 px-7 py-3.5 text-center text-sm font-medium text-coffee transition hover:bg-latte/60"
              >
                Смотреть меню
              </a>
            </div>

            <p className="mt-6 text-sm text-muted">
              Пн–Пт: 8:00–22:00 · Сб–Вс: 9:00–23:00 · Калининград, Ленинский
              проспект, 30
            </p>
          </div>

          <div className="relative">
            <div
              className="absolute -inset-3 rotate-2 rounded-[2rem] bg-latte"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1600&auto=format&fit=crop"
                alt="Чашка кофе с латте-артом на деревянном столе"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
