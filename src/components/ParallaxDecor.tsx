"use client";

import { useEffect, useRef } from "react";

type DecorKind = "bean" | "cup";

type DecorItem = {
  id: string;
  type: DecorKind;
  side: "left" | "right";
  baseTop: number;
  sizeClass: string;
  speed: number;
  rotation: number;
  opacityClass: string;
  colorClass: string;
  offset: string;
  filled?: boolean;
};

const DECOR_ITEMS: DecorItem[] = [
  // ---- Левая сторона ----
  {
    id: "left-1",
    type: "bean",
    side: "left",
    baseTop: -0.18,
    sizeClass: "w-12",
    speed: 0.14,
    rotation: -18,
    opacityClass: "opacity-25",
    colorClass: "text-caramel",
    offset: "8%",
  },
  {
    id: "left-2",
    type: "cup",
    side: "left",
    baseTop: 0.03,
    sizeClass: "w-16",
    speed: 0.22,
    rotation: 10,
    opacityClass: "opacity-20",
    colorClass: "text-[#9c6a35]",
    offset: "42%",
    filled: false,
  },
  {
    id: "left-3",
    type: "bean",
    side: "left",
    baseTop: 0.24,
    sizeClass: "w-9",
    speed: 0.32,
    rotation: 24,
    opacityClass: "opacity-30",
    colorClass: "text-caramel",
    offset: "18%",
  },
  {
    id: "left-4",
    type: "cup",
    side: "left",
    baseTop: 0.45,
    sizeClass: "w-20",
    speed: 0.18,
    rotation: -8,
    opacityClass: "opacity-15",
    colorClass: "text-[#8a5a33]",
    offset: "55%",
    filled: true,
  },
  {
    id: "left-5",
    type: "bean",
    side: "left",
    baseTop: 0.66,
    sizeClass: "w-14",
    speed: 0.38,
    rotation: 30,
    opacityClass: "opacity-25",
    colorClass: "text-caramel",
    offset: "28%",
  },
  {
    id: "left-6",
    type: "cup",
    side: "left",
    baseTop: 0.87,
    sizeClass: "w-10",
    speed: 0.26,
    rotation: -14,
    opacityClass: "opacity-20",
    colorClass: "text-[#9c6a35]",
    offset: "64%",
    filled: false,
  },
  {
    id: "left-7",
    type: "bean",
    side: "left",
    baseTop: 1.08,
    sizeClass: "w-16",
    speed: 0.16,
    rotation: 16,
    opacityClass: "opacity-30",
    colorClass: "text-caramel",
    offset: "12%",
  },
  // ---- Правая сторона ----
  {
    id: "right-1",
    type: "cup",
    side: "right",
    baseTop: -0.08,
    sizeClass: "w-14",
    speed: 0.28,
    rotation: 12,
    opacityClass: "opacity-20",
    colorClass: "text-caramel",
    offset: "16%",
    filled: true,
  },
  {
    id: "right-2",
    type: "bean",
    side: "right",
    baseTop: 0.13,
    sizeClass: "w-11",
    speed: 0.15,
    rotation: -22,
    opacityClass: "opacity-25",
    colorClass: "text-[#9c6a35]",
    offset: "52%",
  },
  {
    id: "right-3",
    type: "cup",
    side: "right",
    baseTop: 0.34,
    sizeClass: "w-9",
    speed: 0.36,
    rotation: -6,
    opacityClass: "opacity-15",
    colorClass: "text-caramel",
    offset: "30%",
    filled: false,
  },
  {
    id: "right-4",
    type: "bean",
    side: "right",
    baseTop: 0.55,
    sizeClass: "w-18",
    speed: 0.2,
    rotation: 18,
    opacityClass: "opacity-30",
    colorClass: "text-[#8a5a33]",
    offset: "58%",
  },
  {
    id: "right-5",
    type: "cup",
    side: "right",
    baseTop: 0.76,
    sizeClass: "w-12",
    speed: 0.3,
    rotation: 8,
    opacityClass: "opacity-20",
    colorClass: "text-caramel",
    offset: "8%",
    filled: true,
  },
  {
    id: "right-6",
    type: "bean",
    side: "right",
    baseTop: 0.97,
    sizeClass: "w-10",
    speed: 0.24,
    rotation: -28,
    opacityClass: "opacity-25",
    colorClass: "text-[#9c6a35]",
    offset: "44%",
  },
  {
    id: "right-7",
    type: "cup",
    side: "right",
    baseTop: 1.18,
    sizeClass: "w-16",
    speed: 0.12,
    rotation: 14,
    opacityClass: "opacity-15",
    colorClass: "text-caramel",
    offset: "22%",
    filled: false,
  },
];

function BeanSvg() {
  return (
    <svg
      viewBox="0 0 40 56"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="20" cy="28" rx="16" ry="24" fill="currentColor" />
      <path
        d="M20 6 C 10 18, 30 30, 20 50"
        stroke="#faf4ea"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CupSvg({ filled = false }: { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-full w-full"
      fill={filled ? "currentColor" : "none"}
      fillOpacity={filled ? 0.35 : 0}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 8h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z" />
      <path d="M16 9h2.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M7 3.5c.8 1 .8 2 0 3" />
      <path d="M11 3.5c.8 1 .8 2 0 3" />
    </svg>
  );
}

export default function ParallaxDecor() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-speed]"));
    let ticking = false;

    const update = () => {
      const H = window.innerHeight;
      const range = H * 1.5;
      const y = window.scrollY;
      for (const el of items) {
        const speed = Number(el.dataset.speed || 0);
        const rotation = Number(el.dataset.rotation || 0);
        const base = Number(el.dataset.baseTop || 0) * H;
        let pos = (base - y * speed) % range;
        if (pos < 0) pos += range;
        pos -= H * 0.25;
        el.style.transform = `translate3d(0, ${pos}px, 0) rotate(${rotation}deg)`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const renderItem = (item: DecorItem) => (
    <span
      key={item.id}
      className="absolute will-change-transform"
      style={
        item.side === "left"
          ? { left: item.offset, top: 0 }
          : { right: item.offset, top: 0 }
      }
      data-speed={item.speed}
      data-rotation={item.rotation}
      data-base-top={item.baseTop}
    >
      <span
        className={`block ${item.sizeClass} ${item.opacityClass} ${item.colorClass}`}
      >
        {item.type === "bean" ? <BeanSvg /> : <CupSvg filled={item.filled} />}
      </span>
    </span>
  );

  return (
    <div
      aria-hidden="true"
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden 2xl:block"
    >
      <div className="absolute inset-y-0 left-0 w-[calc((100vw-72rem)/2)]">
        {DECOR_ITEMS.filter((item) => item.side === "left").map(renderItem)}
      </div>
      <div className="absolute inset-y-0 right-0 w-[calc((100vw-72rem)/2)]">
        {DECOR_ITEMS.filter((item) => item.side === "right").map(renderItem)}
      </div>
    </div>
  );
}
