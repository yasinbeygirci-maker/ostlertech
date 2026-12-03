// SyncPass gizlilik sayfası: acil durum kiti, seyahat modu, ana şifre değişimi (Zeynep 2026-12-03, Android 4.5.33 / Masaüstü 1.4.23).
// Eski "Acil durum erişimi" 4.5.21-22'de kaldırıldı; kit dosyası + anahtar ana şifre olmadan okunur; şifre değişince bulut yedeği
// bir sonraki yazan senkrona kadar eski şifreyle kalır. Metin bunları mutlak cümlelerle inkâr etmemeli.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const yol = path.join(process.cwd(), "src", "app", "(tr)", "syncpass", "privacy", "page.tsx");
const metin = fs.readFileSync(yol, "utf8");
const trBolum = metin.slice(metin.indexOf('id="tr"'), metin.indexOf('id="en"'));
const enBolum = metin.slice(metin.indexOf('id="en"'));

test("syncpass/privacy: kaldırılan acil durum erişimini çalışıyor gibi anlatan ve mutlak kurtarılamaz/yalnız ana şifre cümleleri yok", () => {
  for (const re of [
    /Acil durum erişimi bu sürümde/,
    /yalnızca telefonunuzda, uygulamanın özel alanında saklanır/,
    /yalnızca ana şifrenizle çözülebilir/,
    /Ana şifrenizi unutursanız verileriniz/,
    /In this version, emergency access/,
    /can only be decrypted with your master password/,
    /If you forget your master password, your data cannot be recovered/,
  ]) assert.doesNotMatch(metin, re, String(re));
});

test("syncpass/privacy TR: acil durum kiti, kit dosyasının saklanması, seyahat modu ve şifre değişimi anlatılıyor", () => {
  assert.match(trBolum, /title="Acil durum kiti"/);
  assert.match(trBolum, /ana şifreniz olmadan kitteki kayıtları okuyabilir/);
  assert.match(trBolum, /PDF olarak kaydet/);
  assert.match(trBolum, /Kasayı sıfırlamak ya da uygulamayı kaldırmak onları silmez/);
  assert.match(trBolum, /Seyahat modunu açarsanız seçtiğiniz kayıtlar yalnızca o cihazdan silinir/);
  assert.match(trBolum, /eski ana şifrenizle açılabilir kalır/);
  assert.match(trBolum, /kurtarma anahtarınızı da kaybederseniz/);
});

test("syncpass/privacy EN: emergency kit, kit file retention, travel mode and password change are described", () => {
  assert.match(enBolum, /title="Emergency kit"/);
  assert.match(enBolum, /read the items in the kit without your master password/);
  assert.match(enBolum, /Save as PDF/);
  assert.match(enBolum, /Resetting the vault or uninstalling the app does not delete them/);
  assert.match(enBolum, /If you turn on travel mode, the items you select are deleted from that device only/);
  assert.match(enBolum, /can still be opened with your old master password/);
  assert.match(enBolum, /lose both your master password and your recovery key/);
});
