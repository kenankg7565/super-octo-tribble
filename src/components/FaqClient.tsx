"use client";

import React, { useState } from "react";
import { FAQS } from "@/data/site";
import { useApp } from "./AppShell";

const CATS = ["Tümü", "Genel", "Personel", "Öğrenci", "VIP & Havalimanı", "Fiyat & Sözleşme"];

export default function FaqClient() {
  const { openQuote } = useApp();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("Tümü");
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = FAQS.filter((f) => {
    const matchCat = cat === "Tümü" || f.cat === cat;
    const q = query.trim().toLowerCase();
    const matchQ = !q || (f.q + " " + f.a).toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div style={{ maxWidth: 960, margin: "0 auto" }}>
      <div style={{ display: "grid", gap: 14, marginBottom: 24 }}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Soru veya anahtar kelime ara (ör. vardiya, sigorta, fiyat)..."
          style={{ width: "100%", padding: "14px 16px", fontSize: 15, border: "1.5px solid #111111" }}
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              style={{
                padding: "8px 14px",
                fontSize: 12,
                fontWeight: 700,
                border: `1.5px solid ${cat === c ? "#d90429" : "var(--line)"}`,
                background: cat === c ? "#d90429" : "var(--off)",
                color: cat === c ? "#fff" : "#111111",
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.map((f, i) => (
        <div key={f.q} className="faq-item">
          <button
            type="button"
            className="faq-q"
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
          >
            <span>
              <small style={{ display: "block", fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase", color: "#d90429", marginBottom: 3 }}>
                {f.cat}
              </small>
              {f.q}
            </span>
            <span>{openIdx === i ? "−" : "+"}</span>
          </button>
          {openIdx === i && <div className="faq-a">{f.a}</div>}
        </div>
      ))}

      <div style={{ marginTop: 28, padding: 24, background: "var(--off)", borderLeft: "4px solid #d90429", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
        <div>
          <h3 style={{ fontSize: 18, marginBottom: 4 }}>Başka bir sorunuz mu var?</h3>
          <p style={{ fontSize: 13.5, color: "var(--muted)" }}>Teklif formumuz veya WhatsApp hattımız üzerinden doğrudan ulaşın.</p>
        </div>
        <button type="button" className="btn btn-red btn-sm" onClick={() => openQuote("Personel Servisi")}>
          Teklif Al
        </button>
      </div>
    </div>
  );
}
