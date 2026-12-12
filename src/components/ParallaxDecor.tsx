"use client";

import { useEffect, useRef } from "react";

type DecorKind = "bean" | "cup";

type DecorItem = {
  id: string;
  kind: DecorKind;
  left: string;
  top: string;
  size: string;
  opacity: string;
  color: string;
  speed: number;
  rotation: number;
  filled?: boolean;
};

const DECOR_ITEMS: DecorItem[] = [
  {
    id: "left-1",
    kind: "bean",
    left: "1.5%",
    top: "-5%",
    size: "w-10",
    opacity: "opacity-25",
    color: "text-caramel",
    speed: 0.12,
    rotation: -18,
  },
  {
    id: "left-2",
    kind: "cup",
    left: "3%",
    top: "12%",
    size: "w-16",
    opacity: "opacity-20",
    color: "text-[#8a5a33]",
    speed: 0.2,
    rotation: 12,
    filled: false,
  },
  {
    id: "left-3",
    kind: "bean",
    left: "1%",
    top: "28%",
    size: "w-8",
    opacity: "opacity-30",
    color: "text-[#6b4226]",
    speed: 0.28,
    rotation: 24,
  },
  {
    id: "left-4",
    kind: "cup",
    left: "4%",
    top: "44%",
    size: "w-20",
    opacity: "opacity-15",
    color: "text-caramel",
    speed: 0.34,
    rotation: -8,
    filled: true,
  },
  {
    id: "left-5",
    kind: "bean",
    left: "2%",
    top: "60%",
    size: "w-12",
    opacity: "opacity-20",
    color: "text-[#8a5a33]",
    speed: 0.4,
    rotation: -30,
  },
  {
    id: "left-6",
    kind: "cup",
    left: "1.5%",
    top: "78%",
    size: "w-24",
    opacity: "opacity-25",
    color: "text-[#6b4226]",
    speed: 0.16,
    rotation: 20,
    filled: false,
  },
  {
    id: "right-1",
    kind: "bean",
    left: "94%",
    top: "-4%",
    size: "w-12",
    opacity: "opacity-20",
    color: "text-caramel",
    speed: 0.14,
    rotation: 16,
  },
  {
    id: "right-2",
    kind: "cup",
    left: "92%",
    top: "10%",
    size: "w-16",
    opacity: "opacity-25",
    color: "text-[#8a5a33]",
    speed: 0.22,
    rotation: -14,
    filled: true,
  },
  {
    id: "right-3",
    kind: "bean",
    left: "96%",
    top: "26%",
    size: "w-10",
    opacity: "opacity-15",
    color: "text-[#6b4226]",
    speed: 0.3,
    rotation: -26,
  },
  {
    id: "right-4",
    kind: "cup",
    left: "90%",
    top: "42%",
    size: "w-24",
    opacity: "opacity-20",
    color: "text-caramel",
    speed: 0.36,
    rotation: 8,
    filled: false,
  },
  {
    id: "right-5",
    kind: "bean",
    left: "95%",
    top: "58%",
    size: "w-8",
    opacity: "opacity-30",
    color: "text-[#8a5a33]",
    speed: 0.42,
    rotation: 30,
  },
  {
    id: "right-6",
    kind: "cup",
    left: "93%",
    top: "76%",
    size: "w-20",
    opacity: "opacity-15",
    color: "text-[#6b4226]",
    speed: 0.18,
    rotation: -22,
    filled: true,
  },
];

function BeanShape() {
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

function CupShape({ filled = false }: { filled?: boolean }) {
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
      const y = window.scrollY;
      for (const el of items) {
        const speed = Number(el.dataset.speed || 0);
        const rotation = Number(el.dataset.rotation || 0);
        el.style.transform = `translate3d(0, ${y * speed}px, 0) rotate(${rotation}deg)`;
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
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden 2xl:block"
    >
      {DECOR_ITEMS.map((item) => (
        <span
          key={item.id}
          className={`absolute ${item.size} ${item.opacity} ${item.color}`}
          style={{ left: item.left, top: item.top }}
          data-speed={item.speed}
          data-rotation={item.rotation}
        >
          {item.kind === "bean" ? (
            <BeanShape />
          ) : (
            <CupShape filled={item.filled} />
          )}
        </span>
      ))}
    </div>
  );
}
