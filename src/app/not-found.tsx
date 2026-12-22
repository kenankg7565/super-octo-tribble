import Link from "next/link";

export default function NotFound() {
  return (
    <section
      className="sec sec-dark"
      style={{
        minHeight: "65vh",
        display: "flex",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <div className="container" style={{ maxWidth: 620 }}>
        <span className="kicker kicker-dark">404 · SAYFA BULUNAMADI</span>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginBottom: 14 }}>
          Aradığınız Sayfa Bulunamadı
        </h1>
        <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: 28 }}>
          Ulaşmaya çalıştığınız sayfa taşınmış veya kaldırılmış olabilir. Ana sayfaya
          dönebilir ya da hizmetlerimizi inceleyebilirsiniz.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-red">
            Ana Sayfaya Dön
          </Link>
          <Link href="/iletisim" className="btn btn-ghost">
            İletişime Geç
          </Link>
        </div>
      </div>
    </section>
  );
}
