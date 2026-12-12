import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Advantages from "@/components/Advantages";
import Menu from "@/components/Menu";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Advantages />
        <Menu />
      </main>
      <footer className="border-t border-coffee/10 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-sm text-muted flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Кофейня «Тёплая чашка»</span>
          <span>Демонстрационный сайт</span>
        </div>
      </footer>
    </>
  );
}
