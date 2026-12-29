// Örnekte görünen ürünler. Ad, fiyat ve içerik arimobilya.com.tr (29.12.2026) listesinden.
// "cizim" ve "ton" temsili çizimi seçer; gerçek fotoğraf için firmanın izni bekleniyor.
const URUNLER = [
  {"id": "u1", "ad": "Alfa", "kat": "Koltuk Takımı", "bolum": "Oturma Odası", "fiyat": 137700, "icerik": ["2 x Üçlü Koltuk", "1 x Berjer"], "renk": "Bronz", "olcu": null, "cizim": "koltuk", "ton": "#0f5c5f"},
  {"id": "u2", "ad": "Ares", "kat": "Koltuk Takımı", "bolum": "Oturma Odası", "fiyat": 136300, "icerik": ["1 x Üçlü Kanepe (Yataklı)", "1 x Dörtlü Kanepe", "1 x Berjer"], "renk": "Ahşap, Ceviz", "olcu": null, "cizim": "koltuk", "ton": "#b5532f"},
  {"id": "u3", "ad": "Alanya", "kat": "Köşe Koltuk", "bolum": "Oturma Odası", "fiyat": 83850, "icerik": [], "renk": "Keten", "olcu": null, "cizim": "kose", "ton": "#c9b79a"},
  {"id": "u4", "ad": "Alfa", "kat": "Köşe Koltuk", "bolum": "Oturma Odası", "fiyat": 153000, "icerik": ["1 x Köşe Modül", "2 x Kollu Modül,", "1 x Piyon (85 cm)", "1 x Piyon (65 cm)", "1 x Modül (50 cm)", "1 x Tepsi"], "renk": "Bronz", "olcu": null, "cizim": "kose", "ton": "#7d5a3c"},
  {"id": "u5", "ad": "Lovely", "kat": "Berjer", "bolum": "Oturma Odası", "fiyat": 43500, "icerik": [], "renk": "Bej", "olcu": null, "cizim": "berjer", "ton": "#d8c3a0"},
  {"id": "u6", "ad": "Moon", "kat": "Berjer", "bolum": "Oturma Odası", "fiyat": 30305, "icerik": [], "renk": "Bordo", "olcu": null, "cizim": "berjer", "ton": "#7c1f33"},
  {"id": "u7", "ad": "Alya", "kat": "Yatak Odası Takımı", "bolum": "Yatak Odası", "fiyat": 110930, "icerik": ["1 x Dolap 4 Kapılı", "1 x Dolap 2 Kapılı", "1 x Şifonyer", "2 x Komodin", "1 x Karyola"], "renk": "Ceviz, Krem", "olcu": null, "cizim": "yatak", "ton": "#8a5a34"},
  {"id": "u8", "ad": "Asel V1", "kat": "Yatak Odası Takımı", "bolum": "Yatak Odası", "fiyat": 160515, "icerik": ["1 x Dolap", "1 x Şifonyer", "1 x Karyola (Bazalı)", "2 x Komodin"], "renk": "Aytaşı, Gold, Antrasit, Gümüş", "olcu": null, "cizim": "yatak", "ton": "#c8bfb0"},
  {"id": "u9", "ad": "Alya", "kat": "Yemek Odası Takımı", "bolum": "Yemek Odası", "fiyat": 100605, "icerik": ["1 x Konsol", "1 x Masa Açılır", "6 x Sandalye"], "renk": "Ceviz, Krem", "olcu": null, "cizim": "yemek", "ton": "#8a5a34"},
  {"id": "u10", "ad": "Baltimore", "kat": "Yemek Masası Takımı", "bolum": "Yemek Odası", "fiyat": 74095, "icerik": ["1 x Masa (Meşe)", "4 x Sandalye"], "renk": "Meşe, Ceviz, Beyaz", "olcu": null, "cizim": "yemek", "ton": "#b98a55"},
  {"id": "u11", "ad": "Barcelona", "kat": "Yemek Masası Takımı", "bolum": "Yemek Odası", "fiyat": 65540, "icerik": ["1 x Masa", "4 x Sandalye (Hera)"], "renk": "Meşe, Ceviz", "olcu": null, "cizim": "yemek", "ton": "#a8753f"},
  {"id": "u12", "ad": "Alya", "kat": "Duvar Ünitesi", "bolum": "Oturma Odası", "fiyat": 32885, "icerik": [], "renk": "Ceviz, Krem", "olcu": [208, 45, 60], "cizim": "unite", "ton": "#8a5a34"},
  {"id": "u13", "ad": "Alize", "kat": "Sehpa", "bolum": "Oturma Odası", "fiyat": 9000, "icerik": [], "renk": "Metal", "olcu": null, "cizim": "sehpa", "ton": "#6b7378"},
  {"id": "u14", "ad": "Miray", "kat": "Genç Odası Takımı", "bolum": "Bebek / Çocuk / Genç", "fiyat": 88740, "icerik": ["1 x Dolap", "1 x Karyola (Bazasız)", "1 x Komodin", "1 x Çalışma Masası"], "renk": "Ekru, Aytaşı", "olcu": null, "cizim": "genc", "ton": "#d9cdb8"},
  {"id": "u15", "ad": "Bohem", "kat": "Genç Odası Takımı", "bolum": "Bebek / Çocuk / Genç", "fiyat": 82940, "icerik": ["1 x Dolap", "1 x Karyola (Bazasız)", "1 x Komodin", "1 x Çalışma Masası"], "renk": "Meşe, Aytaşı", "olcu": null, "cizim": "genc", "ton": "#b98a55"},
  {"id": "u16", "ad": "Aspen", "kat": "Kahve Köşesi", "bolum": "Mutfak", "fiyat": 30745, "icerik": ["1 x Alt Dolap", "1 x Üst Dolap"], "renk": "Beyaz, Ceviz", "olcu": null, "cizim": "kahve", "ton": "#8a5a34"},
  {"id": "u17", "ad": "Moon", "kat": "Dresuar", "bolum": "Dekorasyon", "fiyat": 29000, "icerik": [], "renk": "Belirtilmemiş", "olcu": [110, 40, 80], "cizim": "dresuar", "ton": "#a8753f"},
  {"id": "u18", "ad": "2 Çap 2 Düğüm", "kat": "Kırlent", "bolum": "Dekorasyon", "fiyat": 1560, "icerik": [], "renk": "Pembe", "olcu": null, "cizim": "kirlent", "ton": "#e79aa6"},
  {"id": "u19", "ad": "Düz Tedy Top", "kat": "Kırlent", "bolum": "Dekorasyon", "fiyat": 1460, "icerik": [], "renk": "Krem", "olcu": null, "cizim": "kirlent", "ton": "#eadfc8"},
  {"id": "u20", "ad": "Yonca Düğüm", "kat": "Kırlent", "bolum": "Dekorasyon", "fiyat": 1560, "icerik": [], "renk": "Krem, Beyaz", "olcu": null, "cizim": "kirlent", "ton": "#f3ead6"},
  {"id": "u21", "ad": "İstanbul", "kat": "Düğün Paketi", "bolum": "Düğün Paketleri", "fiyat": 268910, "icerik": ["İstanbul · Yatak Odası Takımı", "İstanbul · Yemek Odası Takımı", "İstanbul · Koltuk Takımı"], "renk": "", "olcu": null, "cizim": "dugun", "ton": "#0f5c5f", "toplam": true}
];
