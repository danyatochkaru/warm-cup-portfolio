export default function Home() {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-amber-50 px-6 py-16">
      <div className="w-full max-w-xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-amber-950 sm:text-5xl">
          Тёплая чашка
        </h1>

        <span
          aria-hidden="true"
          className="mx-auto mt-6 block h-px w-24 bg-amber-700/60"
        />

        <p className="mt-6 text-lg leading-relaxed text-stone-900">
          Сайт кофейни скоро откроется
        </p>

        <p className="mt-8 text-xs uppercase tracking-[0.25em] text-amber-700">
          Демонстрационный проект
        </p>
      </div>
    </main>
  );
}
