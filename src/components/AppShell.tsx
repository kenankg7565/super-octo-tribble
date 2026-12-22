"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT, SERVICES, waUrl } from "@/data/site";
import QuoteForm from "./QuoteForm";

type Lang = "tr" | "en";
type LegalKey = "kvkk" | "gizlilik" | "cerez";

interface AppCtxValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  openQuote: (service?: string) => void;
  openLegal: (key: LegalKey) => void;
}

const AppCtx = createContext<AppCtxValue>({
  lang: "tr",
  setLang: () => {},
  openQuote: () => {},
  openLegal: () => {},
});

export function useApp() {
  return useContext(AppCtx);
}

const NAV_ITEMS = [
  { href: "/", tr: "ANA SAYFA", en: "HOME" },
  { href: "/personel-servisi", tr: "PERSONEL SERVİSİ", en: "STAFF SHUTTLE" },
  { href: "/ogrenci-servisi", tr: "ÖĞRENCİ SERVİSİ", en: "SCHOOL TRANSPORT" },
  { href: "/vip-transfer", tr: "VIP TRANSFER", en: "VIP TRANSFER" },
  { href: "/turizm-tasimaciligi", tr: "TURİZM TAŞIMACILIĞI", en: "TOURISM COACH" },
  { href: "/arac-filomuz", tr: "ARAÇ FİLOMUZ", en: "OUR FLEET" },
  { href: "/kurumsal", tr: "KURUMSAL", en: "CORPORATE" },
  { href: "/iletisim", tr: "İLETİŞİM", en: "CONTACT" },
];

const LEGAL_TEXT: Record<LegalKey, [string, string]> = {
  kvkk: [
    "KVKK Aydınlatma Metni",
    "6698 sayılı KVKK kapsamında iletişim ve teklif formlarındaki bilgiler yalnızca talebinizin değerlendirilmesi ve sizinle iletişim kurulması amacıyla işlenmektedir.",
  ],
  gizlilik: [
    "Gizlilik Politikası",
    "Paylaşılan kurumsal bilgiler gizlilik ilkeleri doğrultusunda korunur ve üçüncü taraflarla paylaşılmaz.",
  ],
  cerez: [
    "Çerez Politikası",
    "Üçüncü taraf takip çerezi kullanılmaz; dil tercihiniz tarayıcınızın yerel belleğinde tutulur.",
  ],
};

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [lang, setLangState] = useState<Lang>("tr");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quoteSvc, setQuoteSvc] = useState<string | null>(null);
  const [legalKey, setLegalKey] = useState<LegalKey | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("erkanlar_lang");
      if (saved === "en" || saved === "tr") setLangState(saved);
    } catch {}
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("erkanlar_lang", l);
    } catch {}
  };

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <AppCtx.Provider
      value={{
        lang,
        setLang,
        openQuote: (svc) => setQuoteSvc(svc || "Personel Servisi"),
        openLegal: (key) => setLegalKey(key),
      }}
    >
      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand-logo-wrap" aria-label="Erkanlar Turizm Ana Sayfa">
            <img src="/images/erkanlar-logo.jpg" alt="Erkanlar Turizm Logo" className="brand-logo-img" />
          </Link>

          <nav className="desktop-nav" aria-label="Ana Menü">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${pathname === item.href ? "active" : ""}`}
              >
                {lang === "en" ? item.en : item.tr}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <div className="lang-switch" aria-label="Dil Seçimi">
              <button
                type="button"
                className={`lang-btn ${lang === "tr" ? "active" : ""}`}
                onClick={() => setLang("tr")}
              >
                TR
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === "en" ? "active" : ""}`}
                onClick={() => setLang("en")}
              >
                EN
              </button>
            </div>
            <button type="button" className="btn btn-red btn-sm" onClick={() => setQuoteSvc("Personel Servisi")}>
              {lang === "en" ? "GET QUOTE" : "TEKLİF AL"}
            </button>
          </div>

          <button
            type="button"
            className="burger"
            aria-label="Menüyü Aç"
            onClick={() => setDrawerOpen(true)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <>
          <div className="drawer-bg" onClick={() => setDrawerOpen(false)} />
          <aside className="drawer" aria-label="Mobil Menü">
            <div className="drawer-head">
              <span style={{ color: "#fff", fontWeight: 800, letterSpacing: "0.1em", fontSize: 13 }}>
                ERKANLAR TURİZM
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Menüyü Kapat"
                style={{ width: 34, height: 34, background: "#1a1a1a", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                ✕
              </button>
            </div>
            <nav className="drawer-nav">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setDrawerOpen(false)}>
                  {lang === "en" ? item.en : item.tr}
                </Link>
              ))}
              <Link href="/sss" onClick={() => setDrawerOpen(false)}>
                {lang === "en" ? "FAQ" : "SSS"}
              </Link>
            </nav>
            <div className="drawer-foot">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <button
                  type="button"
                  className={`btn btn-sm ${lang === "tr" ? "btn-red" : "btn-ghost"}`}
                  onClick={() => setLang("tr")}
                >
                  Türkçe
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${lang === "en" ? "btn-red" : "btn-ghost"}`}
                  onClick={() => setLang("en")}
                >
                  English
                </button>
              </div>
              <button
                type="button"
                className="btn btn-red btn-sm"
                onClick={() => {
                  setDrawerOpen(false);
                  setQuoteSvc("Personel Servisi");
                }}
              >
                {lang === "en" ? "GET QUOTE" : "TEKLİF AL"}
              </button>
              <a className="btn btn-wa btn-sm" href={waUrl("Merhaba Erkanlar Turizm, bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer">
                WHATSAPP
              </a>
            </div>
          </aside>
        </>
      )}

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ marginBottom: 14, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
                <span className="brand-logo-wrap brand-logo-wrap-lg">
                  <img src="/images/erkanlar-logo.jpg" alt="Erkanlar Turizm Logo" className="brand-logo-img brand-logo-img-lg" />
                </span>
                <span style={{ fontSize: 10.5, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--red-light)", fontWeight: 700 }}>
                  {lang === "en" ? CONTACT.taglineEn : CONTACT.taglineTr}
                </span>
              </div>
              <p style={{ fontSize: 13.5, maxWidth: 340, lineHeight: 1.6 }}>
                1986’dan beri Kocaeli’de personel servisi, öğrenci taşımacılığı, VIP transfer ve kurumsal filo yönetiminde güvenilir ve dakik hizmet.
              </p>
              <div className="socials">
                <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ background: "#1877f2", borderColor: "#1877f2" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z" /></svg>
                </a>
                <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" style={{ background: "#d90429", borderColor: "#d90429" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" /></svg>
                </a>
                <a href={CONTACT.x} target="_blank" rel="noopener noreferrer" aria-label="X" style={{ background: "#000000", borderColor: "rgba(255,255,255,0.35)" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                </a>
                <a href={waUrl("Merhaba Erkanlar Turizm.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style={{ background: "#00a859", borderColor: "#00a859" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
                </a>
              </div>
            </div>

            <div>
              <h4>{lang === "en" ? "Services" : "Hizmetlerimiz"}</h4>
              <ul>
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/${s.slug}`}>{lang === "en" ? s.nameEn : s.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4>{lang === "en" ? "Corporate" : "Kurumsal"}</h4>
              <ul>
                <li><Link href="/">Ana Sayfa</Link></li>
                <li><Link href="/arac-filomuz">Araç Filomuz</Link></li>
                <li><Link href="/kurumsal">Hakkımızda &amp; Künye</Link></li>
                <li><Link href="/sss">Sıkça Sorulan Sorular (SSS)</Link></li>
                <li><Link href="/iletisim">İletişim &amp; Konum</Link></li>
              </ul>
            </div>

            <div>
              <h4>{lang === "en" ? "Contact" : "İletişim"}</h4>
              <ul>
                <li><a href={`tel:${CONTACT.phoneHref}`} style={{ color: "#fff", fontWeight: 700 }}>{CONTACT.phoneDisplay}</a></li>
                <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
                <li>{CONTACT.address}</li>
                <li style={{ color: "#9ca3af", fontSize: 12.5 }}>{CONTACT.hours}</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2023 Erkanlar Turizm Kurumsal Taşımacılık. Tüm hakları saklıdır.</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              <button type="button" onClick={() => setLegalKey("kvkk")}>KVKK Aydınlatma</button>
              <button type="button" onClick={() => setLegalKey("gizlilik")}>Gizlilik</button>
              <button type="button" onClick={() => setLegalKey("cerez")}>Çerez Politikası</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Right-Side Action Stack */}
      <div className="mobile-bar">
        <button type="button" className="mb-quote" onClick={() => setQuoteSvc("Personel Servisi")}>
          {lang === "en" ? "QUOTE" : "TEKLİF AL"}
        </button>
        <a href={`tel:${CONTACT.phoneHref}`}>{lang === "en" ? "CALL" : "ARA"}</a>
        <a className="mb-wa" href={waUrl("Merhaba Erkanlar Turizm.")} target="_blank" rel="noopener noreferrer">
          WHATSAPP
        </a>
      </div>

      {/* Quote Modal */}
      {quoteSvc && (
        <div className="modal-bg" onClick={(e) => e.target === e.currentTarget && setQuoteSvc(null)}>
          <div className="modal-box">
            <button type="button" className="modal-close" onClick={() => setQuoteSvc(null)}>✕</button>
            <div className="modal-body">
              <div className="kicker kicker-dark">Kurumsal Teklif</div>
              <h2 style={{ fontSize: 24, marginBottom: 18 }}>Teklif Alma Formu</h2>
              <QuoteForm
                defaultService={quoteSvc}
                onOpenKvkk={() => setLegalKey("kvkk")}
                onClose={() => setQuoteSvc(null)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Legal Modal */}
      {legalKey && (
        <div className="modal-bg" onClick={(e) => e.target === e.currentTarget && setLegalKey(null)}>
          <div className="modal-box" style={{ maxWidth: 520 }}>
            <button type="button" className="modal-close" onClick={() => setLegalKey(null)}>✕</button>
            <div className="modal-body">
              <div className="kicker kicker-dark">{LEGAL_TEXT[legalKey][0]}</div>
              <p style={{ fontSize: 14.5, color: "var(--muted)", marginBottom: 20, lineHeight: 1.65 }}>
                {LEGAL_TEXT[legalKey][1]}
              </p>
              <button type="button" className="btn btn-dark btn-sm" onClick={() => setLegalKey(null)}>
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </AppCtx.Provider>
  );
}
