"use client";

import { useEffect, useRef } from "react";

type DecorItem = {
  id: string;
  side: "left" | "right";
  baseTop: number;
  offset: number;
  sizeClass: string;
  speed: number;
  rotation: number;
  opacityClass: string;
  colorClass: string;
  turnAt: number;
  spread: number;
};

const DECOR_ITEMS: DecorItem[] = [
  // ---- Левая сторона ----
  {
    id: "left-1",
    side: "left",
    baseTop: -0.18,
    offset: 0.08,
    sizeClass: "w-12",
    speed: 0.14,
    rotation: -18,
    opacityClass: "opacity-25",
    colorClass: "text-caramel",
    turnAt: 0.04,
    spread: -30,
  },
  {
    id: "left-2",
    side: "left",
    baseTop: 0.03,
    offset: 0.42,
    sizeClass: "w-12",
    speed: 0.22,
    rotation: 10,
    opacityClass: "opacity-20",
    colorClass: "text-[#9c6a35]",
    turnAt: 0.31,
    spread: -14,
  },
  {
    id: "left-3",
    side: "left",
    baseTop: 0.24,
    offset: 0.18,
    sizeClass: "w-9",
    speed: 0.32,
    rotation: 24,
    opacityClass: "opacity-30",
    colorClass: "text-caramel",
    turnAt: 0.12,
    spread: 0,
  },
  {
    id: "left-4",
    side: "left",
    baseTop: 0.45,
    offset: 0.55,
    sizeClass: "w-14",
    speed: 0.18,
    rotation: -8,
    opacityClass: "opacity-15",
    colorClass: "text-[#8a5a33]",
    turnAt: 0.44,
    spread: 16,
  },
  {
    id: "left-5",
    side: "left",
    baseTop: 0.66,
    offset: 0.28,
    sizeClass: "w-14",
    speed: 0.38,
    rotation: 30,
    opacityClass: "opacity-25",
    colorClass: "text-caramel",
    turnAt: 0.07,
    spread: 30,
  },
  {
    id: "left-6",
    side: "left",
    baseTop: 0.87,
    offset: 0.64,
    sizeClass: "w-10",
    speed: 0.26,
    rotation: -14,
    opacityClass: "opacity-20",
    colorClass: "text-[#9c6a35]",
    turnAt: 0.26,
    spread: -22,
  },
  {
    id: "left-7",
    side: "left",
    baseTop: 1.08,
    offset: 0.12,
    sizeClass: "w-12",
    speed: 0.16,
    rotation: 16,
    opacityClass: "opacity-30",
    colorClass: "text-caramel",
    turnAt: 0.18,
    spread: 8,
  },
  // ---- Правая сторона ----
  {
    id: "right-1",
    side: "right",
    baseTop: -0.08,
    offset: 0.16,
    sizeClass: "w-14",
    speed: 0.28,
    rotation: 12,
    opacityClass: "opacity-20",
    colorClass: "text-caramel",
    turnAt: 0.22,
    spread: 22,
  },
  {
    id: "right-2",
    side: "right",
    baseTop: 0.13,
    offset: 0.52,
    sizeClass: "w-11",
    speed: 0.15,
    rotation: -22,
    opacityClass: "opacity-25",
    colorClass: "text-[#9c6a35]",
    turnAt: 0.02,
    spread: -8,
  },
  {
    id: "right-3",
    side: "right",
    baseTop: 0.34,
    offset: 0.3,
    sizeClass: "w-9",
    speed: 0.36,
    rotation: -6,
    opacityClass: "opacity-15",
    colorClass: "text-caramel",
    turnAt: 0.48,
    spread: 30,
  },
  {
    id: "right-4",
    side: "right",
    baseTop: 0.55,
    offset: 0.58,
    sizeClass: "w-12",
    speed: 0.2,
    rotation: 18,
    opacityClass: "opacity-30",
    colorClass: "text-[#8a5a33]",
    turnAt: 0.15,
    spread: -28,
  },
  {
    id: "right-5",
    side: "right",
    baseTop: 0.76,
    offset: 0.08,
    sizeClass: "w-12",
    speed: 0.3,
    rotation: 8,
    opacityClass: "opacity-20",
    colorClass: "text-caramel",
    turnAt: 0.36,
    spread: 4,
  },
  {
    id: "right-6",
    side: "right",
    baseTop: 0.97,
    offset: 0.44,
    sizeClass: "w-10",
    speed: 0.24,
    rotation: -28,
    opacityClass: "opacity-25",
    colorClass: "text-[#9c6a35]",
    turnAt: 0.09,
    spread: -18,
  },
  {
    id: "right-7",
    side: "right",
    baseTop: 1.18,
    offset: 0.22,
    sizeClass: "w-12",
    speed: 0.12,
    rotation: 14,
    opacityClass: "opacity-15",
    colorClass: "text-caramel",
    turnAt: 0.27,
    spread: 14,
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

export default function ParallaxDecor() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const steamInitial = document.getElementById("booking-steam");
    if (window.innerWidth < 1536 && steamInitial) {
      steamInitial.style.opacity = "1";
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-speed]"));
    let ticking = false;

    let smoothedY = window.scrollY;
    let rafId = 0;
    let lastTime = 0;

    const render = (sy: number) => {
      const H = window.innerHeight;
      const W = window.innerWidth;
      const y = window.scrollY;
      const range = H * 1.5;
      const zoneW = Math.max(0, (W - 1152) / 2);

      const reviewsEl = document.getElementById("reviews");
      const cupEl = document.getElementById("booking-cup");
      const steamEl = document.getElementById("booking-steam");
      const footerEl = document.querySelector("footer");
      if (!reviewsEl || !cupEl || !footerEl) return;

      const centerOf = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return y + r.top + r.height / 2 - H / 2;
      };
      // y0 — центр секции отзывов, y1 — скролл, при котором анимация
      // полностью завершена (p=1): это на 56px скролла позже момента,
      // когда нижняя граница экрана коснулась верха футера.
      const y0 = centerOf(reviewsEl);
      // p=1 наступает через 56px скролла после того, как нижняя граница
      // экрана коснулась верха футера (footerRect.top == H).
      const maxScrollY = Math.max(0, document.documentElement.scrollHeight - H);
      const y1 = Math.min(y + footerEl.getBoundingClientRect().top - H + 56, maxScrollY);
      const denom = y1 - y0;
      const p = denom > 0 ? Math.min(1, Math.max(0, (sy - y0) / denom)) : 0;

      const cup = cupEl.getBoundingClientRect();
      const targetX = cup.left + cup.width / 2;
      // Гладь напитка в SVG чашки: cy=69 из viewBox 185 -> 0.37 высоты элемента
      const targetY = cup.top + cup.height * 0.37;

      if (steamEl) {
        steamEl.style.opacity =
          window.innerWidth < 1536
            ? "1"
            : String(Math.min(1, Math.max(0, (p - 0.88) / 0.12)));
      }

      for (const el of items) {
        const speed = Number(el.dataset.speed || 0);
        const rotation = Number(el.dataset.rotation || 0);
        const base = Number(el.dataset.baseTop || 0) * H;
        const offset = Number(el.dataset.offset || 0);
        const turnAt = Number(el.dataset.turnAt || 0);
        const beanW = el.offsetWidth || 40;
        const beanH = el.offsetHeight || 56;

        const startX =
          el.dataset.side === "left" ? zoneW * offset : W - zoneW * offset - beanW;

        // Фаза A: падение ровно вниз с wrap-around
        const wrapPos = (yy: number) => {
          let pos = (base + yy * speed) % range;
          if (pos < 0) pos += range;
          return pos - H * 0.25;
        };

        let x = startX;
        let yPos = wrapPos(sy);
        let opacity = 1;
        let scale = 1;

        if (p > turnAt) {
          const targetBeanX = targetX - beanW / 2;
          const rimBeanY = targetY - beanH / 2;
          // Точка сбора: над чашкой, но не ниже видимой зоны экрана
          const gatherTopY = Math.min(rimBeanY - 110, H - 170 - beanH / 2);
          const gatherLeftX = targetBeanX;
          const spread = Number(el.dataset.spread || 0);
          const gatherOffsetX = spread * 2.2;
          const gatherTopYI = gatherTopY + (offset - 0.36) * 120;
          const gatherLeftXI = gatherLeftX + gatherOffsetX;

          if (p <= turnAt + 0.28) {
            // Сегмент 1: от точки поворота (фазовая позиция в момент turnAt) —
            // плавный старт и доворот в свою точку сбора облака по smoothstep,
            // без рывка в начале движения.
            const t = (p - turnAt) / 0.28;
            const e = t * t * (3 - 2 * t);
            const turnY = wrapPos(y0 + turnAt * (y1 - y0));
            x = startX + (gatherLeftXI - startX) * e;
            yPos = turnY + (gatherTopYI - turnY) * e;
          } else {
            // Сегмент 2: из точки сбора — «прыжок» в чашку дугой.
            // По X зерно плавно (smoothstep) доходит до своей точки глади,
            // по Y сначала идёт по дуге вверх (член -sin(r·π)·44 даёт подъём
            // в начале и пик примерно на середине), затем с ускорением (e=r²)
            // падает в гладь, уменьшением вдвое и провалом под гладь в конце.
            const gatherEnd = turnAt + 0.28;
            // Финиш не раньше 0.82 — иначе падение целиком уходит под экран.
            const finishAt = Math.max(0.82, Math.min(0.97, gatherEnd + 0.34));
            const r = Math.min(1, Math.max(0, (p - gatherEnd) / (finishAt - gatherEnd)));
            const e = r * r;
            const xEase = r * r * (3 - 2 * r);
            x = gatherLeftXI + (targetBeanX + spread - gatherLeftXI) * xEase;
            yPos = gatherTopYI + (rimBeanY - gatherTopYI) * e - Math.sin(r * Math.PI) * 44;
            scale = 1 - 0.5 * e;
            if (r > 0.85) {
              const sink = (r - 0.85) / 0.15;
              opacity = 1 - sink;
              scale *= 1 - 0.55 * sink;
              yPos += sink * 10;
            }
          }
        }

        el.style.opacity = String(opacity);
        el.style.transform = `translate3d(${x}px, ${yPos}px, 0) rotate(${rotation}deg) scale(${scale})`;
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(50, now - (lastTime || now));
      lastTime = now;
      const targetY = window.scrollY;
      const diff = targetY - smoothedY;
      if (Math.abs(diff) < 0.05) {
        smoothedY = targetY;
        render(smoothedY);
        ticking = false;
        rafId = 0;
        return;
      }
      const alpha = 1 - Math.exp(-dt / 90);
      smoothedY += diff * alpha;
      render(smoothedY);
      rafId = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        lastTime = 0;
        rafId = requestAnimationFrame(loop);
      }
    };

    render(smoothedY);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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
          className="absolute left-0 top-0 will-change-transform"
          data-speed={item.speed}
          data-rotation={item.rotation}
          data-base-top={item.baseTop}
          data-offset={item.offset}
          data-side={item.side}
          data-turn-at={item.turnAt}
          data-spread={item.spread}
        >
          <span
            className={`block ${item.sizeClass} ${item.opacityClass} ${item.colorClass}`}
          >
            <BeanSvg />
          </span>
        </span>
      ))}
    </div>
  );
}
