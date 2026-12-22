# Erkanlar Turizm — Next.js + React Kurumsal Web Sitesi

1986’dan beri Kocaeli’de hizmet veren **Erkanlar Turizm** için **Next.js (App Router) + React + TypeScript** ile geliştirilmiş hızlı, SEO uyumlu kurumsal web sitesi.

## Özellikler

- **Next.js App Router & Gerçek SEO Rotaları** (`/`, `/personel-servisi`, `/ogrenci-servisi`, `/vip-transfer`, `/havalimani-transferi`, `/turizm-tasimaciligi`, `/kurumsal-filo-kiralama`, `/organizasyon-tasimaciligi`, `/sehirler-arasi-tasimacilik`, `/arac-filomuz`, `/kurumsal`, `/sss`, `/iletisim`)
- **Otomatik SEO**: `src/app/sitemap.ts`, `src/app/robots.ts`, sayfa bazlı `Metadata`, OpenGraph (`public/og-image.jpg`), Twitter/X Card (`@erkanlartur`) ve `JSON-LD TransportationService` şeması
- **Canlı Teklif Formu (Web3Forms)**: Tüm formlar KVKK onaylıdır ve doğrudan Web3Forms anahtarıyla (`174e2047-eba0-406f-8cea-b451bcbc2a17`) iletilir
- **Gerçek Marka Kimliği**: Orijinal Erkanlar Turizm logosu, Siyah (`#111111`) + Canlı Kırmızı (`#D90429`) + Saf Beyaz (`#FFFFFF`) tema
- **`TR | EN` Dil Desteği** (`localStorage` kalıcılığı ile)
- **Mobil Öncelikli**: Çekmece menü, sabit alt `ARA | WHATSAPP | TEKLİF AL` barı ve çok açılı araç galeri penceresi

## Vercel’de Yayınlama

1. Bu klasörün içeriğini GitHub deponuza yükleyin (**ZIP olarak değil, klasör içeriği olarak**).
2. Vercel’de **Add New Project** → GitHub deponuzu seçin (Vercel `Next.js` çatısını otomatik algılar).
3. **Deploy** butonuna basın — ek ayar gerekmez!

## Yerel Çalıştırma

```bash
npm install
npm run dev
```
