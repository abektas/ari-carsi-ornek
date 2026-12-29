{
const A = AYAR, P = A.puan, $ = s => document.querySelector(s);
const ekran = $('#ekran'), alt = $('#alt'), ortu = $('#ortu');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const say = n => Math.round(n).toLocaleString('tr-TR');
const tl = n => say(n) + ' TL', puan = n => `${say(n)} ${A.puanBirim}`, yuzde = o => '%' + (o * 100).toLocaleString('tr-TR');
const AY = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const bugun = () => { const d = new Date(); return `${d.getDate()} ${AY[d.getMonth()]} ${d.getFullYear()}`; };
const IK = {
  ev: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', koltuk: '<path d="M5 11V8a3 3 0 013-3h8a3 3 0 013 3v3M3 12a2 2 0 014 0v3h10v-3a2 2 0 014 0v6H3zM6 18v2M18 18v2"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2M20 14v1M14 20h1"/>', hediye: '<path d="M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9S7 9 7 6s4-2 5 3c1-5 5-6 5-3s-5 3-5 3z"/>',
  kisi: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>', geri: '<path d="M15 5l-7 7 7 7"/>', kapat: '<path d="M6 6l12 12M18 6L6 18"/>',
  kalp: '<path d="M12 20S4 15 4 9a4 4 0 018-1 4 4 0 018 1c0 6-8 11-8 11z"/>', ileri: '<path d="M9 5l7 7-7 7"/>', paylas: '<path d="M12 15V4M8 8l4-4 4 4M5 13v7h14v-7"/>',
  tik: '<path d="M5 12l5 5 9-10"/>', yer: '<path d="M12 21s7-6 7-11a7 7 0 00-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'
};
const ik = n => `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`;
const sinirsiz = A.enFazlaKullanim >= 1;
const bekler = k => A.bekleyenler.includes(k) ? '<span class="etiket son">Onay bekliyor</span>' : '';
const MARKA = `<div class="marka"><img src="foto/maskot-yuz.jpg" alt=""><span>${esc(A.uygulama)}</span></div>`;

const MASKOT = `<img src="foto/maskot.webp" alt="${esc(A.uygulama)} maskotu, robot arı">`;
const harita = m => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(m.harita || `${A.firma}, ${m.adres}`);
const haritaDug = (m, y, c = '') => `<a class="dug ${c}" href="${esc(harita(m))}" target="_blank" rel="noopener">${ik('yer')}${y}</a>`;
const foto = (u, i = 0) => `<img src="${u.foto[i]}" alt="${esc(u.ad)} ${esc(u.kat)}" loading="lazy">`;

const bos = () => ({ v: 'karsilama', uye: null, tel: '', favori: [], kat: 'Tümü', ara: '', sira: 'one', gorus: {}, gorusNot: '', kampanya: false, siparis: true });
const uyeAc = (ek = {}) => ({ ad: '', kod: 'ARI' + (100 + Math.floor(Math.random() * 900)), harcama: 0, hareketler: [], arkadaslar: [], hosKalan: 0, ziyaret: false, eslesti: false, ...ek });
const ornek = () => { const { telefon, ...u } = structuredClone(A.ornekUye); S.uye = uyeAc(u); S.tel = telefon; S.favori = ['u3']; };
let S = bos();
const kaydet = () => { try { localStorage.setItem('ari-carsi-ornek-3', JSON.stringify(S)); } catch {} };

const kullanilir = () => S.uye.hareketler.filter(h => !h.bekle).reduce((t, h) => t + h.n, 0);
const bekleyen = () => S.uye.hareketler.filter(h => h.bekle).reduce((t, h) => t + h.n, 0);
const basarili = () => S.uye.arkadaslar.filter(a => a.tamam).length;
const seviyeNo = () => A.seviyeler.findLastIndex(s => (s.tavsiye && basarili() >= s.tavsiye) || S.uye.harcama >= s.harcama);
const ekle = (ad, n, bekle) => S.uye.hareketler.unshift({ ad, n, tarih: bugun(), bekle: !!bekle });

/* parçalar */
const petek = (() => { let p = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const x = 20 + c * 36 + (r % 2) * 18, y = 20 + r * 31; p += `M${x} ${y - 19}l16.5 9.5v19L${x} ${y + 19}l-16.5-9.5v-19z`; } return `<svg class="petek" viewBox="0 0 200 170" aria-hidden="true"><path d="${p}" fill="none" stroke="currentColor" stroke-width="3"/></svg>`; })();
const kart = i => { const s = A.seviyeler[i] || { ad: 'Yeni üye', renk: ['#2563c9', '#0d2a66'], yazi: '#ffffff' };
  return `<div class="kart" style="--k1:${s.renk[0]};--k2:${s.renk[1]};--ky:${s.yazi}">${petek}<div>${MARKA}<div style="margin-top:4px;font-weight:600">${esc(A.kulup)}</div></div><div><div class="sev">${esc(s.ad)}</div><div class="altb"><span>${esc(S.uye.ad)}</span><span>${esc(S.uye.kod)}</span></div></div></div>`; };
const urun = u => `<article class="ur"><button class="res" data-go="urun" data-id="${u.id}" tabindex="-1">${foto(u)}</button><button class="ad" data-go="urun" data-id="${u.id}"><b>${esc(u.ad)}</b><small>${esc(u.kat)}</small><span class="f">${tl(u.fiyat)}</span></button><button class="kalp" data-do="kalp" data-id="${u.id}" aria-pressed="${S.favori.includes(u.id)}" aria-label="${esc(u.ad)} ${esc(u.kat)}, istek listesi">${ik('kalp')}</button></article>`;
const hareket = l => `<ul class="liste">${l.map(h => `<li><div class="m"><b>${esc(h.ad)}</b><small>${esc(h.tarih)}${h.bekle ? ', teslimat ve iade süresi bitince açılır' : ''}</small></div><span class="n ${h.n < 0 ? 'eks' : 'art'}">${h.n > 0 ? '+' : ''}${say(h.n)}</span></li>`).join('')}</ul>`;
const satir = (b, k, d) => `<button class="satir" ${d}><span class="m"><b>${b}</b>${k ? `<small>${k}</small>` : ''}</span>${ik('ileri')}</button>`;
const onay = (id, b, k, v) => `<label class="onay" for="${id}"><span><b>${b}</b><small>${k}</small></span><input type="checkbox" id="${id}" ${v ? 'checked' : ''}></label>`;
const geri = g => `<button class="geri" data-go="${g}" aria-label="Geri">${ik('geri')}</button>`;
const ust = (b, p, g) => `<header class="ust" ${g ? 'style="padding-top:10px"' : ''}>${g ? `<div style="margin-bottom:14px">${geri(g)}</div>` : ''}<h1>${b}</h1>${p ? `<p>${p}</p>` : ''}</header>`;

// Görüntü amaçlı kod; okutulamaz.
const kodCiz = t => { let s = 7 + t * 7919, h = ''; const r = () => (s = (s * 48271) % 2147483647) / 2147483647, n = 25;
  const goz = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!goz(x, y) && r() > .52) h += `M${x} ${y}h1v1h-1z`;
  for (const [x, y] of [[0, 0], [n - 7, 0], [0, n - 7]]) h += `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
  return `<svg viewBox="0 0 25 25" role="img" aria-label="Örnek kasa kodu" shape-rendering="crispEdges"><path d="${h}" fill="#050b20"/></svg>`; };

/* ekranlar */
const V = {
karsilama: () => `<div class="karsi"><div class="foto">${MASKOT}</div><div class="yazi">${MARKA}<h1>Eviniz için kazandıran üyelik</h1><p>${puan(A.hosGeldin)} hoş geldin hediyesiyle başlayın. <span style="white-space:nowrap">1 ${P} = 1 TL.</span></p><button class="dug" data-go="telefon">Üye olun</button><button class="dug iki" data-go="urunler">Üye olmadan ürünlere bakın</button><button class="link" style="justify-self:center" data-do="ornek">Örnek üyeyle gezin</button></div></div>`,

telefon: () => `<form class="adim" data-form="telefon">${geri('karsilama')}<h1>Üyelik bilgileriniz</h1><p>Telefonunuzu bir kodla doğrulayacağız. Numaranız değişirse uygulamadan güncellersiniz, ${P} bakiyeniz kaybolmaz.</p>
<label class="al" for="f-ad">Adınız<input type="text" id="f-ad" autocomplete="off" placeholder="Ayşe" maxlength="24"></label>
<label class="al" for="f-tel">Telefon<input type="tel" id="f-tel" autocomplete="off" inputmode="tel" value="0555 555 01 23"></label>
<label class="al" for="f-davet">Arkadaşınızın tavsiye kodu (varsa)<input type="text" id="f-davet" autocomplete="off" placeholder="Örneğin ${esc(A.ornekUye.kod)}" maxlength="12"></label>
<p class="hata" id="hata"></p><button class="dug">Kod gönder</button></form>`,

kod: () => `<form class="adim" data-form="kod">${geri('telefon')}<h1>Doğrulama kodu</h1><p>${esc(S.tel)} numarasına gelen 4 haneli kod.</p><label class="al" for="f-kod">Kod<input type="text" id="f-kod" class="tutar" inputmode="numeric" maxlength="4" value="2741" autocomplete="off"></label><p class="not">Bu bir örnek olduğu için SMS gönderilmez, kod hazır yazılıdır.</p><p class="hata" id="hata"></p><button class="dug">Doğrula</button></form>`,

izin: () => `<form class="adim" data-form="izin">${geri('kod')}<h1>İzin tercihleriniz</h1><div>
${onay('f-sart', 'Üyelik sözleşmesini kabul ediyorum', 'Üyelik için gerekli. Metin, avukat onayından sonra eklenecek.', false)}
${onay('f-sip', 'Sipariş ve puan bildirimleri', 'Teslimat, kazanılan ve süresi yaklaşan puanlar.', S.siparis)}
${onay('f-kam', 'Kampanya bildirimleri', 'İsteğe bağlı. Hesabım ekranından istediğiniz an değiştirebilirsiniz.', S.kampanya)}</div><p class="hata" id="hata"></p><button class="dug">Üyeliği tamamla</button></form>`,

ana: () => { const b = bekleyen(), i = seviyeNo(), kalan = A.hediyeTavsiyeSayisi - basarili();
  return `<div class="ana"><div class="yaz">${MARKA}<div class="bakiye"><h2>Merhaba ${esc(S.uye.ad)}</h2><div class="rakam">${say(kullanilir())}<small>${esc(P)}</small></div><p class="kucuk">${tl(kullanilir())} değerinde${b ? `, ${puan(b)} yolda` : ''}</p></div></div>${MASKOT}</div>
<div class="ic"><section class="blok"><div class="bas2"><h2>Öne çıkan ürünler</h2><button class="link" data-go="urunler">Tümü</button></div><div class="kay">${['u3', 'u10', 'u7', 'u6', 'u4'].map(id => urun(URUNLER.find(u => u.id === id))).join('')}</div></section>
<section class="davet"><div>${bekler('tavsiyePuani')}</div><h2>Tavsiye edin, ${puan(A.arkadasAlisveris)} kazanın</h2><p>${kalan > 0 ? `${kalan} başarılı tavsiye sonra hediye ürününüz hazır.` : 'Hediye ürününüzü kazandınız.'}</p><button class="dug alt2" data-go="tavsiye">Arkadaşınıza tavsiye edin</button></section>
<button class="afis" data-go="urun" data-id="u21"><img src="foto/salon.jpg" alt="İstanbul koltuk takımıyla döşenmiş salon"><span><b>İstanbul düğün paketi</b>Yatak odası, yemek odası ve koltuk takımı</span></button>
<section class="blok"><h2>${P} kazanmanın yolları</h2><ul class="liste">${[
    ['Mağazadan alışveriş', 'Teslimat ve iade süresi bitince açılır', yuzde(A.alisverisOrani)],
    ['Mağaza ziyareti', 'Girişteki kodu okutun, ayda bir', '+' + A.magazaZiyareti],
    ['Danışmanlık randevusu', 'Yılda iki kez', '+' + A.randevu],
    ['Doğum günü veya evlilik yıl dönümü', 'Yılda bir, 60 gün geçerli', '+' + A.ozelGun]
  ].map(([a, b, c]) => `<li><div class="m"><b>${a}</b><small>${b}</small></div><span class="n art">${c}</span></li>`).join('')}</ul>
<button class="dug iki" data-do="ziyaret" ${S.uye.ziyaret ? 'disabled' : ''}>${S.uye.ziyaret ? 'Bu ayki ziyaret kaydedildi' : 'Mağazadayım, kodu okutacağım'}</button><button class="link" data-go="firsat" style="justify-self:start">Puanla neler alabilirim?</button></section></div>`; },

urunler: () => `${ust('Ürünler', 'Beğendiklerinizi kaydedin, mağazada yakından görün.')}<div class="ic"><label class="al" for="ara">Ürün ara<input type="text" id="ara" value="${esc(S.ara)}" placeholder="Alya, berjer, yemek odası" autocomplete="off"></label>
<div class="kay" role="group" aria-label="Bölümler">${['Tümü', 'İstek listem', ...new Set(URUNLER.map(u => u.bolum))].map(k => `<button class="cip" data-do="kat" data-k="${esc(k)}" aria-pressed="${S.kat === k}">${esc(k)}</button>`).join('')}</div>
<div class="kay" role="group" aria-label="Sıralama">${[['one', 'Önerilen'], ['art', 'Fiyat artan'], ['aza', 'Fiyat azalan']].map(([k, a]) => `<button class="cip" data-do="sira" data-k="${k}" aria-pressed="${S.sira === k}">${a}</button>`).join('')}</div><div id="sonuc">${sonuc()}</div>
<p class="not">Örnekte ${URUNLER.length} ürün var. Ad, fiyat ve fotoğraflar arimobilya.com.tr sitesinden, 29.12.2026.</p></div>`,

urun: () => { const u = URUNLER.find(x => x.id === S.id), f = S.favori.includes(u.id);
  return `<div class="det">${geri('urunler')}${u.foto.length > 1 ? `<span class="sayi">${u.foto.length} fotoğraf, kaydırın</span>` : ''}<div class="galeri" tabindex="0" role="group" aria-label="Fotoğraflar">${u.foto.map((_, i) => foto(u, i)).join('')}</div><div class="ic"><section class="blok"><div><h1>${esc(u.ad)}</h1><p>${esc(u.kat)}</p></div><div class="rakam" style="font-size:34px;font-weight:800">${tl(u.fiyat)}</div>${u.toplam ? '<small>Paketteki takımların site fiyatları toplamı</small>' : ''}<p class="not"><b>Mağazadan alırsanız ${puan(u.fiyat * A.alisverisOrani)} kazanırsınız.</b> ${sinirsiz ? 'Birikmiş puanınızın tamamını bu alışverişte kullanabilirsiniz.' : `Tutarın en fazla ${tl(u.fiyat * A.enFazlaKullanim)} kadarını birikmiş puanla ödeyebilirsiniz.`}</p>
${A.magazalar.length === 1 ? haritaDug(A.magazalar[0], 'Mağazada gör') : '<button class="dug" data-do="magaza">Mağazada gör</button>'}<button class="dug iki" data-do="kalp" data-id="${u.id}">${f ? 'İstek listemden çıkar' : 'İstek listeme ekle'}</button><button class="dug iki" data-do="paylas" data-id="${u.id}">${ik('paylas')}Arkadaşıma tavsiye et</button></section>
${u.icerik.length ? `<section class="blok"><h2>${u.toplam ? 'Pakette neler var' : 'Takımda neler var'}</h2><ul class="liste">${u.icerik.map(x => `<li><b>${esc(x.replace(/,$/, '').replace(' x ', ' adet '))}</b></li>`).join('')}</ul></section>` : ''}
${u.renk && u.renk !== 'Belirtilmemiş' || u.olcu ? `<dl class="tanim">${u.renk && u.renk !== 'Belirtilmemiş' ? `<dt>Renk</dt><dd>${esc(u.renk)}</dd>` : ''}${u.olcu ? `<dt>Ölçü</dt><dd>${u.olcu.join(' x ')} cm</dd>` : ''}</dl>` : ''}
<p class="kucuk">Siparişe özel üretilir. Fiyata KDV dahildir, fiyatlar yayından önce firma listesiyle güncellenecek. Uygulamadan satın alma ikinci aşamada açılacak.</p></div></div>`; },

kart: () => { const i = seviyeNo(), s = A.seviyeler[i + 1], b = bekleyen();
  return `<div class="ic" style="padding-top:20px">${kart(i)}${bekler('kulup') ? `<small>Kulübün tam adı onay bekliyor.</small>` : ''}<section class="qr"><h2>Kasada bu kodu gösterin</h2><div class="kod" id="qr"></div><div class="sure" aria-hidden="true"><i id="sure"></i></div><small id="sureyazi"></small></section>
<div class="iki2"><div><small>Kullanılabilir</small><div class="rakam">${puan(kullanilir())}</div></div><div><small>Yolda</small><div class="rakam">${puan(b)}</div></div></div>
${s ? `<section class="yol"><h2>${esc(s.ad)} karta ne kaldı?</h2>${s.tavsiye ? `<div class="cubuk" aria-hidden="true">${Array.from({ length: s.tavsiye }, (_, k) => `<i class="${k < basarili() ? 'd' : ''}"></i>`).join('')}</div><p>${s.tavsiye - basarili()} başarılı tavsiye veya ${tl(s.harcama - S.uye.harcama)} alışveriş</p>` : '<p>İlk alışverişinizde kartınız hazır.</p>'}<button class="link" data-go="tavsiye" style="justify-self:start">Tavsiye edin</button></section>` : ''}
<button class="dug iki" data-go="firsat">Puanla neler alabilirim?</button>
<section class="blok"><h2>Son hareketler</h2>${hareket(S.uye.hareketler)}<small>${P} ${A.gecerlilikAy} ay geçerlidir. Bitmeden 60, 30 ve 7 gün önce hatırlatılır.</small></section>
<section class="blok"><div class="bas2"><h2>Kart seviyeleri</h2>${bekler('seviyeKosullari')}</div><ul class="seviye">${A.seviyeler.map((x, k) => `<li><span class="pul" style="background:linear-gradient(135deg,${x.renk})"></span><div><h3>${esc(x.ad)}${k === i ? ' (kartınız)' : ''}</h3><small>${x.tavsiye ? `${x.tavsiye} başarılı tavsiye veya ${tl(x.harcama)} alışveriş` : 'İlk alışveriş'}</small><p>${k ? 'Önceki kartın hakları, ' + x.ayricalik.join(', ').toLocaleLowerCase('tr') : x.ayricalik.join(', ')}</p></div></li>`).join('')}</ul><small>Koşullar son ${A.gecerlilikAy} aya göre hesaplanır, hangisi önce dolarsa o geçerlidir.</small></section></div>`; },

tavsiye: () => { const a = S.uye.arkadaslar, n = basarili(), h = A.hediyeTavsiyeSayisi;
  return `<header class="ust tav" style="padding-top:10px"><div style="margin:16px 0 8px">${bekler('tavsiyePuani')}</div><p>Her başarılı tavsiyede</p><h1 class="rakam">${puan(A.arkadasAlisveris)}</h1><p>Arkadaşınız da ilk alışverişinde ${puan(A.arkadasaIlkAlisveris)} kazanır.</p></header>
<div class="ic"><section class="blok"><h2>Tavsiye kodunuz</h2><div class="kod2"><span>${esc(S.uye.kod)}</span><button data-do="kopya" data-t="${esc(S.uye.kod)}">Kopyala</button></div><button class="dug alt2" data-do="paylas">${ik('paylas')}Mesajla paylaşın</button></section>
<section class="blok"><div class="bas2"><h2>Ürün tavsiye edin</h2>${bekler('tavsiyeYontemi')}</div><p>Beğendiğiniz ürünü kodunuzla birlikte arkadaşınıza gönderin.</p><div class="kay">${(S.favori.length ? S.favori : ['u3', 'u10', 'u7']).map(id => URUNLER.find(u => u.id === id)).filter(Boolean).map(u => `<article class="ur">${foto(u).replace('<img', '<img class="tekres"')}<b style="display:block;margin:8px 0">${esc(u.ad)} ${esc(u.kat)}</b><button class="dug iki" data-do="paylas" data-id="${u.id}">Bu ürünü gönder</button></article>`).join('')}</div><button class="link" data-go="urunler" style="justify-self:start">Başka ürün seçin</button></section>
<section class="yol"><div class="bas2"><h2>${n >= h ? 'Hediye ürününüz hazır' : `Hediye ürüne ${h - n} tavsiye kaldı`}</h2>${bekler('hediyeler')}</div><div class="cubuk" aria-hidden="true">${Array.from({ length: h }, (_, k) => `<i class="${k < n ? 'd' : ''}"></i>`).join('')}</div><small>${h}. başarılı tavsiyede seçilmiş bir ürün hediye edilir. Hediyeyi firma belirleyecek.</small></section>
<section class="blok"><h2>Nasıl işliyor</h2><ol class="asama">${[['paylas', 'Kodunuzu gönderin', 'Arkadaşınız üye olurken kodu yazar.'], ['kisi', 'Arkadaşınız üye olur', `İkiniz de ${puan(A.arkadasUye)} kazanırsınız.`], ['koltuk', 'İlk alışverişini yapar', `${tl(A.arkadasAltSinir)} ve üzerinde size ${puan(A.arkadasAlisveris)}, ona ${puan(A.arkadasaIlkAlisveris)}.`]].map(([i, b, k]) => `<li>${ik(i)}<div><h3>${b}</h3><small>${k}</small></div></li>`).join('')}</ol></section>
<section class="blok"><h2>Tavsiye ettikleriniz</h2>${a.length ? `<ul class="liste">${a.map(x => `<li><div class="m"><b>${esc(x.ad)}</b><small>${x.tamam ? 'İlk alışverişini yaptı' : 'Üye oldu, alışverişi bekleniyor'}</small></div><span class="n art">+${say(A.arkadasUye + (x.tamam ? A.arkadasAlisveris : 0))}</span></li>`).join('')}</ul>` : '<p>Henüz kimse yok. İlk arkadaşınız kodunuzla üye olunca burada görünür.</p>'}<button class="dug iki" data-do="arkadas">Dene: ${a.some(x => !x.tamam) ? 'arkadaşım alışveriş yaptı' : 'bir arkadaşım üye oldu'}</button></section></div>`; },

firsat: () => `${ust('Fırsatlar', `Biriken ${P} ile eviniz için yeni bir parça alın.`)}<div class="ic"><section class="blok"><h2>Alışverişte ${P} kullanın</h2><p>${sinirsiz ? 'Mağazadaki alışverişinizde puanınızın tamamını kullanabilirsiniz, üst sınır yok.' : `Mağazadaki alışverişinizin en fazla ${yuzde(A.enFazlaKullanim)} kadarını puanla ödeyin.`} Bakiyeniz: <b>${puan(kullanilir())}</b></p><button class="dug" data-go="kart">Kasa kodunu göster</button></section>
<section class="blok"><div class="bas2"><h2>${P} ile hediye</h2><span class="etiket son">2. aşama</span></div>${A.hediyeler.map(id => URUNLER.find(u => u.id === id)).map(u => `<div class="hedi">${foto(u)}<div><h3>${esc(u.ad)} ${esc(u.kat.toLocaleLowerCase('tr'))}</h3><b>${puan(u.fiyat)}</b><small style="display:block">${kullanilir() >= u.fiyat ? 'Bakiyeniz yeterli' : `${puan(u.fiyat - kullanilir())} daha gerekiyor`}</small></div></div>`).join('')}<small>Puan karşılıkları ürünlerin site fiyatıyla aynı alındı. Kumaş bakım seti ve diğer hediyeler firma listesiyle eklenecek.</small></section>
<section class="blok"><div class="bas2"><h2>Anlaşmalı mağazalar</h2><span class="etiket son">2. aşama</span></div><p>Henüz anlaşılmış mağaza yok. Firma bildirdikçe bu alana eklenecek.</p><ul class="ortak">${A.ortakTurleri.map(t => `<li>${esc(t)}<small>Mağaza bekleniyor</small></li>`).join('')}</ul></section></div>`,

hesap: () => `${ust(esc(S.uye.ad), esc(S.tel))}<div class="ic"><section>${satir('Telefon numaramı değiştir', 'Bakiyeniz yeni numaraya taşınır', 'data-do="telDegis"')}${satir('Geçmiş siparişimi ekle', S.uye.eslesti ? 'Eklendi' : `${puan(A.gecmisSiparis)} kazanın`, 'data-do="eslestir"')}${satir('İstek listem', `${S.favori.length} ürün`, 'data-do="istek"')}${satir('Mağazalar', A.magazalar.map(m => esc(m.ad)).join(', '), 'data-do="magaza"')}</section>
<section><h2>Bildirimler</h2>${onay('h-sip', 'Sipariş ve puan', 'Teslimat, kazanılan ve süresi yaklaşan puanlar', S.siparis)}${onay('h-kam', 'Kampanyalar', 'Yeni koleksiyon ve özel günler', S.kampanya)}</section>
<section class="blok"><h2>Arkadaş tavsiyesi</h2><p>${basarili()} başarılı tavsiye</p><button class="dug iki" data-go="tavsiye">Tavsiye ekranını aç</button></section>
<section>${satir('Hesabımı sil', '', 'data-do="sil"')}</section></div>`,

kasa: () => K.bitti ? `<div class="kasa">${ust('Satış tamamlandı', esc(A.magazalar[0].ad), 'ana')}<div class="ic"><dl class="ozet">${[['Satış tutarı', tl(K.tutar)], [`Kullanılan ${P}`, puan(K.kul)], [`Kazanılan ${P}`, puan(K.kaz)]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}<div class="top"><dt>Tahsil edilecek</dt><dd>${tl(K.tutar - K.kul)}</dd></div></dl><p class="not">Kazanılan ${P} müşterinin kartında “yolda” görünür, teslimat ve iade süresi bitince açılır.</p><button class="dug" data-go="kart">Müşterinin kartını gör</button><button class="dug iki" data-go="kasa">Yeni satış</button></div></div>`
  : `<div class="kasa">${ust('Kasa ekranı', 'Bu ekranı mağaza personeli kullanır.', 'ana')}<div class="ic"><section class="iki2"><div><small>Müşteri</small><h3>${esc(S.uye.ad)}</h3><small>${esc(A.seviyeler[seviyeNo()]?.ad || 'Yeni üye')}</small></div><div><small>Bakiye</small><h3>${puan(kullanilir())}</h3><small>Kodu okutuldu</small></div></section>
<label class="al" for="tutar">Satış tutarı (TL)<input type="text" id="tutar" class="tutar" inputmode="numeric" autocomplete="off" maxlength="9" value="${say(K.tutar)}"></label>
${onay('kullan', `Müşteri ${P} kullanacak`, sinirsiz ? 'Üst sınır yok, bakiyesi kadar kullanabilir' : `Tutarın en fazla ${yuzde(A.enFazlaKullanim)} kadarı`, K.kullan)}<dl class="ozet" id="ozet"></dl><button class="dug" data-do="satis" id="satis">Satışı tamamla</button></div></div>`
};
let K = { tutar: 60000, kullan: true };
const kasaHesap = () => { const sinirli = K.tutar < A.hosGeldinAltSinir ? S.uye.hosKalan : 0; K.kul = K.kullan ? Math.max(0, Math.min(Math.floor(K.tutar * A.enFazlaKullanim), kullanilir() - sinirli)) : 0; K.kaz = Math.round(K.tutar * A.alisverisOrani); return sinirli; };
const kasaCiz = () => { const s = kasaHesap(); $('#ozet').innerHTML = `<div><dt>Kullanılacak ${P}</dt><dd>${puan(K.kul)}</dd></div><div><dt>Kazanılacak ${P}</dt><dd>${puan(K.kaz)}</dd></div><div class="top"><dt>Tahsil edilecek</dt><dd>${tl(K.tutar - K.kul)}</dd></div>${s ? `<p class="kucuk">Hoş geldin hediyesi ${tl(A.hosGeldinAltSinir)} ve üzeri alışverişte geçer.</p>` : ''}`; $('#satis').disabled = K.tutar < 1; };
function sonuc() { const q = S.ara.toLocaleLowerCase('tr').trim(); let l = URUNLER.filter(u => (S.kat === 'Tümü' || (S.kat === 'İstek listem' ? S.favori.includes(u.id) : u.bolum === S.kat)) && `${u.ad} ${u.kat} ${u.bolum}`.toLocaleLowerCase('tr').includes(q)); if (S.sira !== 'one') l = [...l].sort((a, b) => (a.fiyat - b.fiyat) * (S.sira === 'art' ? 1 : -1)); return l.length ? `<div class="izgara">${l.map(urun).join('')}</div>` : `<p>${S.kat === 'İstek listem' && !q ? 'İstek listeniz boş. Ürünlerdeki kalbe dokunun.' : 'Bu aramaya uyan ürün yok. Başka bir ad veya bölüm deneyin.'}</p>`; }

const SEKME = [['ana', 'ev', 'Ana sayfa'], ['urunler', 'koltuk', 'Ürünler'], ['kart', 'qr', 'Kartım'], ['tavsiye', 'paylas', 'Tavsiye'], ['hesap', 'kisi', 'Hesabım']];
const ait = { urun: 'urunler', firsat: 'kart' }, acikEkran = ['karsilama', 'telefon', 'kod', 'izin'], misafirEkran = ['urunler', 'urun'];
const KAPI = { kart: ['Kartınız üyelikle açılır', `Kasada göstereceğiniz kod, ${P} bakiyeniz ve kart seviyeniz burada görünür.`], tavsiye: ['Tavsiye için üye olun', 'Üye olunca size özel bir tavsiye kodu verilir.'], hesap: ['Hesabınız yok', 'Ürünlere üye olmadan bakabilirsiniz. Puan kazanmak için üyelik gerekir.'] };
const kapi = () => { const [b, y] = KAPI[ait[S.v] || S.v] || KAPI.hesap; return `<div class="ic kapi">${MASKOT}<h1>${b}</h1><p>${y}</p><button class="dug" data-go="telefon">Üye olun</button><button class="dug iki" data-go="urunler">Ürünlere bakın</button>${satir('Mağazalar', A.magazalar.map(m => esc(m.ad)).join(', '), 'data-do="magaza"')}</div>`; };
const ciz = (koru) => { const y = ekran.scrollTop; if (!S.uye && (S.v === 'ana' || S.v === 'kasa')) S.v = 'karsilama';
  const kapali = !S.uye && !acikEkran.includes(S.v) && !misafirEkran.includes(S.v);
  ekran.innerHTML = kapali ? kapi() : V[S.v](); alt.hidden = acikEkran.includes(S.v) || S.v === 'kasa';
  alt.innerHTML = SEKME.map(([v, i, a]) => `<button data-go="${v}" class="${v === 'kart' ? 'orta' : ''}" ${(ait[S.v] || S.v) === v ? 'aria-current="page"' : ''}><span>${ik(i)}</span>${a}</button>`).join('');
  ekran.scrollTop = koru ? y : 0; if (S.v === 'kart' && !kapali) qrCiz(); if (S.v === 'kasa' && !K.bitti) kasaCiz(); kaydet(); };
const git = (v, id) => { if (id) S.id = id; if (v === 'kasa') K = { tutar: 60000, kullan: true }; S.v = v; ciz(); };

const SURE = 60; let sonKod = -1;
const qrCiz = () => { const e = $('#qr'); if (!e) return; const t = Math.floor(Date.now() / 1000), d = Math.floor(t / SURE), k = SURE - t % SURE; if (d !== sonKod || !e.firstChild) { e.innerHTML = kodCiz(d % 9973); sonKod = d; } $('#sure').style.width = k / SURE * 100 + '%'; $('#sureyazi').textContent = `Güvenlik için ${k} saniye sonra yenilenir. Örnek koddur.`; };
setInterval(qrCiz, 1000);

/* örtü ve bildirim */
let sonOdak, zaman;
const haber = t => { const b = $('#bildirim'); b.textContent = t; b.classList.add('ac'); clearTimeout(zaman); zaman = setTimeout(() => b.classList.remove('ac'), 3200); };
const ac = h => { $('#bildirim').classList.remove('ac'); if (ortu.hidden) sonOdak = document.activeElement; ortu.innerHTML = h; ortu.hidden = false; ekran.inert = alt.inert = $('#taslak').inert = true; ortu.querySelector('button,input')?.focus({ preventScroll: true }); };
const pano = (b, ic) => ac(`<div class="pano" role="dialog" aria-modal="true" aria-label="${b}"><div class="ust2"><h2>${b}</h2><button class="geri" data-do="kapat" aria-label="Kapat">${ik('kapat')}</button></div>${ic}</div>`);
const kapat = () => { ortu.hidden = true; ortu.innerHTML = ''; ekran.inert = alt.inert = $('#taslak').inert = false; sonOdak?.isConnected && sonOdak.focus({ preventScroll: true }); };
const kopyala = async t => { try { await navigator.clipboard.writeText(t); haber('Kopyalandı'); } catch { haber('Kopyalanamadı, metni seçip kopyalayabilirsiniz'); } };
const yukseldiMi = once => { const i = seviyeNo(); if (i <= once) return false; const s = A.seviyeler[i]; ac(`<div class="yuksel" role="dialog" aria-modal="true" aria-label="Yeni kart">${MASKOT}${kart(i)}<h1>${esc(s.ad)} karta geçtiniz</h1><p>Haklarınız: ${esc(s.ayricalik.join(', ').toLocaleLowerCase('tr'))}</p><button class="dug" data-do="kapat">Devam et</button></div>`); return true; };

const DO = {
  kapat, ornek() { ornek(); git('ana'); },
  menu() { pano('Taslak menüsü', `<p>Bu, onayınız için hazırlanmış bir örnektir. Üyeler ve hareketler gerçek değildir.</p><button class="dug" data-do="gorus">Görüşümü yaz</button><div>${satir('Kasa ekranını aç', 'Satış girin, puan kullandırın', 'data-do="ac" data-v="kasa"')}${S.uye && bekleyen() ? satir('Teslimat süresi bitti', `Yoldaki ${puan(bekleyen())} açılsın`, 'data-do="coz"') : ''}${satir('Arkadaşım alışveriş yaptı', 'Tavsiye puanını ve kart yükselmesini görün', 'data-do="arkadasMenu"')}${satir('Örnek üyeyle yeniden başla', '', 'data-do="ornek2"')}${satir('Üyelik adımlarını baştan gör', '', 'data-do="bastan"')}</div><div class="not"><b>Onay bekleyenler</b><br>Kulübün tam adı, tavsiye puanları ve yöntemi, kart koşulları, hediye ürünler ve fiyat listesi. Ekranlarda “Onay bekliyor” etiketiyle görünür.</div>`); },
  ac(d) { kapat(); if (!S.uye) ornek(); git(d.v); },
  ornek2() { kapat(); ornek(); git('ana'); haber('Örnek üye yeniden yüklendi'); },
  bastan() { kapat(); S.uye = null; git('karsilama'); },
  coz() { S.uye.hareketler.forEach(h => h.bekle = false); kapat(); git('kart'); haber('Yoldaki puan kullanıma açıldı'); },
  kalp(d) { S.favori = S.favori.includes(d.id) ? S.favori.filter(x => x !== d.id) : [...S.favori, d.id]; ciz(true); haber(S.favori.includes(d.id) ? 'İstek listenize eklendi' : 'İstek listenizden çıkarıldı'); },
  kat(d) { S.kat = d.k; ciz(true); }, sira(d) { S.sira = d.k; ciz(true); },
  istek() { S.kat = 'İstek listem'; S.ara = ''; git('urunler'); },
  kopya(d) { kopyala(d.t); },
  ziyaret() { S.uye.ziyaret = true; ekle('Mağaza ziyareti', A.magazaZiyareti); ciz(true); haber(`Hoş geldiniz, ${puan(A.magazaZiyareti)} kazandınız`); },
  magaza() { pano(A.magazalar.length > 1 ? 'Mağazalar' : esc(A.magazalar[0].ad), A.magazalar.map(m => `<div class="blok">${m.foto ? `<img class="magfoto" src="${m.foto}" alt="${esc(m.ad)}">` : ''}<dl class="tanim"><dt>Adres</dt><dd>${esc(m.adres)}</dd><dt>Telefon</dt><dd>${esc(m.telefon)}</dd><dt>Saatler</dt><dd>${esc(m.saat)}</dd></dl>${haritaDug(m, 'Haritada aç')}<button class="dug iki" data-do="kopya" data-t="${esc(m.adres)}">Adresi kopyala</button></div>`).join('') + '<small>Yeni mağaza ve bayiler açıldıkça bu listeye eklenir.</small>'); },
  paylas(d) { if (!S.uye) return git('tavsiye'); const t = mesaj(d.id); pano('Mesajınız hazır', `${d.id ? foto(URUNLER.find(u => u.id === d.id)).replace('<img', '<img class="magfoto"') : ''}<div class="mesaj">${esc(t)}</div><button class="dug" data-do="mesajKopya" data-id="${d.id || ''}">Mesajı kopyala</button><small>Gerçek uygulamada bu düğme telefonun paylaşım menüsünü açar, mesaj WhatsApp ile gönderilir.</small>`); },
  mesajKopya(d) { kopyala(mesaj(d.id)); },
  arkadas() { const a = S.uye.arkadaslar, b = a.find(x => !x.tamam), once = seviyeNo();
    if (!b) { const ad = ['Mehmet', 'Zeynep', 'Emre', 'Selin', 'Can', 'Derya'].find(n => !a.some(x => x.ad === n)) || `Arkadaş ${a.length + 1}`; a.unshift({ ad, tamam: false }); ekle(`${ad} üye oldu`, A.arkadasUye); ciz(true); return haber(`${ad} üye oldu, ${puan(A.arkadasUye)} kazandınız`); }
    b.tamam = true; ekle(`${b.ad} ilk alışverişini yaptı`, A.arkadasAlisveris); ciz(true); if (!yukseldiMi(once)) haber(`${b.ad} alışveriş yaptı, ${puan(A.arkadasAlisveris)} kazandınız`); },
  arkadasMenu() { kapat(); if (!S.uye) ornek(); git('tavsiye'); if (!S.uye.arkadaslar.some(x => !x.tamam)) DO.arkadas(); DO.arkadas(); },
  satis() { const once = seviyeNo(); kasaHesap(); if (K.kul) { ekle('Alışverişte kullanıldı', -K.kul); if (K.tutar >= A.hosGeldinAltSinir) S.uye.hosKalan = Math.max(0, S.uye.hosKalan - K.kul); } ekle(`${tl(K.tutar)} alışveriş`, K.kaz, true); S.uye.harcama += K.tutar; K.bitti = true; ciz(); yukseldiMi(once); },
  telDegis() { pano('Yeni telefon numaranız', `<form class="blok" data-form="telDegis"><label class="al" for="y-tel">Telefon<input type="tel" id="y-tel" autocomplete="off" placeholder="0555 555 04 56"></label><p class="hata" id="hata2"></p><button class="dug">Numarayı güncelle</button><small>Gerçek uygulamada eski ve yeni numara SMS koduyla doğrulanır.</small></form>`); },
  eslestir() { if (S.uye.eslesti) return haber('Geçmiş siparişiniz zaten ekli'); pano('Geçmiş siparişinizi ekleyin', `<form class="blok" data-form="eslestir"><label class="al" for="y-sip">Sipariş veya fatura numarası<input type="text" id="y-sip" autocomplete="off" value="ORNEK-1024" maxlength="20"></label><button class="dug">Siparişi bul</button><small>Sipariş mağaza kaydında bulunursa ${puan(A.gecmisSiparis)} eklenir. Bu örnekte her numara bulunur.</small></form>`); },
  sil() { pano('Hesabınız silinsin mi?', `<p>${puan(kullanilir())} bakiyeniz ve kartınız da silinir, geri alınamaz.</p><button class="dug sil" data-do="silEvet">Hesabımı sil</button><button class="dug iki" data-do="kapat">Vazgeç</button>`); },
  silEvet() { kapat(); S.uye = null; git('karsilama'); haber('Hesap silindi'); },
  gorus() { pano('Görüşünüz', `<p>Her başlığı işaretleyin, sonra metni kopyalayıp WhatsApp ile gönderin.</p><div>${A.gorusBasliklari.map((b, i) => `<div class="goru" role="group" aria-label="${esc(b)}"><b>${esc(b)}</b><div>${['Uygun', 'Değişsin'].map(d => `<button class="cip" data-do="oy" data-i="${i}" data-d="${d}" aria-pressed="${S.gorus[b] === d}">${d}</button>`).join('')}</div></div>`).join('')}</div><label class="al" for="g-not">Neler değişsin?<textarea id="g-not" placeholder="Örneğin: tavsiye puanı farklı olsun">${esc(S.gorusNot)}</textarea></label><button class="dug" data-do="gorusKopya">Görüşümü kopyala</button><textarea id="g-metin" readonly hidden aria-label="Görüş metni"></textarea>`); },
  oy(d, e) { S.gorus[A.gorusBasliklari[d.i]] = d.d; for (const b of e.parentNode.children) b.setAttribute('aria-pressed', b === e); kaydet(); },
  gorusKopya() { const t = `${A.uygulama} örneği, görüşlerim\n` + A.gorusBasliklari.map(b => `${b}: ${S.gorus[b] || 'işaretlenmedi'}`).join('\n') + `\nNot: ${S.gorusNot.trim() || 'yok'}`; const m = $('#g-metin'); m.value = t; m.hidden = false; m.style.height = '220px'; kopyala(t); }
};
const mesaj = id => { const u = URUNLER.find(x => x.id === id); return `${u ? `${A.firma} mağazasındaki ${u.ad} ${u.kat} tam sana göre.` : `Evim için ${A.firma} ile alışveriş yaptım, sana da tavsiye ederim.`}\n${A.uygulama} uygulamasına üye olurken ${S.uye.kod} kodunu yaz, ${puan(A.hosGeldin + A.arkadasUye)} kazan. 1 ${P} = 1 TL.`; };

const telGecerli = t => /^0?5\d{9}$/.test(t.replace(/\D/g, ''));
const FORM = {
  telefon() { const ad = $('#f-ad').value.trim(), t = $('#f-tel').value.trim(); if (!ad) return 'Adınızı yazın.'; if (!telGecerli(t)) return 'Telefonu 05 ile başlayan 11 hane olarak yazın.'; yeni = { ad, davet: $('#f-davet').value.trim() }; S.tel = t; git('kod'); },
  kod() { if (!/^\d{4}$/.test($('#f-kod').value)) return 'Kod 4 rakamdan oluşur.'; git('izin'); },
  izin() { if (!$('#f-sart').checked) return 'Devam etmek için üyelik sözleşmesini kabul edin.'; S.siparis = $('#f-sip').checked; S.kampanya = $('#f-kam').checked; S.uye = uyeAc({ ad: yeni.ad, hosKalan: A.hosGeldin }); ekle('Hoş geldin hediyesi', A.hosGeldin); if (yeni.davet) ekle('Arkadaş tavsiyesiyle üyelik', A.arkadasUye); git('ana'); haber(`Aramıza hoş geldiniz, ${puan(kullanilir())} hesabınızda`); },
  telDegis() { const t = $('#y-tel').value.trim(); if (!telGecerli(t)) return 'Telefonu 05 ile başlayan 11 hane olarak yazın.'; S.tel = t; kapat(); ciz(true); haber('Numaranız güncellendi, bakiyeniz aynı'); },
  eslestir() { S.uye.eslesti = true; ekle('Geçmiş sipariş eklendi', A.gecmisSiparis); kapat(); ciz(true); haber(`${puan(A.gecmisSiparis)} kazandınız`); }
};
let yeni = { ad: 'Ayşe', davet: '' };

document.addEventListener('click', e => { if (e.target === ortu) return kapat(); const b = e.target.closest('[data-go],[data-do]'); if (!b || b.disabled) return; if (b.dataset.go) { if (!ortu.hidden) kapat(); if (!S.uye && b.closest('#yan') && ![...acikEkran, ...misafirEkran].includes(b.dataset.go)) ornek(); if (b.dataset.go === 'karsilama') S.uye = null; git(b.dataset.go, b.dataset.id); } else DO[b.dataset.do](b.dataset, b); });
document.addEventListener('submit', e => { e.preventDefault(); const h = FORM[e.target.dataset.form](); if (h) e.target.querySelector('.hata').textContent = h; });
document.addEventListener('input', e => { const t = e.target;
  if (t.id === 'ara') { S.ara = t.value; $('#sonuc').innerHTML = sonuc(); kaydet(); }
  if (t.id === 'g-not') { S.gorusNot = t.value; kaydet(); }
  if (t.id === 'tutar') { K.tutar = +t.value.replace(/\D/g, '') || 0; t.value = K.tutar ? say(K.tutar) : ''; kasaCiz(); }
  if (t.id === 'kullan') { K.kullan = t.checked; kasaCiz(); }
  if (t.id === 'h-sip') { S.siparis = t.checked; kaydet(); } if (t.id === 'h-kam') { S.kampanya = t.checked; kaydet(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !ortu.hidden) kapat(); });

$('#yan').innerHTML = `${MARKA}<h1>Uygulamayı deneyin, görüşünüzü yazın</h1><p>${esc(A.firma)} için hazırlanan ilk sürüm taslağı. Telefondaki her düğme çalışır; ekranlara buradan da geçebilirsiniz.</p><ul>${[['karsilama', 'Açılış ve üyelik'], ['ana', 'Ana sayfa'], ['urunler', 'Ürünler'], ['kart', 'Kart ve kasa kodu'], ['tavsiye', 'Tavsiye'], ['firsat', 'Fırsatlar'], ['hesap', 'Hesabım'], ['kasa', 'Kasa ekranı']].map(([v, a]) => `<li><button data-go="${v}">${a}</button></li>`).join('')}</ul><button class="dug" data-do="gorus">Görüşümü yaz</button>`;
// Önceki örnekte yazılan görüşler korunur, eski puan hareketleri alınmaz.
const kayit = () => { const y = localStorage.getItem('ari-carsi-ornek-3'); if (y) return JSON.parse(y); const { gorus = {}, gorusNot = '' } = JSON.parse(localStorage.getItem('ari-carsi-ornek-2') || '{}'); return { gorus, gorusNot }; };
const basla = d => { try { S = { ...bos(), ...(d?.v ? d : kayit()) }; } catch { S = bos(); } if (S.v === 'kod' || S.v === 'izin') S.v = 'telefon'; ciz(); };
const hot = window.claude?.hot; hot?.snapshot?.(() => S); if (hot?.ready) hot.ready(basla); else basla(hot?.data);
}
