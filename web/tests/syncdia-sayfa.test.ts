// SyncDia gizlilik ve veri silme sayfaları (/syncdia, /en/syncdia): adresler, yönlendirmeler, bağlantılar ve
// ilk sürümün gerçeğine aykırı vaatlerin geri gelmemesi. Metin kaynağı: hukuk/2026-12-05-syncdia-gizlilik-silme-taslak.md.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const WEB = process.cwd();
const oku = (...p: string[]) => fs.readFileSync(path.join(WEB, ...p), "utf8");
const APP = path.join("src", "app");

const sayfalar = ["privacy", "delete-account"].flatMap((s) => [
  { yol: `/syncdia/${s}`, dil: "tr", metin: oku(APP, "(tr)", "syncdia", s, "page.tsx") },
  { yol: `/en/syncdia/${s}`, dil: "en", metin: oku(APP, "(en)", "en", "syncdia", s, "page.tsx") },
]);

const yasak = [
  /uçtan uca/i, /end-to-end/i, /zero-knowledge/i, /sıfır bilgi/i, /askeri/i, /military/i, /eşitleme/i, /senkroniz/i, /\bsync(?!dia)/i,
  /Wear OS/i, /akıllı saat/i, /smartwatch/i, /Hesabı Sil/i, /7 iş günü/i, /7 business days/i, /Firebase/i, /\[Y/, /\[K\]/, /yayın günü|publication date/i, /Yasal Döküman/i,
];

for (const s of sayfalar) {
  test(`syncdia ${s.yol}: eski vaat, iç etiket ve yer tutucu yok; firma sabitten gelir`, () => {
    for (const r of yasak) assert.ok(!r.test(s.metin), `${s.yol}: ${r} bulundu`);
    assert.ok(s.metin.includes("{COMPANY.email}"));
    assert.ok(!s.metin.includes("destek@ostlertech.com"), "adres elle yazılmaz");
  });
}

test("syncdia gizlilik: henüz yayında değil satırı, tıbbi uyarı ve 10 bölüm (TR+EN)", () => {
  const [tr, en] = ["tr", "en"].map((d) => sayfalar.find((s) => s.dil === d && s.yol.endsWith("privacy"))!.metin);
  assert.ok(tr.includes("SyncDia henüz Google Play&apos;de yayında değildir; bu metin ilk sürüm içindir."));
  assert.ok(en.includes("SyncDia is not yet available on Google Play; this text applies to the first release."));
  const [trSil, enSil] = ["tr", "en"].map((d) => sayfalar.find((s) => s.dil === d && s.yol.endsWith("delete-account"))!.metin);
  assert.ok(trSil.includes("SyncDia henüz Google Play&apos;de yayında değildir."));
  assert.ok(enSil.includes("SyncDia is not yet available on Google Play."));
  assert.ok(tr.includes("SyncDia tıbbi cihaz değildir."));
  assert.ok(en.includes("SyncDia is not a medical device."));
  // En küçük yaş: Yasin kararı 5 Aralık 2026.
  assert.ok(tr.includes("SyncDia 9 yaş ve üzeri kullanıcılar içindir. Daha küçük çocuklar için uygulamayı velisi kullanmalıdır."));
  assert.ok(en.includes("SyncDia is intended for users aged 9 and over. For younger children, a parent or guardian should use the app."));
  for (const m of [tr, en]) assert.deepEqual([...m.matchAll(/<Bolum no="(\d\d)"/g)].map((x) => x[1]), ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"]);
});

test("syncdia: eski adresler kalıcı ve doğrudan yeni adrese yönlenir; eski rota dosyası kalmadı", async () => {
  const { default: cfg } = await import("../next.config.ts");
  const r = await cfg.redirects!();
  for (const s of ["privacy", "delete-account"]) {
    const x = r.filter((y) => y.source === `/diasync/${s}`);
    assert.equal(x.length, 1);
    assert.equal(x[0].destination, `/syncdia/${s}`);
    assert.equal((x[0] as { permanent?: boolean }).permanent, true);
  }
  assert.ok(!fs.existsSync(path.join(WEB, APP, "(tr)", "diasync")));
});

test("syncdia: TR/EN eşleşme tablosu, alt bilgiler ve site haritası yeni adreslerde", () => {
  const navbar = oku("src", "components", "Navbar.tsx");
  const xml = oku("public", "sitemap.xml");
  for (const s of ["privacy", "delete-account"]) {
    assert.ok(navbar.includes(`"/syncdia/${s}": "/en/syncdia/${s}"`));
    assert.ok(xml.includes(`/syncdia/${s}</loc>`) && xml.includes(`/en/syncdia/${s}</loc>`));
  }
  assert.ok(oku("src", "components", "Footer.tsx").includes('href: "/syncdia/privacy"'));
  assert.ok(oku("src", "components", "EnShell.tsx").includes('href: "/en/syncdia/privacy"'));
  for (const f of [["src", "components", "Footer.tsx"], ["src", "components", "EnShell.tsx"], ["src", "components", "Navbar.tsx"], ["public", "sitemap.xml"]]) {
    assert.ok(!/\/diasync\//.test(oku(...f)), f.join("/"));
  }
});

test("syncdia ürün kartı (TR+EN): saat, eşitleme, anlık takip, iOS/macOS vaadi yok", () => {
  const urunler = oku("src", "lib", "urunler.ts");
  const kart = urunler.slice(urunler.indexOf('id: "diasync"'), urunler.indexOf('id: "cornertab"'));
  assert.ok(kart.length > 200);
  for (const r of [/Wear/i, /akıllı saat/i, /smartwatch/i, /senkroniz/i, /\bsync(?!dia)/i, /anlık/i, /real time/i, /iOS|macOS/, /güvenli/i, /secure/i, /alarm/i, /tahmin|predict/i, /yapay zek|\bAI\b/i]) {
    assert.ok(!r.test(kart), `kart: ${r}`);
  }
});

test("syncdia: yazı tipinin (c) -> © bağlı harfi yasal metinde kapalı", () => {
  assert.ok(oku("src", "components", "SyncDiaSayfa.tsx").includes("[font-variant-ligatures:none]"));
});
