import type { Metadata } from "next";
import FaqClient from "@/components/FaqClient";

export const metadata: Metadata = {
  title: "Sıkça Sorulan Sorular",
  description:
    "Personel servisi, öğrenci servisi, VIP transfer, sözleşme ve fiyatlandırma süreçleri hakkında sıkça sorulan sorular ve yanıtları.",
  alternates: {
    canonical: "https://www.erkanlarturizm.com/sss",
  },
};

export default function FaqPage() {
  return (
    <>
      <section className="page-hero">
        <img src="/images/sprinter-front.jpg" alt="Erkanlar Turizm Sıkça Sorulan Sorular" />
        <div className="page-hero-body">
          <div className="container">
            <span className="kicker kicker-dark">MERAK EDİLENLER</span>
            <h1>Sıkça Sorulan Sorular</h1>
            <p>
              Hizmetlerimiz, belgelerimiz, araç güvenliği ve teklif süreçlerimizle ilgili en
              sık gelen soruları sizin için yanıtladık.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-white">
        <div className="container" style={{ maxWidth: 920 }}>
          <FaqClient />
        </div>
      </section>
    </>
  );
}
