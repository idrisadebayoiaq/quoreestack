"use client";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const items = Children.toArray(children);

  function update() {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  function move(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * Math.max(320, el.clientWidth * 0.82), behavior: reduced ? "auto" : "smooth" });
  }
  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="carousel-controls" aria-label={`${label} controls`}>
        <button type="button" className="carousel-btn" onClick={() => move(-1)} disabled={!canPrev} aria-label={`Previous ${label}`}>←</button>
        <button type="button" className="carousel-btn" onClick={() => move(1)} disabled={!canNext} aria-label={`Next ${label}`}>→</button>
      </div>
      <div className="carousel-track" ref={track} onScroll={update} tabIndex={0} aria-label={`${label}. Scroll or swipe to see more.`}>
        {items.map((item, index) => (
          <div className="carousel-slide" key={index} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${items.length}`}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AnimatedHeading({ text, level = 2, typing = false }: { text: string; level?: 1 | 2; typing?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(typing ? "" : text);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      setVisible(true);
      setShown(text);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  useEffect(() => {
    if (!typing || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      return;
    }
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setShown(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, 42);
    return () => window.clearInterval(timer);
  }, [typing, visible, text]);

  const Tag = level === 1 ? "h1" : "h2";
  return (
    <Tag ref={ref} className={`animated-heading${visible ? " is-visible" : ""}${typing ? " typing-heading" : ""}`} aria-label={text}>
      <span aria-hidden="true">{shown}</span>
      {typing && shown.length < text.length ? <span className="typing-caret" aria-hidden="true" /> : null}
    </Tag>
  );
}
