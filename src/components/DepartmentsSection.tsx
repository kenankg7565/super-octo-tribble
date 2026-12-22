import React from "react";
import { CONTACT, DEPARTMENTS } from "@/data/site";

export default function DepartmentsSection() {
  return (
    <section
      style={{
        background: "#111111",
        padding: "68px 0",
        borderTop: "4px solid #d90429",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 20,
            marginBottom: 34,
            paddingBottom: 22,
            borderBottom: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <div>
            <div className="kicker">Yönetim &amp; Departmanlar</div>
            <h2 style={{ color: "#fff", fontSize: "clamp(26px, 3vw, 34px)" }}>Doğrudan Muhatap Kadromuz</h2>
            <p style={{ color: "#b0b7c0", fontSize: 14, marginTop: 6 }}>
              Çağrı merkezi beklemeden ilgili departman yöneticimizle doğrudan görüşün.
            </p>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              background: "#1a1a1a",
              border: "1px solid rgba(255,255,255,0.14)",
              borderLeft: "4px solid #d90429",
              padding: "14px 20px",
            }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                background: "#d90429",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: 18,
              }}
            >
              ★
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#fff", lineHeight: 1 }}>
                {CONTACT.googleRating}
                <span style={{ fontSize: 13, color: "#9ca3af" }}>/5</span>
              </div>
              <div style={{ fontSize: 12, color: "#d1d5db", marginTop: 3 }}>
                <strong style={{ color: "#fff", display: "block" }}>Google Değerlendirme</strong>
                {CONTACT.googleReviews} gerçek müşteri yorumu
              </div>
            </div>
          </div>
        </div>

        <div className="grid-4">
          {DEPARTMENTS.map((d) => {
            const msg = encodeURIComponent(`Merhaba ${d.name}, Erkanlar Turizm ${d.unitTr} hakkında bilgi almak istiyorum.`);
            return (
              <article
                key={d.phone}
                style={{
                  background: "#1a1a1a",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderTop: "3px solid #d90429",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    background: "#0b0b0b",
                    padding: "20px 18px 16px",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      background: "#d90429",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 15,
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {d.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#ff2e4d" }}>
                      {d.roleTr}
                    </div>
                    <h3 style={{ fontSize: 18, color: "#fff", marginTop: 2 }}>{d.name}</h3>
                  </div>
                </div>
                <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                  <span
                    style={{
                      alignSelf: "flex-start",
                      background: "rgba(217,4,41,0.14)",
                      border: "1px solid rgba(217,4,41,0.4)",
                      color: "#ffcdd4",
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: "4px 9px",
                      textTransform: "uppercase",
                    }}
                  >
                    {d.unitTr}
                  </span>
                  <p style={{ fontSize: 13.5, color: "#c7cdd6", lineHeight: 1.5 }}>{d.descTr}</p>
                  <div style={{ marginTop: "auto", display: "grid", gap: 8, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                    <a
                      href={`tel:${d.href}`}
                      style={{
                        background: "#0e0e0e",
                        border: "1px solid rgba(255,255,255,0.16)",
                        color: "#fff",
                        padding: "9px 12px",
                        textAlign: "center",
                        fontSize: 14.5,
                        fontWeight: 800,
                      }}
                    >
                      {d.phone}
                    </a>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                      <a href={`tel:${d.href}`} style={{ background: "#d90429", color: "#fff", padding: "8px 4px", textAlign: "center", fontSize: 11, fontWeight: 800, textTransform: "uppercase" }}>
                        Ara
                      </a>
                      <a href={`https://wa.me/${d.wa}?text=${msg}`} target="_blank" rel="noopener noreferrer" style={{ background: "#00a859", color: "#fff", padding: "8px 4px", textAlign: "center", fontSize: 11, fontWeight: 800, textTransform: "uppercase" }}>
                        WA
                      </a>
                      <a href={`mailto:${CONTACT.email}`} style={{ border: "1px solid rgba(255,255,255,0.28)", color: "#fff", padding: "8px 4px", textAlign: "center", fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>
                        Mail
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
