"use client";

import { useEffect, useRef } from "react";

const up =
  "M0.0572103 5.87755L-0.000319998 4.13997L4.07325 0.0664059L8.11231 4.10546L8.05771 5.90913L6.05745 3.90887C5.57058 3.422 5.13434 2.9761 4.74872 2.57033L4.71804 9.06641L3.36388 9.00572L3.39471 2.5098C3.01832 2.90654 2.58958 3.34518 2.10892 3.82585L0.0572103 5.87755Z";
const down =
  "M8.0551 3.25526L8.11263 4.99284L4.03906 9.06641L8.55272e-07 5.02735L0.0545993 3.22368L2.05486 5.22394C2.54173 5.71081 2.97797 6.15671 3.36359 6.56248L3.39427 0.0664057L4.74842 0.127091L4.7176 6.62301C5.09398 6.22627 5.52273 5.78763 6.00339 5.30696L8.0551 3.25526Z";

export function CustomCursor() {
  const node = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = node.current;
    const touch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (!cursor || touch) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let frame = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
    };
    const press = (event: PointerEvent) => {
      const zone = (event.target as Element | null)?.closest?.("[data-cursor='drag']");
      zone?.setAttribute("data-drag-status", "grabbing");
    };
    const release = () => {
      document.querySelectorAll("[data-drag-status='grabbing']").forEach((zone) => {
        zone.setAttribute("data-drag-status", "grab");
      });
    };
    const tick = () => {
      const amount = reduced ? 1 : 0.18;
      cx += (x - cx) * amount;
      cy += (y - cy) * amount;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
    };
  }, []);

  return (
    <div ref={node} className="osmo-cursor" aria-hidden="true">
      <div className="osmo-cursor__dots">
        <span />
        <span />
      </div>
      <div className="osmo-cursor__bubble">
        <div className="osmo-cursor__arrow">
          <svg viewBox="0 0 9 10" fill="none" aria-hidden="true">
            <path fillRule="evenodd" d={up} fill="currentColor" />
          </svg>
          <svg viewBox="0 0 9 10" fill="none" aria-hidden="true">
            <path fillRule="evenodd" d={down} fill="currentColor" />
          </svg>
        </div>
        <div className="osmo-cursor__drag">
          <span>Drag</span>
        </div>
      </div>
    </div>
  );
}
