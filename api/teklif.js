const nodemailer = require('nodemailer');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Yalnızca POST isteği kabul edilir.' });
  }

  const data = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (data.website) return res.status(200).json({ ok: true });

  const clean = (v) => String(v || '').replace(/[\r\n]+/g, ' ').trim();
  const id = clean(data.id) || ('ET-' + Math.floor(1000 + Math.random() * 9000));
  const name = clean(data.name);
  const company = clean(data.company) || '-';
  const phone = clean(data.phone);
  const email = clean(data.email);
  const service = clean(data.service) || 'Personel Servisi';
  const pax = clean(data.pax) || '-';
  const route = clean(data.route) || '-';
  const note = String(data.note || '-').trim();

  if (!name || !phone || !email.includes('@')) {
    return res.status(400).json({ ok: false, error: 'Lütfen ad soyad, telefon ve geçerli e-posta girin.' });
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.MAIL_TO || 'info@erkanlarturizm.com';

  if (!host || !user || !pass) {
    return res.status(503).json({ ok: false, error: 'SMTP ortam değişkenleri tanımlanmadı.' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host, port, secure: port === 465, auth: { user, pass }
    });
    await transporter.sendMail({
      from: `"Erkanlar Turizm Web" <${user}>`,
      to,
      replyTo: email,
      subject: `Yeni Teklif Talebi (${id}) - ${service}`,
      text: `Takip Kodu: ${id}\nAd Soyad: ${name}\nFirma: ${company}\nTelefon: ${phone}\nE-posta: ${email}\nHizmet: ${service}\nYolcu: ${pax}\nGüzergâh: ${route}\nAçıklama: ${note}`
    });
    return res.status(200).json({ ok: true, id });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'E-posta gönderimi başarısız oldu.' });
  }
};
