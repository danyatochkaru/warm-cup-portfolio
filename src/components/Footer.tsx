const NAV_LINKS = [
  { href: "#menu", label: "Меню" },
  { href: "#about", label: "О нас" },
  { href: "#gallery", label: "Галерея" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#contacts", label: "Контакты" },
];

export default function Footer() {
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
            <p className="mt-3 text-sm text-muted">Москва, ул. Тверская, 12</p>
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
      </div>
    </footer>
  );
}
