"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { HERO_SLIDES } from "@/data/site";
import { useApp } from "./AppShell";

export default function HeroSlider() {
  const { lang, openQuote } = useApp();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero-slider">
      {HERO_SLIDES.map((s, i) => (
        <div key={s.route} className={`slide ${i === idx ? "active" : ""}`}>
          <img src={s.img} alt={lang === "en" ? s.titleEn : s.titleTr} />
          <div className="slide-scrim" />
          <div className="container slide-inner">
            <div className="slide-content">
              <div className="kicker">{lang === "en" ? s.kickerEn : s.kickerTr}</div>
              <h1 className="slide-title">{lang === "en" ? s.titleEn : s.titleTr}</h1>
              <p className="slide-desc">{lang === "en" ? s.descEn : s.descTr}</p>
              <div className="slide-btns">
                <button type="button" className="btn btn-red" onClick={() => openQuote(s.quoteService)}>
                  {lang === "en" ? s.ctaEn : s.ctaTr}
                </button>
                <Link href={s.route} className="btn btn-ghost">
                  {lang === "en" ? "Learn More" : "Detaylı İncele"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        className="slider-arrow slider-prev"
        aria-label="Önceki slayt"
        onClick={() => setIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
      >
        ‹
      </button>
      <button
        type="button"
        className="slider-arrow slider-next"
        aria-label="Sonraki slayt"
        onClick={() => setIdx((p) => (p + 1) % HERO_SLIDES.length)}
      >
        ›
      </button>

      <div className="slider-hud">
        <div className="container slider-hud-inner">
          <div className="slide-counter">0{idx + 1} / 0{HERO_SLIDES.length}</div>
          <div className="slide-dots">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.route}
                type="button"
                className={`slide-dot ${i === idx ? "active" : ""}`}
                aria-label={`Slayt ${i + 1}`}
                onClick={() => setIdx(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
