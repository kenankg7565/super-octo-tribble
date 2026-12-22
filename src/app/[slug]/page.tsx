import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QuoteForm from "@/components/QuoteForm";
import { FLEET, SERVICES, waUrl } from "@/data/site";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const srv = SERVICES.find((s) => s.slug === params.slug);
  if (!srv) {
    return { title: "Hizmet Bulunamadı" };
  }
  return {
    title: srv.name,
    description: `${srv.introText.slice(0, 155)}`,
    alternates: {
      canonical: `https://www.erkanlarturizm.com/${srv.slug}`,
    },
    openGraph: {
      title: `${srv.name} | Erkanlar Turizm`,
      description: srv.short,
      images: [{ url: srv.img, alt: srv.name }],
    },
  };
}

export default function ServicePage({
  params,
}: {
  params: { slug: string };
}) {
  const srv = SERVICES.find((s) => s.slug === params.slug);
  if (!srv) notFound();

  const vehicles = FLEET.filter((v) => srv.vehicleIds.includes(v.id));

  return (
    <>
      <section className="page-hero">
        <img src={srv.img} alt={srv.name} />
        <div className="page-hero-body">
          <div className="container">
            <span className="kicker kicker-dark">{srv.kicker}</span>
            <h1>{srv.name}</h1>
            <p>{srv.short}</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 22 }}>
              <a href="#teklif-formu" className="btn btn-red">
                Hızlı Teklif Al
              </a>
              <a
                href={waUrl(`Merhaba, ${srv.name} hizmeti hakkında teklif almak istiyorum.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                WhatsApp İle Sor
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-white">
        <div className="container">
          <div className="sec-head">
            <span className="kicker">HİZMET KAPSAMI</span>
            <h2>{srv.introTitle}</h2>
            <p>{srv.introText}</p>
          </div>
          <div className="grid-4">
            {srv.cards.map(([title, desc]) => (
              <div key={title} className="corp-card">
                <h3 style={{ marginBottom: 8 }}>{title}</h3>
                <p style={{ margin: 0, color: "#4b5563", fontSize: "0.94rem" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-off">
        <div className="container">
          <div className="sec-head">
            <span className="kicker">OPERASYON SÜRECİMİZ</span>
            <h2>4 Adımda {srv.name}</h2>
          </div>
          <div className="grid-4">
            {srv.steps.map(([title, desc], idx) => (
              <div key={title} className="corp-card" style={{ borderTop: "3px solid #d90429" }}>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.78rem",
                    fontWeight: 800,
                    color: "#d90429",
                    letterSpacing: "0.08em",
                    marginBottom: 8,
                  }}
                >
                  ADIM 0{idx + 1}
                </span>
                <h3 style={{ marginBottom: 8 }}>{title}</h3>
                <p style={{ margin: 0, color: "#4b5563", fontSize: "0.93rem" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {vehicles.length > 0 && (
        <section className="sec sec-white">
          <div className="container">
            <div className="sec-head">
              <span className="kicker">ÖNERİLEN ARAÇLAR</span>
              <h2>Bu Hizmette Kullandığımız Araçlar</h2>
            </div>
            <div className="grid-3">
              {vehicles.map((v) => (
                <div key={v.id} className="fleet-card">
                  <img src={v.img} alt={v.model} loading="lazy" />
                  <div className="fleet-card-body">
                    <span className="fleet-cap">
                      {v.cat} · {v.cap}
                    </span>
                    <h3>{v.model}</h3>
                    <p>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24, textAlign: "center" }}>
              <Link href="/arac-filomuz" className="btn btn-outline-dark">
                Tüm Araç Filosunu Gör
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="sec sec-off">
        <div className="container" style={{ maxWidth: 880 }}>
          <div className="sec-head">
            <span className="kicker">MERAK EDİLENLER</span>
            <h2>{srv.name} — Sıkça Sorulanlar</h2>
          </div>
          <div>
            {srv.faqs.map(([q, a]) => (
              <div key={q} className="faq-item active">
                <div className="faq-q" style={{ cursor: "default" }}>
                  <span>{q}</span>
                </div>
                <div className="faq-a" style={{ display: "block" }}>
                  {a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-dark" id="teklif-formu">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="sec-head" style={{ textAlign: "center", marginLeft: "auto", marginRight: "auto" }}>
            <span className="kicker kicker-dark">TEKLİF ALIN</span>
            <h2 style={{ color: "#ffffff" }}>{srv.name} Teklif Formu</h2>
            <p style={{ color: "rgba(255,255,255,0.75)" }}>
              Talebiniz doğrudan operasyon ekibimize ulaşır. Ortalama aynı iş günü içinde dönüş yapıyoruz.
            </p>
          </div>
          <div
            style={{
              background: "#ffffff",
              color: "#111111",
              borderRadius: 16,
              padding: "28px 26px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
            }}
          >
            <QuoteForm
              defaultService={srv.name}
              submitLabel={`${srv.name.toUpperCase()} TEKLİFİ AL`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
