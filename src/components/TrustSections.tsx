import React from "react";
import { CONTACT, SAFETY_CHECKS, SECTORS } from "@/data/site";

export function TrustStrip() {
  const items = [
    ["40+ Yıl Tecrübe", "1986’dan beri Kocaeli’de kesintisiz"],
    ["Kocaeli & İstanbul", "Dilovası, Gebze OSB & Anadolu Yakası"],
    [`${CONTACT.googleRating} / 5 Google`, `${CONTACT.googleReviews} gerçek müşteri değerlendirmesi`],
    ["7/24 Operasyon", "Aktif sefer & acil destek hattı"],
  ];
  return (
    <section style={{ background: "#111111", borderBottom: "4px solid #d90429", padding: "22px 0" }}>
      <div className="container grid-4">
        {items.map(([big, sub]) => (
          <div
            key={big}
            style={{ padding: "12px 14px", background: "#1a1a1a", borderLeft: "3px solid #d90429" }}
          >
            <div style={{ fontSize: 18, fontWeight: 900, color: "#fff" }}>{big}</div>
            <div style={{ fontSize: 12, color: "#c2c8d1", marginTop: 3 }}>{sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SafetyChecklist() {
  return (
    <section className="sec sec-white" style={{ borderBottom: "1px solid var(--line)" }}>
      <div className="container">
        <div
          style={{
            background: "#111111",
            borderTop: "4px solid #d90429",
            padding: 32,
          }}
        >
          <div className="sec-head" style={{ borderBottom: "1px solid rgba(255,255,255,0.12)", paddingBottom: 18 }}>
            <div>
              <div className="kicker">Günlük Güvenlik Standardı</div>
              <h2 style={{ color: "#fff" }}>Araç Güvenlik &amp; Günlük Kontrol Listesi</h2>
            </div>
            <span
              style={{
                background: "rgba(217,4,41,0.18)",
                border: "1px solid #d90429",
                color: "#fff",
                fontSize: 11.5,
                fontWeight: 800,
                padding: "7px 12px",
                textTransform: "uppercase",
              }}
            >
              6 Nokta Kontrol
            </span>
          </div>
          <div className="grid-3">
            {SAFETY_CHECKS.map(([t, d]) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                  background: "#1a1a1a",
                  border: "1px solid rgba(255,255,255,0.09)",
                  padding: 16,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    background: "#d90429",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 900,
                    flexShrink: 0,
                  }}
                >
                  ✓
                </div>
                <div>
                  <h3 style={{ color: "#fff", fontSize: 15, marginBottom: 4 }}>{t}</h3>
                  <p style={{ color: "#c2c8d1", fontSize: 13 }}>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectorsSection() {
  return (
    <section className="sec sec-off" style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="kicker kicker-dark">Sektörel Deneyim</div>
            <h2>Hizmet Verdiğimiz Sektörler</h2>
          </div>
        </div>
        <div className="grid-3">
          {SECTORS.map(([t, d], i) => (
            <article key={t} className="corp-card" style={{ borderTopColor: "#111111" }}>
              <div style={{ fontSize: 11, fontWeight: 900, color: "#d90429", marginBottom: 6 }}>0{i + 1}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CorporateProfile() {
  const rows = [
    ["Ticari Ünvan", "Erkanlar Turizm"],
    ["Kuruluş & Tecrübe", "1986’dan beri · 40 Yıllık Deneyim"],
    ["Merkez Bölge", "Dilovası / Kocaeli"],
    ["Hizmet Ağı", "Kocaeli, Gebze OSB & İstanbul Anadolu Yakası"],
    ["Kalite Standartları", "ISO 9001 · ISO 45001 · Yetki & SRC Belgeli"],
    ["Telefon & WhatsApp", CONTACT.phoneDisplay],
    ["E-posta", CONTACT.email],
    ["Açık Adres", CONTACT.address],
  ];
  const steps = [
    ["1986", "Kocaeli’de Başlangıç", "Güvenli ve dakik taşımacılık anlayışıyla Kocaeli’de faaliyetlerin temelleri atıldı."],
    ["Bölgesel Büyüme", "OSB & İlçe Ağı", "Dilovası, Gebze, Darıca, Çayırova ve çevre OSB hatlarında düzenli servis ağı genişletildi."],
    ["Kurumsal Standart", "Kalite & İSG Süreçleri", "Öğrenci taşımacılığı, VIP transfer ve ISO kalite süreçleriyle yapı güçlendirildi."],
    ["Bugün · 40. Yıl", "Modern Filo & 7/24 Destek", "GPS takip, yedek araç güvencesi ve doğrudan muhatap kadrosuyla kesintisiz hizmet."],
  ];
  return (
    <section className="sec sec-off" style={{ borderBottom: "1px solid var(--line)" }}>
      <div className="container grid-2">
        <article style={{ background: "#fff", border: "1px solid var(--line)", overflow: "hidden" }}>
          <div style={{ background: "#111111", padding: "18px 24px", borderBottom: "3px solid #d90429", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 10.5, fontWeight: 800, color: "#ff2e4d", letterSpacing: "0.14em", textTransform: "uppercase" }}>Resmi Bilgiler</div>
              <h2 style={{ color: "#fff", fontSize: 21, marginTop: 4 }}>Kurumsal Künye</h2>
            </div>
            <span style={{ background: "#d90429", color: "#fff", fontSize: 12, fontWeight: 900, padding: "6px 11px" }}>1986 – 2026</span>
          </div>
          <div style={{ padding: "8px 24px 18px" }}>
            {rows.map(([k, v], i) => (
              <div key={k} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 6, padding: "11px 0", borderBottom: i < rows.length - 1 ? "1px solid #eceef2" : "none" }}>
                <span style={{ fontSize: 11.5, fontWeight: 800, textTransform: "uppercase", color: "var(--muted)" }}>{k}</span>
                <span style={{ fontSize: 13.5, fontWeight: 700, color: "var(--black)", textAlign: "right" }}>{v}</span>
              </div>
            ))}
          </div>
        </article>

        <article style={{ background: "#111111", borderTop: "3px solid #d90429", padding: 26, display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.12)", paddingBottom: 16 }}>
            <div>
              <div style={{ fontSize: 10.5, fontWeight: 800, color: "#ff2e4d", letterSpacing: "0.14em", textTransform: "uppercase" }}>Köklü Tecrübe</div>
              <h2 style={{ color: "#fff", fontSize: 22, marginTop: 4 }}>Kocaeli’de 40 Yıllık Hizmet</h2>
            </div>
            <div style={{ background: "#d90429", color: "#fff", padding: "10px 14px", textAlign: "center", lineHeight: 1 }}>
              <div style={{ fontSize: 24, fontWeight: 900 }}>40+</div>
              <div style={{ fontSize: 10, fontWeight: 800, marginTop: 3 }}>YIL</div>
            </div>
          </div>
          <div style={{ display: "grid", gap: 14 }}>
            {steps.map(([yr, title, desc]) => (
              <div key={yr} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ minWidth: 104, background: "#1a1a1a", borderLeft: "3px solid #d90429", color: "#fff", fontSize: 11, fontWeight: 800, padding: "6px 8px", textAlign: "center" }}>{yr}</span>
                <div>
                  <h3 style={{ color: "#fff", fontSize: 15, marginBottom: 3 }}>{title}</h3>
                  <p style={{ color: "#c2c8d1", fontSize: 13 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
