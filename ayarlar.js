// Arı Çarşı örneğinin değişebilecek her şeyi burada.
// Anket yanıtları gelince yalnızca bu dosyayı düzenlemek yeterli.
const AYAR = {
  uygulama: 'Arı Çarşı',          // geçici ad
  firma: 'Arı Mobilya',
  puan: 'Bal',                    // öneri, onaylanmadı
  kulup: 'Kazananlar Kulübü',     // öneri, onaylanmadı

  // Onaylı başlangıç oranları (sonra değişebilir)
  alisverisOrani: 0.03,
  enFazlaKullanim: 0.20,          // sepetin en fazla bu kadarı puanla ödenir
  hosGeldin: 500,
  hosGeldinAltSinir: 10000,       // hoş geldin puanı bu tutardan itibaren geçerli
  gecmisSiparis: 500,
  magazaZiyareti: 50,
  randevu: 150,
  ozelGun: 250,
  arkadasUye: 100,                // arkadaş üye olunca iki tarafa da
  arkadasAlisveris: 2000,         // arkadaş ilk alışverişi yapınca tavsiye edene
  arkadasaIlkAlisveris: 1000,     // aynı alışverişte arkadaşa
  arkadasAltSinir: 25000,
  hediyeTavsiyeSayisi: 3,
  gecerlilikAy: 24,

  // Kart seviyeleri: öneri. Sıra düşükten yükseğe.
  seviyeler: [
    { ad: 'Bronz', tavsiye: null, harcama: 1,      renk: ['#e0ac80', '#a36a3f'], yazi: '#231004',
      ayricalik: ['Puan kazanma', 'Tavsiye ödülleri'] },
    { ad: 'Gümüş', tavsiye: 1,    harcama: 150000, renk: ['#f1f4f9', '#9fabc0'], yazi: '#0d1730',
      ayricalik: ['Öncelikli teslimat', 'Yıl dönümünde kırlent veya bakım seti'] },
    { ad: 'Altın', tavsiye: 3,    harcama: 300000, renk: ['#ffe08a', '#d49a12'], yazi: '#2b1d05',
      ayricalik: ['İç mimar danışmanlığı', 'Yılda bir mobilya bakımı', 'Yeni koleksiyona erken erişim'] }
  ],

  // Yeni mağaza veya bayi açılınca listeye eklenir.
  magazalar: [
    { ad: 'İnegöl mağazası', adres: 'Ertuğrulgazi Cd. No:30/32, İnegöl/Bursa', telefon: '444 70 49', saat: 'Pazartesi-cumartesi 09.00-19.00', foto: 'foto/magaza.jpg' }
    // İsteğe bağlı: harita: 'Google Haritalar araması'. Yazılmazsa firma adı ve adres aranır.
  ],

  // Anlaşmalı mağazaları firma bildirecek. Ad yazılmadı, yalnızca türler var.
  ortakTurleri: ['Beyaz eşya', 'Halı ve perde', 'Ev tekstili', 'Düğün salonu', 'Fotoğrafçı', 'Kafe'],

  // Örnekte anlatılan üye gerçek değil.
  ornekUye: {
    ad: 'Ayşe', telefon: '0555 555 01 23', kod: 'AYSE27', harcama: 96500,
    hareketler: [
      { ad: 'Zeynep üye oldu', tarih: '20 Ara 2026', n: 100 },
      { ad: 'Mehmet ilk alışverişini yaptı', tarih: '6 Ara 2026', n: 2000 },
      { ad: 'Mehmet üye oldu', tarih: '18 Eki 2026', n: 100 },
      { ad: 'Mağaza ziyareti', tarih: '3 Eki 2026', n: 50 },
      { ad: '96.500 TL alışveriş', tarih: '12 Eyl 2026', n: 2895 },
      { ad: 'Alışverişte kullanıldı', tarih: '12 Eyl 2026', n: -500 },
      { ad: 'Hoş geldin hediyesi', tarih: '5 Eyl 2026', n: 500 }
    ],
    arkadaslar: [ { ad: 'Zeynep', tamam: false }, { ad: 'Mehmet', tamam: true } ]
  },

  // Görüş ekranında sorulan başlıklar
  gorusBasliklari: ['Açılış ve üyelik', 'Ana sayfa', 'Ürünler', 'Kart ve puan', 'Tavsiye', 'Fırsatlar', 'Kasa ekranı', 'Renkler ve görünüm']
};
