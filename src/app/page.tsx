import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import DepartmentsSection from "@/components/DepartmentsSection";
import {
  SafetyChecklist,
  SectorsSection,
  TrustStrip,
} from "@/components/TrustSections";
import { CONTACT, SERVICES, waUrl } from "@/data/site";

export default function HomePage() {
  const personel = SERVICES.find((s) => s.slug === "personel-servisi")!;
  const ogrenci = SERVICES.find((s) => s.slug === "ogrenci-servisi")!;

  return (
    <>
      <HeroSlider />
      <TrustStrip />

      {/* Öncelikli Hizmet 01: Personel Servisi */}
      <section className="sec sec-white">
        <div className="container">
          <div className="split">
            <div className="split-img">
              <img
                src={personel.img}
                alt="Erkanlar Turizm Personel Servisi — Kocaeli ve Dilovası"
                loading="lazy"
              />
            </div>
            <div className="split-body">
              <span className="kicker">ÖNCELİKLİ HİZMET · 01</span>
              <h2>{personel.name}</h2>
              <p>{personel.introText}</p>
              <ul className="split-list">
                {personel.cards.slice(0, 4).map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href={`/${personel.slug}`} className="btn btn-red">
                  Detayları İncele
                </Link>
                <a
                  href={waUrl("Merhaba, Personel Servisi için fiyat teklifi almak istiyorum.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa"
                >
                  WhatsApp Teklif
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Öncelikli Hizmet 02: Öğrenci Servisi */}
      <section className="sec sec-off">
        <div className="container">
          <div className="split">
            <div className="split-body">
              <span className="kicker">ÖNCELİKLİ HİZMET · 02</span>
              <h2>{ogrenci.name}</h2>
              <p>{ogrenci.introText}</p>
              <ul className="split-list">
                {ogrenci.cards.slice(0, 4).map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href={`/${ogrenci.slug}`} className="btn btn-dark">
                  Detayları İncele
                </Link>
                <a
                  href={waUrl("Merhaba, Öğrenci Servisi için bilgi ve teklif almak istiyorum.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa"
                >
                  WhatsApp Bilgi
                </a>
              </div>
            </div>
            <div className="split-img">
              <img
                src={ogrenci.img}
                alt="Erkanlar Turizm Öğrenci Servisi — Güvenli Okul Taşımacılığı"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tüm Hizmetler (8 Kart) */}
      <section className="sec sec-white" id="hizmetler">
        <div className="container">
          <div className="sec-head">
            <span className="kicker">KURUMSAL ÇÖZÜMLERİMİZ</span>
            <h2>8 Ana Taşımacılık Hizmetimiz</h2>
            <p>
              1986&apos;dan beri {CONTACT.address.split(", ").pop()} ve çevresinde fabrika, okul,
              kurumsal firma ve özel gruplara planlı ulaşım sağlıyoruz.
            </p>
          </div>
          <div className="grid-4">
            {SERVICES.map((srv) => (
              <Link href={`/${srv.slug}`} key={srv.slug} className="srv-tile">
                <img src={srv.img} alt={srv.name} loading="lazy" />
                <div className="srv-tile-body">
                  <span className="srv-tile-num">{srv.code}</span>
                  <h3>{srv.name}</h3>
                  <p>{srv.short}</p>
                  <span className="srv-tile-link">İncele →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SafetyChecklist />
      <SectorsSection />
      <DepartmentsSection />
    </>
  );
}
