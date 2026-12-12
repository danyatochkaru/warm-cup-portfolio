import Image from "next/image";

const PHOTOS: { src: string; alt: string }[] = [
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop",
    alt: "Интерьер кофейни",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
    alt: "Чашка кофе в руках",
  },
  {
    src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop",
    alt: "Десерт кофейни",
  },
  {
    src: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?q=80&w=1200&auto=format&fit=crop",
    alt: "Завтрак с ягодами",
  },
  {
    src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200&auto=format&fit=crop",
    alt: "Кофейные зёрна и чашка",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1200&auto=format&fit=crop",
    alt: "Гости за столиками кофейни",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-caramel">
          Галерея
        </p>
        <h2 className="mt-3 font-display text-3xl text-coffee sm:text-4xl">
          Атмосфера внутри
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Тёплый свет, запах корицы и столики у окна — приходите проверить лично.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {PHOTOS.map((photo) => (
            <div
              key={photo.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl sm:rounded-3xl"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 384px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
