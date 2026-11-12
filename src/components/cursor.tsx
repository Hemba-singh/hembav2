import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let frame = 0;
    let seen = false;

    const paint = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(paint);
    };

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!seen) {
        seen = true;
        setArmed(true);
      }
      const target = event.target instanceof Element ? event.target : null;
      const field = Boolean(target?.closest("input, textarea, select"));
      const hot = Boolean(target?.closest("a, button"));
      dot.current?.classList.toggle("is-hidden", field);
      ring.current?.classList.toggle("is-hidden", field);
      ring.current?.classList.toggle("is-hot", hot && !field);
    };

    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      root.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={dot} className={armed ? "cursor-dot" : "cursor-dot is-hidden"} />
      <div ref={ring} className={armed ? "cursor-ring" : "cursor-ring is-hidden"} />
    </>
  );
}
