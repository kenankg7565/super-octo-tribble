"use client";

import React, { useState } from "react";
import { FLEET, Vehicle } from "@/data/site";
import { useApp } from "./AppShell";

const CATS = ["Tümü", "VIP", "Minibüs", "Midibüs", "Otobüs"] as const;

export default function FleetClient() {
  const { openQuote } = useApp();
  const [cat, setCat] = useState<string>("Tümü");
  const [activeVehicle, setActiveVehicle] = useState<Vehicle | null>(null);
  const [imgIdx, setImgIdx] = useState(0);

  const list = cat === "Tümü" ? FLEET : FLEET.filter((v) => v.cat === cat);

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            className={`btn btn-sm ${cat === c ? "btn-red" : "btn-ghost"}`}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid-3">
        {list.map((v) => (
          <article key={v.id} className="fleet-card">
            <img src={v.img} alt={v.model} />
            <div className="fleet-card-body">
              <span className="fleet-cap">{v.cap} · {v.cat}</span>
              <h3>{v.model}</h3>
              <p>{v.desc}</p>
              <div className="fleet-feats">
                {v.features.map((f) => (
                  <span key={f}>{f}</span>
                ))}
              </div>
              <div style={{ marginTop: "auto", display: "flex", gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-red btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setActiveVehicle(v);
                    setImgIdx(0);
                  }}
                >
                  Açıları Gör
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => openQuote("Personel Servisi")}>
                  Teklif Al
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeVehicle && (
        <div className="modal-bg" onClick={(e) => e.target === e.currentTarget && setActiveVehicle(null)}>
          <div className="modal-box">
            <button type="button" className="modal-close" onClick={() => setActiveVehicle(null)}>✕</button>
            <div style={{ background: "#111111" }}>
              <img
                src={activeVehicle.gallery[imgIdx]?.src || activeVehicle.img}
                alt={activeVehicle.model}
                style={{ width: "100%", maxHeight: 380, objectFit: "contain" }}
              />
            </div>
            {activeVehicle.gallery.length > 1 && (
              <div style={{ display: "flex", gap: 8, padding: "12px 20px", borderBottom: "1px solid var(--line)", flexWrap: "wrap" }}>
                {activeVehicle.gallery.map((g, i) => (
                  <button
                    key={g.label}
                    type="button"
                    onClick={() => setImgIdx(i)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "5px 10px",
                      border: `1.5px solid ${i === imgIdx ? "#d90429" : "var(--line)"}`,
                      background: i === imgIdx ? "var(--off)" : "#fff",
                      fontWeight: 700,
                      fontSize: 12,
                    }}
                  >
                    <img src={g.src} alt={g.label} style={{ width: 42, height: 28, objectFit: "cover" }} />
                    <span>{g.label}</span>
                  </button>
                ))}
              </div>
            )}
            <div className="modal-body">
              <div className="kicker kicker-dark">{activeVehicle.cat} · {activeVehicle.cap}</div>
              <h2 style={{ fontSize: 24, marginBottom: 8 }}>{activeVehicle.model}</h2>
              <p style={{ color: "var(--muted)", marginBottom: 14 }}>{activeVehicle.desc}</p>
              <p style={{ fontSize: 13.5, marginBottom: 16 }}>
                <strong>Kullanım:</strong> {activeVehicle.usage}
              </p>
              <button
                type="button"
                className="btn btn-red btn-sm"
                onClick={() => {
                  setActiveVehicle(null);
                  openQuote("Personel Servisi");
                }}
              >
                Teklif Al
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
