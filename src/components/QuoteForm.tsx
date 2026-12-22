"use client";

import React, { useState } from "react";
import { CONTACT, SERVICES, WEB3FORMS_KEY, waUrl } from "@/data/site";

interface QuoteFormProps {
  defaultService?: string;
  noteLabel?: string;
  submitLabel?: string;
  onOpenKvkk?: () => void;
  onClose?: () => void;
}

export default function QuoteForm({
  defaultService = "Personel Servisi",
  noteLabel = "Vardiya / Tarih / Özel Not",
  submitLabel = "TEKLİF TALEBİNİ GÖNDER",
  onOpenKvkk,
  onClose,
}: QuoteFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [trackId, setTrackId] = useState("");
  const [summary, setSummary] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const id = "ET-" + Math.floor(1000 + Math.random() * 9000);
    const q = {
      id,
      name: String(fd.get("name") || ""),
      company: String(fd.get("company") || "-"),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      service: String(fd.get("service") || defaultService),
      pax: String(fd.get("pax") || "-"),
      route: String(fd.get("route") || "-"),
      note: String(fd.get("note") || "-"),
    };
    const msg = `Merhaba Erkanlar Turizm,\nTakip Kodu: ${q.id}\nAd Soyad: ${q.name}\nFirma: ${q.company}\nTelefon: ${q.phone}\nE-posta: ${q.email}\nHizmet: ${q.service}\nYolcu: ${q.pax}\nGüzergâh: ${q.route}\nAçıklama: ${q.note}`;
    setTrackId(id);
    setSummary(msg);
    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Yeni Teklif Talebi (${q.id}) - ${q.service}`,
          from_name: "Erkanlar Turizm Web",
          replyto: q.email,
          "Takip Kodu": q.id,
          "Ad Soyad": q.name,
          Firma: q.company,
          Telefon: q.phone,
          "E-posta": q.email,
          Hizmet: q.service,
          "Yolcu Sayısı": q.pax,
          "Güzergâh": q.route,
          "Açıklama": q.note,
        }),
      });
      const json = await res.json();
      setStatus(json && json.success ? "ok" : "err");
    } catch {
      setStatus("err");
    }
  }

  if (status === "ok" || status === "err") {
    const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      `Teklif Talebi ${trackId}`
    )}&body=${encodeURIComponent(summary)}`;
    return (
      <div style={{ display: "grid", gap: 14 }}>
        <div className="kicker kicker-dark" style={{ margin: 0 }}>
          {status === "ok" ? "Teklif Talebiniz Alındı" : "Hızlı Gönderim"}
        </div>
        <div
          style={{
            background: "var(--off)",
            border: "1px solid var(--line)",
            padding: 14,
            fontSize: 14,
          }}
        >
          Takip Kodu: <strong>{trackId}</strong>
        </div>
        <p
          style={{
            fontSize: 14,
            fontWeight: status === "ok" ? 700 : 400,
            color: status === "ok" ? "#008a49" : "var(--muted)",
          }}
        >
          {status === "ok"
            ? "✓ Talebiniz başarıyla e-posta adresimize iletildi. En kısa sürede dönüş yapılacaktır."
            : "Otomatik e-posta gönderimi şu an tamamlanamadı. Aşağıdaki WhatsApp veya e-posta butonunu kullanabilirsiniz."}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <a className="btn btn-wa btn-sm" href={waUrl(summary)} target="_blank" rel="noopener noreferrer">
            WhatsApp ile Gönder
          </a>
          <a className="btn btn-dark btn-sm" href={mailto}>
            E-posta Uygulaması
          </a>
          {onClose && (
            <button type="button" className="btn btn-outline-dark btn-sm" onClick={onClose}>
              Kapat
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="field">
        <label>Ad Soyad *</label>
        <input name="name" placeholder="Adınız Soyadınız" required />
      </div>
      <div className="field">
        <label>Firma / Kurum Adı</label>
        <input name="company" placeholder="Kurum / Okul / Firma" />
      </div>
      <div className="field">
        <label>Telefon *</label>
        <input name="phone" type="tel" placeholder="05XX XXX XX XX" required />
      </div>
      <div className="field">
        <label>E-posta *</label>
        <input name="email" type="email" placeholder="ornek@firma.com" required />
      </div>
      <div className="field">
        <label>Hizmet Türü *</label>
        <select name="service" defaultValue={defaultService}>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label>Yolcu Sayısı</label>
        <input name="pax" type="number" min={1} placeholder="Örn: 16" />
      </div>
      <div className="field full">
        <label>Güzergâh / Bölge *</label>
        <input name="route" placeholder="Başlangıç – Bitiş noktaları" required />
      </div>
      <div className="field full">
        <label>{noteLabel}</label>
        <textarea name="note" rows={3} placeholder="Vardiya saatleri, tarih veya özel talepler..." />
      </div>
      <div
        className="full"
        style={{ display: "flex", alignItems: "flex-start", gap: 9, fontSize: 12.5, color: "#383e47" }}
      >
        <input
          type="checkbox"
          name="kvkk"
          required
          style={{ width: 16, height: 16, marginTop: 2, accentColor: "#d90429", flexShrink: 0 }}
        />
        <span>
          <button
            type="button"
            onClick={onOpenKvkk}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              color: "#d90429",
              fontWeight: 700,
              textDecoration: "underline",
              fontSize: 12.5,
            }}
          >
            KVKK Aydınlatma Metni
          </button>
          ’ni okudum; bilgilerimin teklif ve iletişim amacıyla işlenmesini onaylıyorum.
        </span>
      </div>
      <div className="full">
        <button className="btn btn-red" type="submit" disabled={status === "sending"} style={{ width: "100%" }}>
          {status === "sending" ? "GÖNDERİLİYOR..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
