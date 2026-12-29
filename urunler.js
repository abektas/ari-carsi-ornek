// Örnekte görünen ürünler. Ad, fiyat ve içerik arimobilya.com.tr (29.12.2026) listesinden.
// Fotoğraflar da siteden; yayından önce firmanın yazılı kullanım izni alınmalı.
const URUNLER = [
  {"id": "u3", "ad": "Alanya", "kat": "Köşe Koltuk", "bolum": "Oturma Odası", "fiyat": 83850, "icerik": [], "renk": "Keten", "olcu": null, "foto": ["foto/u3-1.jpg", "foto/u3-2.jpg", "foto/u3-3.jpg"]},
  {"id": "u10", "ad": "Baltimore", "kat": "Yemek Masası Takımı", "bolum": "Yemek Odası", "fiyat": 74095, "icerik": ["1 x Masa (Meşe)", "4 x Sandalye"], "renk": "Meşe, Ceviz, Beyaz", "olcu": null, "foto": ["foto/u10-1.jpg", "foto/u10-2.jpg", "foto/u10-3.jpg"]},
  {"id": "u4", "ad": "Alfa", "kat": "Köşe Koltuk", "bolum": "Oturma Odası", "fiyat": 153000, "icerik": ["1 x Köşe Modül", "2 x Kollu Modül,", "1 x Piyon (85 cm)", "1 x Piyon (65 cm)", "1 x Modül (50 cm)", "1 x Tepsi"], "renk": "Bronz", "olcu": null, "foto": ["foto/u4-1.jpg", "foto/u4-2.jpg"]},
  {"id": "u7", "ad": "Alya", "kat": "Yatak Odası Takımı", "bolum": "Yatak Odası", "fiyat": 110930, "icerik": ["1 x Dolap 4 Kapılı", "1 x Dolap 2 Kapılı", "1 x Şifonyer", "2 x Komodin", "1 x Karyola"], "renk": "Ceviz, Krem", "olcu": null, "foto": ["foto/u7-1.jpg", "foto/u7-2.jpg"]},
  {"id": "u6", "ad": "Moon", "kat": "Berjer", "bolum": "Oturma Odası", "fiyat": 30305, "icerik": [], "renk": "Bordo", "olcu": null, "foto": ["foto/u6-1.jpg"]},
  {"id": "u9", "ad": "Alya", "kat": "Yemek Odası Takımı", "bolum": "Yemek Odası", "fiyat": 100605, "icerik": ["1 x Konsol", "1 x Masa Açılır", "6 x Sandalye"], "renk": "Ceviz, Krem", "olcu": null, "foto": ["foto/u9-1.jpg"]},
  {"id": "u2", "ad": "Ares", "kat": "Koltuk Takımı", "bolum": "Oturma Odası", "fiyat": 136300, "icerik": ["1 x Üçlü Kanepe (Yataklı)", "1 x Dörtlü Kanepe", "1 x Berjer"], "renk": "Ahşap, Ceviz", "olcu": null, "foto": ["foto/u2-1.jpg", "foto/u2-2.jpg", "foto/u2-3.jpg"]},
  {"id": "u16", "ad": "Aspen", "kat": "Kahve Köşesi", "bolum": "Mutfak", "fiyat": 30745, "icerik": ["1 x Alt Dolap", "1 x Üst Dolap"], "renk": "Beyaz, Ceviz", "olcu": null, "foto": ["foto/u16-1.jpg", "foto/u16-2.jpg", "foto/u16-3.jpg"]},
  {"id": "u12", "ad": "Alya", "kat": "Duvar Ünitesi", "bolum": "Oturma Odası", "fiyat": 32885, "icerik": [], "renk": "Ceviz, Krem", "olcu": [208, 45, 60], "foto": ["foto/u12-1.jpg"]},
  {"id": "u8", "ad": "Asel V1", "kat": "Yatak Odası Takımı", "bolum": "Yatak Odası", "fiyat": 160515, "icerik": ["1 x Dolap", "1 x Şifonyer", "1 x Karyola (Bazalı)", "2 x Komodin"], "renk": "Aytaşı, Gold, Antrasit, Gümüş", "olcu": null, "foto": ["foto/u8-1.jpg", "foto/u8-2.jpg"]},
  {"id": "u5", "ad": "Lovely", "kat": "Berjer", "bolum": "Oturma Odası", "fiyat": 43500, "icerik": [], "renk": "Bej", "olcu": null, "foto": ["foto/u5-1.jpg"]},
  {"id": "u11", "ad": "Barcelona", "kat": "Yemek Masası Takımı", "bolum": "Yemek Odası", "fiyat": 65540, "icerik": ["1 x Masa", "4 x Sandalye (Hera)"], "renk": "Meşe, Ceviz", "olcu": null, "foto": ["foto/u11-1.jpg", "foto/u11-2.jpg"]},
  {"id": "u14", "ad": "Miray", "kat": "Genç Odası Takımı", "bolum": "Bebek / Çocuk / Genç", "fiyat": 88740, "icerik": ["1 x Dolap", "1 x Karyola (Bazasız)", "1 x Komodin", "1 x Çalışma Masası"], "renk": "Ekru, Aytaşı", "olcu": null, "foto": ["foto/u14-1.jpg", "foto/u14-2.jpg", "foto/u14-3.jpg"]},
  {"id": "u17", "ad": "Moon", "kat": "Dresuar", "bolum": "Dekorasyon", "fiyat": 29000, "icerik": [], "renk": "Belirtilmemiş", "olcu": [110, 40, 80], "foto": ["foto/u17-1.jpg", "foto/u17-2.jpg"]},
  {"id": "u13", "ad": "Alize", "kat": "Sehpa", "bolum": "Oturma Odası", "fiyat": 9000, "icerik": [], "renk": "Metal", "olcu": null, "foto": ["foto/u13-1.jpg", "foto/u13-2.jpg", "foto/u13-3.jpg"]},
  {"id": "u15", "ad": "Bohem", "kat": "Genç Odası Takımı", "bolum": "Bebek / Çocuk / Genç", "fiyat": 82940, "icerik": ["1 x Dolap", "1 x Karyola (Bazasız)", "1 x Komodin", "1 x Çalışma Masası"], "renk": "Meşe, Aytaşı", "olcu": null, "foto": ["foto/u15-1.jpg", "foto/u15-2.jpg"]},
  {"id": "u21", "ad": "İstanbul", "kat": "Düğün Paketi", "bolum": "Düğün Paketleri", "fiyat": 268910, "icerik": ["İstanbul · Yatak Odası Takımı", "İstanbul · Yemek Odası Takımı", "İstanbul · Koltuk Takımı"], "renk": "", "olcu": null, "toplam": true, "foto": ["foto/u21-1.jpg", "foto/u21-2.jpg", "foto/u21-3.jpg"]},
  {"id": "u1", "ad": "Alfa", "kat": "Koltuk Takımı", "bolum": "Oturma Odası", "fiyat": 137700, "icerik": ["2 x Üçlü Koltuk", "1 x Berjer"], "renk": "Bronz", "olcu": null, "foto": ["foto/u1-1.jpg", "foto/u1-2.jpg"]},
  {"id": "u18", "ad": "2 Çap 2 Düğüm", "kat": "Kırlent", "bolum": "Dekorasyon", "fiyat": 1560, "icerik": [], "renk": "Pembe", "olcu": null, "foto": ["foto/u18-1.jpg"]},
  {"id": "u20", "ad": "Yonca Düğüm", "kat": "Kırlent", "bolum": "Dekorasyon", "fiyat": 1560, "icerik": [], "renk": "Krem, Beyaz", "olcu": null, "foto": ["foto/u20-1.jpg"]},
  {"id": "u19", "ad": "Düz Tedy Top", "kat": "Kırlent", "bolum": "Dekorasyon", "fiyat": 1460, "icerik": [], "renk": "Krem", "olcu": null, "foto": ["foto/u19-1.jpg"]}
];
