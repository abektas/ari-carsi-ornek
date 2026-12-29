// Arı Çarşı örneğinin değişebilecek her şeyi burada.
// Yeni bir karar gelince yalnızca bu dosyayı düzenlemek yeterli.
const AYAR = {
  uygulama: 'Arı Çarşı',
  firma: 'Arı Mobilya',
  puan: 'Arı Puan',               // firmanın seçimi
  puanBirim: 'puan',              // tutarların yanında: 500 puan
  kulup: 'Kazananlar Kulübü',     // tam adı onay bekliyor

  // Onay bekleyen konular. Onaylanınca listeden silinir, ekrandaki "Onay bekliyor" etiketi kalkar.
  bekleyenler: ['kulup', 'tavsiyePuani', 'tavsiyeYontemi', 'seviyeKosullari', 'hediyeler'],

  alisverisOrani: 0.02,
  enFazlaKullanim: 1,             // 1: puanla ödemede üst sınır yok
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

  // Kart adları firmanın seçimi; koşullar ve hakların dağılımı öneri. Sıra düşükten yükseğe.
  seviyeler: [
    { ad: 'Silver',   tavsiye: null, harcama: 1,      renk: ['#f1f4f9', '#9fabc0'], yazi: '#0d1730',
      ayricalik: ['Puan kazanma', 'Tavsiye ödülleri'] },
    { ad: 'Gold',     tavsiye: 1,    harcama: 200000, renk: ['#ffe08a', '#d49a12'], yazi: '#2b1d05',
      ayricalik: ['Yıl dönümü hediyesi'] },
    { ad: 'Platinum', tavsiye: 3,    harcama: 400000, renk: ['#5d6a85', '#1c2438'], yazi: '#ffffff',
      ayricalik: ['Yeni koleksiyonu önce görme', 'Ücretsiz iç mimar danışmanlığı'] },
    { ad: 'Diamond',  tavsiye: 5,    harcama: 750000, renk: ['#d9f6ff', '#57b4ee'], yazi: '#04203f',
      ayricalik: ['Ek indirim', 'Adınıza basılı kart'] }
  ],

  hediyeler: ['u18', 'u20', 'u19', 'u13'],   // puan karşılığı ürün örnekleri (urunler.js)

  // Yeni mağaza veya bayi açılınca listeye eklenir.
  magazalar: [
    { ad: 'İnegöl mağazası', adres: 'Ertuğrulgazi Cd. No:30/32, İnegöl/Bursa', telefon: '444 70 49', saat: 'Pazartesi-cumartesi 09.00-19.00', foto: 'foto/magaza.jpg' }
    // İsteğe bağlı: harita: 'Google Haritalar araması'. Yazılmazsa firma adı ve adres aranır.
  ],

  // Anlaşmalı mağazaları firma bildirecek. Ad yazılmadı, yalnızca türler var.
  ortakTurleri: ['Beyaz eşya ve elektronik', 'Halı ve perde', 'Ev tekstili ve züccaciye', 'Porselen'],

  // Örnekte anlatılan üye gerçek değil.
  ornekUye: {
    ad: 'Ayşe', telefon: '0555 555 01 23', kod: 'AYSE27', harcama: 96500,
    hareketler: [
      { ad: 'Zeynep üye oldu', tarih: '20 Ara 2026', n: 100 },
      { ad: 'Mehmet ilk alışverişini yaptı', tarih: '6 Ara 2026', n: 2000 },
      { ad: 'Mehmet üye oldu', tarih: '18 Eki 2026', n: 100 },
      { ad: 'Mağaza ziyareti', tarih: '3 Eki 2026', n: 50 },
      { ad: '96.500 TL alışveriş', tarih: '12 Eyl 2026', n: 1930 },
      { ad: 'Alışverişte kullanıldı', tarih: '12 Eyl 2026', n: -500 },
      { ad: 'Hoş geldin hediyesi', tarih: '5 Eyl 2026', n: 500 }
    ],
    arkadaslar: [ { ad: 'Zeynep', tamam: false }, { ad: 'Mehmet', tamam: true } ]
  },

  // Görüş ekranında sorulan başlıklar
  gorusBasliklari: ['Açılış ve üyelik', 'Ana sayfa', 'Ürünler', 'Kart ve puan', 'Tavsiye', 'Fırsatlar', 'Kasa ekranı', 'Renkler ve görünüm']
};
