export const WEB3FORMS_KEY = "174e2047-eba0-406f-8cea-b451bcbc2a17";

export const CONTACT = {
  company: "Erkanlar Turizm",
  taglineTr: "Kurumsal Taşımacılık",
  taglineEn: "Corporate Mobility",
  phoneDisplay: "0532 208 84 67",
  phoneHref: "+905322088467",
  waNumber: "905322088467",
  email: "info@erkanlarturizm.com",
  address: "Orhangazi, 228. Sk. No:3, 41000 Dilovası/Kocaeli",
  hours: "Pzt-Cum: 08:00 - 18:00 · Cmt: 09:00 - 14:00",
  extraPhones: ["0535 529 23 16", "0533 454 70 49", "0535 795 05 83"],
  googleRating: "4.8",
  googleReviews: 12,
  youtube: "https://youtube.com/@turanerkan4384?si=NgZ70JoYV3n1xnmp",
  facebook: "https://www.facebook.com/share/1D2NutZoQr/",
  x: "https://x.com/erkanlartur",
};

export function waUrl(message: string): string {
  return `https://wa.me/${CONTACT.waNumber}?text=${encodeURIComponent(message)}`;
}

export interface Slide {
  kickerTr: string;
  kickerEn: string;
  titleTr: string;
  titleEn: string;
  descTr: string;
  descEn: string;
  ctaTr: string;
  ctaEn: string;
  route: string;
  quoteService: string;
  img: string;
}

export const HERO_SLIDES: Slide[] = [
  {
    kickerTr: "Personel Taşımacılığı · 1986’dan Beri",
    kickerEn: "Staff Transportation · Since 1986",
    titleTr: "KURUMSAL ULAŞIMDA GÜVENİN ADRESİ.",
    titleEn: "TRUSTED CORPORATE MOBILITY.",
    descTr: "Fabrikalar, organize sanayi bölgeleri ve kurumsal şirketler için vardiya uyumlu, dakik ve sözleşmeli personel servisi.",
    descEn: "Shift-compatible, punctual, and contracted staff shuttle services for factories, OIZs, and corporate offices.",
    ctaTr: "Personel Servisi Planlayın",
    ctaEn: "Plan Staff Shuttle",
    route: "/personel-servisi",
    quoteService: "Personel Servisi",
    img: "/images/sprinter-front.jpg",
  },
  {
    kickerTr: "Öğrenci Taşımacılığı",
    kickerEn: "Student Transportation",
    titleTr: "GÜVENLİ YARINLAR, EMNİYETLİ YOLCULUK.",
    titleEn: "SAFE TOMORROWS, SAFE JOURNEYS.",
    descTr: "Yönetmeliğe tam uyumlu okul servisleri, rehber personel desteği ve şeffaf veli-okul iletişimi.",
    descEn: "Regulation-compliant school transport with escort personnel and transparent parent communication.",
    ctaTr: "Öğrenci Servisi Detayları",
    ctaEn: "School Transport Details",
    route: "/ogrenci-servisi",
    quoteService: "Öğrenci Servisi",
    img: "/images/student.jpg",
  },
  {
    kickerTr: "VIP Transfer",
    kickerEn: "VIP Transfer",
    titleTr: "AYRICALIKLI YOLCULUK, ÜSTÜN KONFOR.",
    titleEn: "PRIVILEGED TRAVEL, SUPERIOR COMFORT.",
    descTr: "Özel tasarım Mercedes-Benz Vito VIP araçlarla havalimanı, otel, protokol ve yönetici transferi.",
    descEn: "Executive, protocol, and airport transfers with custom-designed Mercedes-Benz Vito VIP vehicles.",
    ctaTr: "VIP Transfer Teklifi",
    ctaEn: "VIP Transfer Quote",
    route: "/vip-transfer",
    quoteService: "VIP Transfer",
    img: "/images/vip-ext.jpg",
  },
  {
    kickerTr: "Turizm Taşımacılığı",
    kickerEn: "Tourism Transportation",
    titleTr: "HER KİLOMETREDE PROFESYONEL HİZMET.",
    titleEn: "PROFESSIONAL SERVICE ON EVERY MILE.",
    descTr: "Acenteler, oteller, kongreler ve kültür turları için geniş bagaj hacimli modern otobüs ve midibüs filosu.",
    descEn: "High-luggage-capacity modern coaches and midibuses for agencies, hotels, congresses, and cultural tours.",
    ctaTr: "Turizm Hizmetleri",
    ctaEn: "Tourism Services",
    route: "/turizm-tasimaciligi",
    quoteService: "Turizm Taşımacılığı",
    img: "/images/coach.jpg",
  },
  {
    kickerTr: "Kurumsal Filo Yönetimi",
    kickerEn: "Corporate Fleet Management",
    titleTr: "GÜÇLÜ FİLO, PLANLI OPERASYON.",
    titleEn: "STRONG FLEET, PLANNED OPERATION.",
    descTr: "6+1’den 50+1’e kadar düzenli bakımlı araçlar ve yedek araç taahhüdüyle kesintisiz ulaşım.",
    descEn: "Uninterrupted mobility from 6+1 to 50+1 vehicles backed by scheduled maintenance and backup assurance.",
    ctaTr: "Araç Filomuzu İnceleyin",
    ctaEn: "Explore Our Fleet",
    route: "/arac-filomuz",
    quoteService: "Kurumsal Filo Kiralama",
    img: "/images/congress.jpg",
  },
];

export interface ServiceItem {
  slug: string;
  code: string;
  name: string;
  nameEn: string;
  kicker: string;
  short: string;
  introTitle: string;
  introText: string;
  img: string;
  cards: [string, string][];
  steps: [string, string][];
  vehicleIds: string[];
  faqs: [string, string][];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "personel-servisi",
    code: "01",
    name: "Personel Servisi",
    nameEn: "Staff Shuttle",
    kicker: "Özel Hizmet Sayfası",
    short: "Fabrika, OSB ve şirketler için vardiya uyumlu sözleşmeli hatlar.",
    introTitle: "Zamanında Başlayan İş Günü İçin Planlı Servis Operasyonu",
    introText: "Üretim tesisleri, lojistik merkezleri ve kurumsal ofisler için vardiya düzenine özel araç segmentleri (16+1, 27+1, 46+1) ile hem zaman hem maliyet verimliliği sağlıyoruz.",
    img: "/images/crafter.jpg",
    cards: [
      ["Fabrika Personel Taşımacılığı", "Sabah, öğle, gece ve ek mesai vardiyalarına tam uyumlu düzenli OSB hatları."],
      ["Şirket Personel Servisi", "Plaza ve ofis çalışanları için konforlu, temiz ve kurumsal imaja uygun araçlar."],
      ["Vardiyalı Servis Organizasyonu", "24 saat çalışan işletmelerde çoklu vardiya ve hafta sonu ek sefer desteği."],
      ["Optimize Güzergâh Planlama", "Adres yoğunluğu analiziyle yolculuk süresini kısaltan optimum durak düzeni."],
      ["Kurumsal Sözleşme & Raporlama", "Şeffaf teknik şartname, düzenli faturalandırma ve tek muhatap operasyon sorumlusu."],
      ["Güvenlik & Periyodik Bakım", "GPS takip sistemli, emniyet kemerli ve koltuk ferdi kaza sigortalı filo."],
    ],
    steps: [
      ["Keşif & İhtiyaç Analizi", "Firma konumu, vardiya saatleri ve personel adres dağılımı incelenir."],
      ["Güzergâh & Araç Planı", "En uygun durak noktaları ve araç kapasiteleri belirlenir."],
      ["Sözleşme & Evrak Teslimi", "Teklif onaylanır; tüm araç ve sürücü belgeleri paylaşılır."],
      ["Canlı Takip & 7/24 Destek", "Saha koordinasyonu ve yedek araç güvencesiyle kesintisiz hizmet."],
    ],
    vehicleIds: ["v2", "v3", "v6"],
    faqs: [
      ["Hangi bölgelerde personel servisi sağlıyorsunuz?", "Dilovası, Gebze, Darıca, Çayırova, Körfez, İzmit ve İstanbul Anadolu Yakası başta olmak üzere Marmara Bölgesi genelinde hizmet veriyoruz."],
      ["Araç arızasında ne oluyor?", "Operasyon merkezimiz aynı bölgeden eş değer yedek araç ve belgeli sürücü yönlendirerek kesinti yaşanmamasını sağlar."],
    ],
  },
  {
    slug: "ogrenci-servisi",
    code: "02",
    name: "Öğrenci Servisi",
    nameEn: "School Transport",
    kicker: "Güvenli Okul Ulaşımı",
    short: "Yönetmeliğe tam uyumlu, rehber personel destekli güvenli okul taşımacılığı.",
    introTitle: "Veliler İçin İç Huzuru, Öğrenciler İçin Konforlu Yolculuk",
    introText: "Anaokulu, ilkokul, ortaokul ve lise kampüslerine yönelik servis hatlarımızı güncel yönetmeliklere uygun araçlar, eğitimli sürücüler ve şeffaf veli-okul iletişimiyle işletiyoruz.",
    img: "/images/student.jpg",
    cards: [
      ["Yönetmeliğe Tam Uyum", "Emniyet kemeri, kapı sensörü, iç kamera ve dur levhası donanımlarıyla eksiksiz güvenlik."],
      ["Rehber Personel Desteği", "Biniş-iniş takibinde, kemer kontrolünde ve güvenli teslimde aktif eşlik."],
      ["Zamanında & Planlı Rotalar", "Ders başlangıç ve bitiş saatlerine uyumlu kısa ve güvenli güzergâhlar."],
      ["Okul & Veli İletişimi", "Saat değişikliği ve gecikme durumlarında doğrudan bilgilendirme."],
      ["Hijyenik & Modern Araçlar", "Düzenli bakımdan geçen, temiz ve iklimlendirmeli servis araçları."],
      ["Belgeli Sürücü Kadrosu", "SRC, psikoteknik, adli sicil ve sağlık kontrolleri tamamlanmış sürücüler."],
    ],
    steps: [
      ["Okul & Veli Talebi", "Kampüs konumu, öğrenci sayısı ve mahalle dağılımı alınır."],
      ["Güvenli Güzergâh Planı", "En güvenli biniş-iniş noktaları ve sabah/akşam saatleri belirlenir."],
      ["Kayıt & Bilgilendirme", "Araç, sürücü ve rehber personel bilgileri şeffafça paylaşılır."],
      ["Günlük Takip & Teslim", "Her seferde yoklama ve kemer kontrolü yapılarak teslim tamamlanır."],
    ],
    vehicleIds: ["v4", "v2", "v3"],
    faqs: [
      ["Araçlarda rehber personel bulunuyor mu?", "Evet. Yönetmelik kapsamında okul öncesi ve ilköğretim servislerinde rehber personel görevlendirilir."],
      ["Etüt günlerinde saat değişikliği yapılıyor mu?", "Okulun güncel ders ve etkinlik takvimine göre çıkış saatleri önceden planlanıp bildirilir."],
    ],
  },
  {
    slug: "vip-transfer",
    code: "03",
    name: "VIP Transfer",
    nameEn: "VIP Transfer",
    kicker: "Executive Mobility",
    short: "Mercedes-Benz Vito VIP ile yönetici, protokol ve özel şoförlü transfer.",
    introTitle: "Ayrıcalıklı Yolculuk, Üstün Konfor",
    introText: "Özel tasarım deri koltuklar, karşılıklı toplantı düzeni, sessiz kabin ve iklimlendirme sistemiyle şehir içi ve şehirler arası yolculuğunuzu verimli bir çalışma ve dinlenme alanına dönüştürüyoruz.",
    img: "/images/vip-ext.jpg",
    cards: [
      ["Üst Düzey Yönetici Transferi", "Yönetim kurulu ve yabancı iş ortaklarınız için prestijli ve dakik ulaşım."],
      ["Havalimanı & Otel Karşılama", "IST ve SAW başta olmak üzere isim tabelalı karşılama ve kapıya teslim."],
      ["Protokol & Özel Şoförlü Tahsis", "Saatlik, günlük veya haftalık kurumsal VIP araç tahsisi."],
    ],
    steps: [
      ["Tarih & Rota Bilgisi", "Alınış, varış, uçuş/saat ve yolcu sayısı paylaşılır."],
      ["Araç & Şoför Atama", "İhtiyaca uygun Vito VIP veya VIP Sprinter tahsis edilir."],
      ["Zamanında Karşılama", "Sürücümüz belirtilen saatten önce konumda hazır olur."],
      ["Konforlu Varış", "Sessiz, güvenli ve dakik şekilde adresinize ulaştırılırsınız."],
    ],
    vehicleIds: ["v1", "v2", "v7"],
    faqs: [
      ["VIP araçlarda hangi donanımlar var?", "Deri koltuklar, karşılıklı toplantı düzeni, klima, Wi-Fi, USB şarj ve karartılmış camlar yer alır."],
      ["Saatlik veya günlük tahsis mümkün mü?", "Evet. Toplantı, fuar ve protokol programları için esnek şoförlü tahsis sunuyoruz."],
    ],
  },
  {
    slug: "havalimani-transferi",
    code: "04",
    name: "Havalimanı Transferi",
    nameEn: "Airport Transfer",
    kicker: "7/24 Uçuş Takipli",
    short: "İstanbul Havalimanı ve Sabiha Gökçen için 7/24 uçuş takipli transfer.",
    introTitle: "İstanbul Havalimanı & Sabiha Gökçen Kesintisiz Transfer",
    introText: "Bireysel, yönetici veya kalabalık misafir grupları için ev, otel ve iş adresinizden havalimanına uçuş saatine tam senkronize ve dakik transfer sunuyoruz.",
    img: "/images/vip-rear.jpg",
    cards: [
      ["Canlı Uçuş Takibi", "Rötar veya erken iniş durumunda karşılama saatiniz otomatik güncellenir."],
      ["İsim Tabelalı Karşılama", "Misafirleriniz terminal çıkışında güler yüzlü sürücümüzce karşılanır."],
      ["Sabit & Şeffaf Fiyat", "Rezervasyon anında belirlenen net ücret; sürpriz maliyet yok."],
    ],
    steps: [
      ["Uçuş & Adres Paylaşımı", "Uçuş kodu, saat, yolcu sayısı ve bagaj bilgisi alınır."],
      ["Araç Rezervasyonu", "Grubunuza en uygun Vito VIP, Sprinter veya otobüs atanır."],
      ["Terminal Karşılama", "Uçuş takip ekranına göre tam zamanında alanda hazır olunur."],
      ["Doğrudan Ulaşım", "Otel, ofis veya ev adresinize güvenli teslim sağlanır."],
    ],
    vehicleIds: ["v1", "v2", "v6"],
    faqs: [
      ["Gece geç saatlerde transfer mümkün mü?", "Evet, havalimanı transfer hizmetimiz 7 gün 24 saat aktiftir."],
    ],
  },
  {
    slug: "turizm-tasimaciligi",
    code: "05",
    name: "Turizm Taşımacılığı",
    nameEn: "Tourism Coach",
    kicker: "Grup & Etkinlik",
    short: "Acenteler, oteller ve kültür turları için modern midibüs ve otobüsler.",
    introTitle: "Her Mesafede Konforlu ve Planlı Grup Yolculuğu",
    introText: "Seyahat acenteleri, oteller, kurumsal firmalar ve dernekler için yurtiçi turizm taşımacılığı ve grup transferleri düzenliyoruz.",
    img: "/images/coach.jpg",
    cards: [
      ["Turizm Grupları & Kültür Turları", "Geniş diz mesafeli 27+1 midibüs ve 46+1/50+1 turizm otobüsleri."],
      ["Otel & Havalimanı Grup Transferi", "Uçuş saatine senkronize, karşılama destekli toplu transfer."],
      ["Kongre ve Kurumsal Geziler", "Bayi toplantıları, motivasyon gezileri ve çok noktalı organizasyonlar."],
    ],
    steps: [
      ["Program & Grup Planlama", "Kişi sayısı, hareket noktası ve tur takvimi değerlendirilir."],
      ["Araç Segmenti Seçimi", "16+1, 27+1 veya 46+1/50+1 araçlardan en uygunu atanır."],
      ["Teklif & Rezervasyon", "Güzergâh ve süreye göre net toplam maliyet sunulur."],
      ["Saha Koordinasyonu", "Kalkış, mola ve dönüş organizasyonu eksiksiz yürütülür."],
    ],
    vehicleIds: ["v6", "v5", "v7"],
    faqs: [
      ["Araçların bagaj kapasitesi yeterli mi?", "Tüm midibüs ve turizm otobüslerimiz geniş alt bagaj hacmine sahiptir."],
    ],
  },
  {
    slug: "kurumsal-filo-kiralama",
    code: "06",
    name: "Kurumsal Filo Kiralama",
    nameEn: "Corporate Fleet Leasing",
    kicker: "Uzun Dönem Mobilite",
    short: "Bakım, sigorta ve sürücü dahil aylık/yıllık araç tahsisi.",
    introTitle: "Bakım, Sigorta ve Sürücü Dahil Kurumsal Araç Tahsisi",
    introText: "İşletmenizi araç satın alma, bakım, sigorta ve personel yönetimi yükünden kurtarın; aylık ve yıllık sözleşmelerle tek elden çözüm üretiyoruz.",
    img: "/images/sprinter-front.jpg",
    cards: [
      ["Tek Fatura, Net Bütçe", "Aylık sabit sözleşme bedeliyle öngörülebilir ulaşım maliyeti."],
      ["Bakım & Muayene Dahil", "Periyodik bakım, lastik, sigorta ve muayene süreçleri tarafımızca yönetilir."],
      ["Yedek Araç Güvencesi", "Arıza veya bakım durumunda benzer segmentte yedek araç tahsis edilir."],
    ],
    steps: [
      ["Filo İhtiyaç Analizi", "Araç tipi, sayısı ve kullanım süresi belirlenir."],
      ["Özel Teklif Hazırlama", "Bakım, sigorta ve sürücü dahil şeffaf teklif sunulur."],
      ["Sözleşme & Tahsis", "Araçlarınız belirlenen tarihte göreve başlar."],
      ["Sürekli Yönetim", "Bakım, yedek araç ve performans takibi kesintisiz sürer."],
    ],
    vehicleIds: ["v2", "v3", "v1"],
    faqs: [
      ["Minimum kiralama süresi nedir?", "Proje bazlı kısa dönem veya aylık/yıllık uzun dönem sözleşmeler düzenleyebiliyoruz."],
    ],
  },
  {
    slug: "organizasyon-tasimaciligi",
    code: "07",
    name: "Organizasyon Taşımacılığı",
    nameEn: "Event Transport",
    kicker: "Etkinlik & Kongre",
    short: "Kongre, fuar ve zirveler için eş zamanlı ring ve sevkiyat.",
    introTitle: "Kongre, Fuar ve Özel Davetler İçin Kusursuz Ring & Sevkiyat",
    introText: "Çok noktalı karşılama, ring sefer planlaması ve saha koordinatörü desteğiyle tüm etkinlik trafiğini tek merkezden yönetiyoruz.",
    img: "/images/congress.jpg",
    cards: [
      ["Eş Zamanlı Çoklu Araç", "VIP Vito, Sprinter, midibüs ve otobüslerin aynı anda alana sevkiyatı."],
      ["Saha Koordinatörü Desteği", "Araç giriş-çıkışını ve yolcu yönlendirmesini yöneten operasyon ekibi."],
      ["Ring Sefer Planlaması", "Otel–kongre merkezi–fuar alanı arasında kesintisiz shuttle hatları."],
    ],
    steps: [
      ["Etkinlik Brifingi", "Tarih, katılımcı sayısı ve zaman çizelgesi incelenir."],
      ["Ring & Araç Matrisi", "Dakika bazlı araç ve sefer planı çıkarılır."],
      ["Saha Operasyonu", "Koordinatörlerimiz akışı anlık yönetir."],
      ["Sorunsuz Kapanış", "Dönüş transferleri tamamlanıp raporlanır."],
    ],
    vehicleIds: ["v7", "v6", "v1"],
    faqs: [
      ["Saha sorumlusu sağlıyor musunuz?", "Evet, büyük ölçekli kongre ve fuarlarda saha koordinatörü görevlendiriyoruz."],
    ],
  },
  {
    slug: "sehirler-arasi-tasimacilik",
    code: "08",
    name: "Şehirler Arası Taşımacılık",
    nameEn: "Intercity Transport",
    kicker: "Türkiye Geneli",
    short: "Türkiye geneli sigortalı ve konforlu grup yolculuğu.",
    introTitle: "Güvenli, Sigortalı ve Konforlu Şehirler Arası Grup Ulaşımı",
    introText: "Bayi toplantıları, spor kulübü deplasmanları, üniversite gezileri ve özel grup etkinlikleri için Türkiye’nin 81 iline belgeli yolcu taşımacılığı sunuyoruz.",
    img: "/images/coach-rear.jpg",
    cards: [
      ["81 İle Güvenli Sefer", "Marmara çıkışlı olarak Türkiye genelindeki tüm şehirlere ulaşım."],
      ["Uzun Yol Konforu", "Yatar koltuk, geniş diz mesafesi, klima ve ekran donanımlı otobüsler."],
      ["Tam Kapsamlı Sigorta", "Her yolcu için ferdi kaza sigortası ve zorunlu taşımacılık belgeleri."],
    ],
    steps: [
      ["Rota & Tarih Belirleme", "Kalkış/varış illeri, duraklar ve dönüş tarihi paylaşılır."],
      ["Araç & Sürücü Planı", "Mesafe ve kişi sayısına uygun araç ve çift sürücü planlanır."],
      ["Net Fiyat & Onay", "Şeffaf toplam maliyet teklifi sunulur."],
      ["Güvenli Seyahat", "Planlanan saatte kalkış ve konforlu varış sağlanır."],
    ],
    vehicleIds: ["v6", "v5", "v2"],
    faqs: [
      ["Çok günlü konaklamalı turlar yapıyor musunuz?", "Evet, aracımız ve sürücümüz programınız boyunca grubunuza tahsis edilir."],
    ],
  },
];

export interface Vehicle {
  id: string;
  model: string;
  cat: "VIP" | "Minibüs" | "Midibüs" | "Otobüs";
  cap: string;
  img: string;
  desc: string;
  usage: string;
  features: string[];
  gallery: { label: string; src: string }[];
}

export const FLEET: Vehicle[] = [
  {
    id: "v1",
    model: "Mercedes-Benz Vito VIP",
    cat: "VIP",
    cap: "6+1 / 8+1 Kişi",
    img: "/images/vip-ext.jpg",
    desc: "Özel tasarım deri koltuklar, karşılıklı toplantı düzeni ve sessiz kabin izolasyonuyla üst düzey transfer aracı.",
    usage: "Yönetici, Havalimanı, Protokol & Otel Transferi",
    features: ["Deri Koltuk", "Wi-Fi & USB", "Karartılmış Cam", "Klima"],
    gallery: [
      { label: "Ön / Yan", src: "/images/vip-ext.jpg" },
      { label: "Arka / Yan", src: "/images/vip-rear.jpg" },
      { label: "İç Mekân", src: "/images/vip-int.jpg" },
    ],
  },
  {
    id: "v2",
    model: "Mercedes-Benz Sprinter",
    cat: "Minibüs",
    cap: "16+1 / 19+1 Kişi",
    img: "/images/sprinter-front.jpg",
    desc: "Kurumsal personel servisi, havalimanı grup transferi ve turizm organizasyonlarında yüksek verimli segment.",
    usage: "Personel Servisi, Grup Transferi & Turizm",
    features: ["Emniyet Kemeri", "GPS Takip", "Klima", "Geniş Bagaj"],
    gallery: [
      { label: "Ön / Yan", src: "/images/sprinter-front.jpg" },
      { label: "Arka / Yan", src: "/images/sprinter-rear.jpg" },
      { label: "İç Mekân", src: "/images/sprinter-int.jpg" },
    ],
  },
  {
    id: "v3",
    model: "Volkswagen Crafter",
    cat: "Minibüs",
    cap: "16+1 / 19+1 Kişi",
    img: "/images/crafter.jpg",
    desc: "Vardiyalı fabrika ve ofis hatları için ekonomik, geniş iç hacimli ve düşük yakıt tüketimli servis aracı.",
    usage: "OSB Personel Servisi & Şirket Hatları",
    features: ["Emniyet Kemeri", "Yüksek Tavan", "GPS Takip", "Klima"],
    gallery: [{ label: "Dış Görünüm", src: "/images/crafter.jpg" }],
  },
  {
    id: "v4",
    model: "Öğrenci Servis Aracı (Yönetmelik Uyumlu)",
    cat: "Minibüs",
    cap: "16+1 / 19+1 Kişi",
    img: "/images/student.jpg",
    desc: "Okul Servis Araçları Yönetmeliği’ne tam uyumlu, sensörlü kapı ve iç kamera donanımlı güvenli okul servisi.",
    usage: "Anaokulu, İlkokul, Ortaokul & Lise Servisi",
    features: ["Kapı Sensörü", "İç Kamera", "Rehber Personel", "Emniyet Kemeri"],
    gallery: [{ label: "Okul Servisi", src: "/images/student.jpg" }],
  },
  {
    id: "v5",
    model: "Kurumsal 27+1 Midibüs",
    cat: "Midibüs",
    cap: "27+1 Kişi",
    img: "/images/midibus.jpg",
    desc: "Orta ölçekli fabrika vardiyaları ve kültür turları için yüksek manevra kabiliyetli modern midibüs.",
    usage: "Personel Servisi, Kültür Turu & Organizasyon",
    features: ["Geniş Bagaj", "Klima", "GPS Takip", "Yatar Koltuk"],
    gallery: [{ label: "Dış Görünüm", src: "/images/midibus.jpg" }],
  },
  {
    id: "v6",
    model: "Mercedes-Benz Tourismo / Turizm Otobüsü",
    cat: "Otobüs",
    cap: "46+1 / 50+1 Kişi",
    img: "/images/coach.jpg",
    desc: "Uzun mesafe turizm gezileri, büyük fabrika vardiyaları ve kongre taşımacılığı için tam donanımlı yolcu otobüsü.",
    usage: "Şehirler Arası, Turizm & Büyük Vardiyalar",
    features: ["Yatar Koltuk", "Geniş Bagaj", "Ekran & Klima", "Tam Sigorta"],
    gallery: [
      { label: "Ön / Yan", src: "/images/coach.jpg" },
      { label: "Arka / Yan", src: "/images/coach-rear.jpg" },
      { label: "İç Mekân", src: "/images/coach-int.jpg" },
    ],
  },
  {
    id: "v7",
    model: "Kongre & Protokol VIP Filosu",
    cat: "VIP",
    cap: "Çoklu Araç",
    img: "/images/congress.jpg",
    desc: "Zirve, fuar ve kurumsal organizasyonlarda eş zamanlı çalışan siyah Mercedes-Benz VIP araç filosu.",
    usage: "Kongre, Fuar, Zirve & Özel Davetler",
    features: ["Saha Koordinatörü", "Protokol Şoför", "Eş Zamanlı Sevkiyat"],
    gallery: [{ label: "Filo", src: "/images/congress.jpg" }],
  },
];

export const DEPARTMENTS = [
  {
    initials: "EE",
    roleTr: "Genel Müdür Yardımcısı",
    roleEn: "Deputy General Manager",
    name: "Erhan Erkan",
    unitTr: "Operasyon Yönetimi",
    unitEn: "Operations Management",
    descTr: "Günlük operasyon yönetimi, saha organizasyonu ve personel koordinasyonu.",
    descEn: "Daily fleet operations, field coordination and driver scheduling.",
    phone: "0532 208 84 67",
    href: "+905322088467",
    wa: "905322088467",
  },
  {
    initials: "ME",
    roleTr: "Muhasebe & Finans",
    roleEn: "Accounting & Finance",
    name: "Muhammed Erkan",
    unitTr: "Finans & Sözleşme",
    unitEn: "Finance & Billing",
    descTr: "Faturalandırma, sözleşme finans süreçleri ve kurumsal ödeme koordinasyonu.",
    descEn: "Invoicing, contract finance processes and corporate payment coordination.",
    phone: "0535 529 23 16",
    href: "+905355292316",
    wa: "905355292316",
  },
  {
    initials: "BE",
    roleTr: "Yönetim & Kurumsal İlişkiler",
    roleEn: "Management & Corporate Relations",
    name: "Beyhan Erkan",
    unitTr: "Kurumsal İlişkiler",
    unitEn: "Corporate Accounts",
    descTr: "Kurumsal müşteri ilişkileri, kalite süreçleri ve sözleşme yönetimi.",
    descEn: "Corporate client relations, quality standards and agreement management.",
    phone: "0533 454 70 49",
    href: "+905334547049",
    wa: "905334547049",
  },
  {
    initials: "OD",
    roleTr: "Planlama & İletişim Hattı",
    roleEn: "Planning & Contact Line",
    name: "Operasyon Destek",
    unitTr: "Güzergâh & Rezervasyon",
    unitEn: "Route & Reservations",
    descTr: "Güzergâh talepleri, hızlı fiyatlandırma ve rezervasyon desteği.",
    descEn: "Route inquiries, fast quotations and active reservation support.",
    phone: "0535 795 05 83",
    href: "+905357950583",
    wa: "905357950583",
  },
];

export const SECTORS = [
  ["Otomotiv Yan Sanayi", "Fabrika ve tedarikçi tesisleri için vardiyaya tam uyumlu düzenli personel servisi."],
  ["Kimya & Enerji", "İSG ve tesis güvenlik kurallarına tam uyumlu, belgeli ve denetimli araç filosu."],
  ["Lojistik & Depolama", "24 saat çalışan depo ve aktarma merkezlerine esnek vardiya ulaşımı."],
  ["OSB & Üretim Tesisleri", "Dilovası, Gebze, Çayırova ve Körfez sanayi bölgelerinde optimize edilmiş hatlar."],
  ["Özel Okul & Eğitim", "Rehber personel destekli, kamera ve emniyet kemerli güvenli öğrenci servisi."],
  ["Otel & Organizasyon", "Misafir, kongre ve zirve grupları için VIP Vito, Sprinter ve otobüs çözümleri."],
];

export const SAFETY_CHECKS = [
  ["Her Koltukta Emniyet Kemeri", "Sefer öncesi kemer, koltuk ve kapı sensörü kontrolleriyle güvenli yolculuk."],
  ["GPS Canlı Araç Takip", "Tüm servis hatlarında anlık konum izleme ve hızlı operasyon koordinasyonu."],
  ["SRC & Psikoteknik Belgeli Sürücü", "Evrakları tam, adli sicil ve sağlık kontrolünden geçmiş deneyimli kadro."],
  ["Periyodik Teknik Bakım", "Yetkili servis bakımı, lastik kontrolleri ve güncel muayene takibi."],
  ["Klima & Araç İçi Hijyen", "Her vardiya ve transfer öncesi temizlenen, havalandırılan ferah kabinler."],
  ["Tam Kapsamlı Sigorta", "Zorunlu trafik, kasko ve koltuk ferdi kaza sigortası güvencesi."],
];

export const FAQS = [
  { cat: "Genel", q: "Erkanlar Turizm hangi hizmetleri sunmaktadır?", a: "Personel servisi, öğrenci servisi, VIP transfer, havalimanı transferi, turizm taşımacılığı, kurumsal filo kiralama, organizasyon taşımacılığı ve şehirler arası yolcu taşımacılığı hizmetleri sunuyoruz." },
  { cat: "Genel", q: "Hangi bölgelerde aktif olarak hizmet veriyorsunuz?", a: "Başta Kocaeli (Dilovası, Gebze, Darıca, Çayırova, Hereke, Körfez, İzmit, Derince) ve İstanbul Anadolu Yakası (Tuzla, Pendik, Kurtköy, Kartal, Maltepe, Ümraniye) olmak üzere Marmara Bölgesi ve Türkiye genelinde hizmet veriyoruz." },
  { cat: "Personel", q: "Vardiyalı ve ek mesai saatlerine uyum sağlıyor musunuz?", a: "Evet. Sabah, öğle, gece vardiyaları ile hafta sonu ve ek mesai çıkışlarına tam uyumlu servis organizasyonu sağlıyoruz." },
  { cat: "Personel", q: "Araç arızası veya sürücü değişikliğinde hizmet aksar mı?", a: "Operasyon merkezimiz aynı bölgeden eş değer yedek araç ve SRC / psikoteknik belgeli sürücü yönlendirerek iş akışınızın kesintisiz sürmesini sağlar." },
  { cat: "Öğrenci", q: "Öğrenci servislerinde hangi güvenlik önlemleri var?", a: "Tüm okul servislerimiz emniyet kemeri, sensörlü kapı, iç kamera sistemi ve hız sınırlandırıcı donanımlara sahiptir. Yönetmelik kapsamında rehber personel görevlendirilir." },
  { cat: "VIP & Havalimanı", q: "Havalimanı transferinde uçuş gecikirse ne olur?", a: "Uçuş kodunuz canlı takip edilir; gecikme veya erken iniş durumlarında karşılama saatiniz otomatik olarak güncellenir." },
  { cat: "VIP & Havalimanı", q: "Çalışma saatleriniz nedir? 7/24 destek var mı?", a: "Ofis çalışma saatlerimiz Pzt–Cum 08:00–18:00, Cmt 09:00–14:00’tür. Aktif transfer ve acil operasyon talepleri için 7/24 ulaşım desteği sunuyoruz." },
  { cat: "Fiyat & Sözleşme", q: "Fiyatlandırma nasıl belirleniyor?", a: "Fiyatlandırma; mesafe, yolcu sayısı, araç segmenti (Vito VIP, Sprinter, Crafter, 27+1 Midibüs, 46+1 Otobüs), sefer sıklığı ve sözleşme süresine göre şeffaf şekilde hazırlanır." },
  { cat: "Fiyat & Sözleşme", q: "Hangi kalite ve yetki belgelerine sahipsiniz?", a: "ISO 9001 Kalite Yönetim Sistemi, ISO 45001 İSG Yönetim Sistemi, Ulaştırma Yetki Belgeleri, SRC & Psikoteknik sürücü yeterlilikleri ve tam kapsamlı koltuk ferdi kaza sigortası kapsamlarımız aktiftir." },
  { cat: "Fiyat & Sözleşme", q: "Rezervasyon ve teklif süreci ne kadar sürer?", a: "Teklif formumuz, WhatsApp hattımız (0532 208 84 67) veya info@erkanlarturizm.com üzerinden talebinizi ilettikten sonra aynı gün içinde dönüş yapıyoruz." },
];
