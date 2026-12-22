import type { Metadata } from "next";
import DepartmentsSection from "@/components/DepartmentsSection";
import {
  CorporateProfile,
  SafetyChecklist,
  SectorsSection,
} from "@/components/TrustSections";

export const metadata: Metadata = {
  title: "Kurumsal",
  description:
    "1986'dan beri Kocaeli'de 40 yıldır kurumsal taşımacılık hizmeti sunan Erkanlar Turizm'in tarihçesi, misyonu, vizyonu ve yönetim kadrosu.",
  alternates: {
    canonical: "https://www.erkanlarturizm.com/kurumsal",
  },
};

export default function CorporatePage() {
  return (
    <>
      <section className="page-hero">
        <img src="/images/congress.jpg" alt="Erkanlar Turizm Kurumsal" />
        <div className="page-hero-body">
          <div className="container">
            <span className="kicker kicker-dark">1986 – 2026 · 40 YILLIK TECRÜBE</span>
            <h1>Kurumsal</h1>
            <p>
              Kocaeli ve çevresinde dört on yıllık güven, disiplinli operasyon ve doğrudan
              muhatap yönetim anlayışıyla yanınızdayız.
            </p>
          </div>
        </div>
      </section>

      <CorporateProfile />

      <section className="sec sec-off">
        <div className="container">
          <div className="grid-2">
            <div className="corp-card" style={{ borderTop: "4px solid #d90429" }}>
              <span className="kicker">MİSYONUMUZ</span>
              <h3>Güvenli, Dakik ve Şeffaf Taşımacılık</h3>
              <p style={{ color: "#4b5563", margin: 0 }}>
                Fabrika, okul, şirket ve özel gruplara yasal mevzuata tam uyumlu, bakımlı
                araçlar ve deneyimli sürücü kadromuzla her gün aynı yüksek standartta ulaşım
                çözümü sunmak.
              </p>
            </div>
            <div className="corp-card" style={{ borderTop: "4px solid #111111" }}>
              <span className="kicker">VİZYONUMUZ</span>
              <h3>Kocaeli ve Marmara&apos;nın Referans Filosu</h3>
              <p style={{ color: "#4b5563", margin: 0 }}>
                40 yıllık köklü güvenimizi teknolojik araç takip altyapısı, verimli rota
                planlaması ve kurumsal hizmet kalitesiyle birleştirerek bölgenin en çok
                tercih edilen taşımacılık markası olmayı sürdürmek.
              </p>
            </div>
          </div>
        </div>
      </section>

      <DepartmentsSection />
      <SafetyChecklist />
      <SectorsSection />
    </>
  );
}
