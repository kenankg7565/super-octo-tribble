import type { Metadata } from "next";
import FleetClient from "@/components/FleetClient";
import { SafetyChecklist } from "@/components/TrustSections";

export const metadata: Metadata = {
  title: "Araç Filomuz",
  description:
    "Mercedes-Benz Vito VIP, Sprinter, Volkswagen Crafter, midibüs ve lüks otobüslerden oluşan modern, bakımlı ve Türkiye yollarına uygun Erkanlar Turizm filosu.",
  alternates: {
    canonical: "https://www.erkanlarturizm.com/arac-filomuz",
  },
};

export default function FleetPage() {
  return (
    <>
      <section className="page-hero">
        <img src="/images/coach.jpg" alt="Erkanlar Turizm Araç Filosu" />
        <div className="page-hero-body">
          <div className="container">
            <span className="kicker kicker-dark">MODERN & BAKIMLI FİLO</span>
            <h1>Araç Filomuz</h1>
            <p>
              VIP transferden fabrika vardiyalarına ve okul servislerine kadar her ihtiyaca
              uygun, periyodik bakımlı araçlarımızı inceleyin.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-white">
        <div className="container">
          <FleetClient />
        </div>
      </section>

      <SafetyChecklist />
    </>
  );
}
