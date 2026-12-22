import type { Metadata } from "next";
import DepartmentsSection from "@/components/DepartmentsSection";
import QuoteForm from "@/components/QuoteForm";
import { CONTACT, waUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "İletişim",
  description: `Erkanlar Turizm Dilovası/Kocaeli iletişim bilgileri, telefon, WhatsApp hattı, adres, harita ve online teklif formu. Tel: ${CONTACT.phoneDisplay}`,
  alternates: {
    canonical: "https://www.erkanlarturizm.com/iletisim",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <img src="/images/vip-ext.jpg" alt="Erkanlar Turizm İletişim" />
        <div className="page-hero-body">
          <div className="container">
            <span className="kicker kicker-dark">7/24 OPERASYON İLETİŞİM</span>
            <h1>İletişim</h1>
            <p>
              Hızlı fiyat teklifi, rota planlaması veya kurumsal iş birlikleri için bize
              telefon, WhatsApp ya da online form üzerinden doğrudan ulaşabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Hızlı İletişim Kartı */}
      <section className="sec sec-white">
        <div className="container">
          <div className="grid-4" style={{ marginBottom: 42 }}>
            <a
              href={`tel:${CONTACT.phoneHref}`}
              style={{
                background: "#111111",
                color: "#ffffff",
                borderRadius: 14,
                padding: "22px 20px",
                borderTop: "3px solid #d90429",
                display: "block",
                textDecoration: "none",
              }}
            >
              <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "#ff2e4d", letterSpacing: "0.08em" }}>
                TELEFON HATTI
              </div>
              <div style={{ fontSize: "1.12rem", fontWeight: 800, marginTop: 6 }}>
                {CONTACT.phoneDisplay}
              </div>
              <div style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.68)", marginTop: 4 }}>
                Hemen arayın
              </div>
            </a>

            <a
              href={waUrl("Merhaba, Erkanlar Turizm hizmetleri hakkında bilgi almak istiyorum.")}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#111111",
                color: "#ffffff",
                borderRadius: 14,
                padding: "22px 20px",
                borderTop: "3px solid #00a859",
                display: "block",
                textDecoration: "none",
              }}
            >
              <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "#25d366", letterSpacing: "0.08em" }}>
                WHATSAPP
              </div>
              <div style={{ fontSize: "1.12rem", fontWeight: 800, marginTop: 6 }}>
                {CONTACT.phoneDisplay}
              </div>
              <div style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.68)", marginTop: 4 }}>
                Hızlı mesaj gönderin
              </div>
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              style={{
                background: "#111111",
                color: "#ffffff",
                borderRadius: 14,
                padding: "22px 20px",
                borderTop: "3px solid #d90429",
                display: "block",
                textDecoration: "none",
              }}
            >
              <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "#ff2e4d", letterSpacing: "0.08em" }}>
                KURUMSAL E-POSTA
              </div>
              <div style={{ fontSize: "0.98rem", fontWeight: 800, marginTop: 6, wordBreak: "break-word" }}>
                {CONTACT.email}
              </div>
              <div style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.68)", marginTop: 4 }}>
                Teklif & evrak iletimi
              </div>
            </a>

            <div
              style={{
                background: "#111111",
                color: "#ffffff",
                borderRadius: 14,
                padding: "22px 20px",
                borderTop: "3px solid #d90429",
              }}
            >
              <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "#ff2e4d", letterSpacing: "0.08em" }}>
                ÇALIŞMA SAATLERİ
              </div>
              <div style={{ fontSize: "0.95rem", fontWeight: 700, marginTop: 6, lineHeight: 1.45 }}>
                {CONTACT.hours}
              </div>
            </div>
          </div>

          <div className="split" style={{ alignItems: "start" }}>
            {/* Sol: Adres, Sosyal Medya ve Harita */}
            <div>
              <div className="corp-card" style={{ marginBottom: 20 }}>
                <span className="kicker">MERKEZ OFİS</span>
                <h3>Adres & Sosyal Medya</h3>
                <p style={{ color: "#374151", marginBottom: 14 }}>{CONTACT.address}</p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <a
                    href={CONTACT.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm"
                  >
                    YouTube
                  </a>
                  <a
                    href={CONTACT.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm"
                  >
                    Facebook
                  </a>
                  <a
                    href={CONTACT.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm"
                  >
                    X (Twitter)
                  </a>
                  <a
                    href={waUrl("Merhaba, Erkanlar Turizm'e ulaşmak istiyorum.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-wa btn-sm"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="map-box">
                <iframe
                  title="Erkanlar Turizm Dilovası/Kocaeli Harita"
                  src="https://maps.google.com/maps?q=Orhangazi%20228.%20Sk.%20No%3A3%20Dilovas%C4%B1%20Kocaeli&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="320"
                  style={{ border: 0, display: "block" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Sağ: Siyah Başlıklı Teklif Formu */}
            <div
              style={{
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid #e5e7eb",
                boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
                background: "#ffffff",
              }}
            >
              <div
                style={{
                  background: "#111111",
                  color: "#ffffff",
                  padding: "22px 26px",
                  borderBottom: "3px solid #d90429",
                }}
              >
                <span className="kicker kicker-dark" style={{ marginBottom: 4 }}>
                  ONLINE TEKLİF
                </span>
                <h2 style={{ fontSize: "1.35rem", margin: 0, color: "#ffffff" }}>
                  Hızlı Teklif & Mesaj Formu
                </h2>
              </div>
              <div style={{ padding: "24px 26px" }}>
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <DepartmentsSection />
    </>
  );
}
