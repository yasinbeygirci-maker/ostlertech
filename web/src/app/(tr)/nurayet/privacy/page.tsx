import type { Metadata } from "next";
import LegalPage, { H2, List } from "@/components/LegalPage";
import { COMPANY } from "@/lib/site";

// Kaynak: NurAyet deposu docs/gizlilik-taslak.md (1 Aralık 2026 kodu). İngilizcesi /en/nurayet/privacy; biri değişirse diğeri de.
export const metadata: Metadata = {
  title: "Kur'anı Kerim Vakit Hatim Gizlilik Politikası",
  description: "Kur'anı Kerim Vakit Hatim: hesap yok, internet izni yok, reklam ve analitik yok; kayıtlarınız yalnız cihazınızda kalır.",
  alternates: { canonical: "/nurayet/privacy", languages: { tr: "/nurayet/privacy", en: "/en/nurayet/privacy" } },
};

export default function NurAyetPrivacyPage() {
  return (
    <LegalPage eyebrow="Kur'anı Kerim Vakit Hatim" title="Kur'anı Kerim Vakit Hatim Gizlilik Politikası" updatedOn="1 Aralık 2026" altLink={{ href: "/en/nurayet/privacy", label: "English" }} buyuk>
      <p>
        Bu politika, Kur&apos;anı Kerim Vakit Hatim mobil uygulamasının (“Uygulama”) hangi bilgiyi nerede tuttuğunu anlatır. 6698 sayılı Kişisel Verilerin
        Korunması Kanunu (KVKK) kapsamında aydınlatma metni, AB Genel Veri Koruma Tüzüğü (GDPR) kapsamında da bilgilendirme
        niteliğindedir.
      </p>
      <p>
        Uygulamayı {COMPANY.legalName} – {COMPANY.tradeName} (şahıs işletmesi) geliştirir. Adres: {COMPANY.address}. İletişim:{" "}
        {COMPANY.email}
      </p>

      <H2>Kısaca</H2>
      <List>
        <li>Hesap ve giriş yoktur.</li>
        <li>Uygulama internet izni istemez; bize veri göndermez.</li>
        <li>Reklam, analitik ya da çökme raporu aracı yoktur.</li>
      </List>

      <H2>Cihazınızda kalan veriler</H2>
      <p>
        Kaldığınız yer, yer imleriniz, hatim kaydınız, dualarınız, zikir sayılarınız, eklediğiniz zikirler, seçtiğiniz il, ilçe ya da şehir (ülkesiyle),
        vakit bildirimi seçimleriniz ve ayarlarınız yalnız cihazınızda saklanır. Uygulama verisi Google hesabı yedeğine alınmaz.
        Uygulamayı silerseniz ya da uygulama verisini temizlerseniz bunlar silinir.
      </p>

      <H2>Konum (isteğe bağlı)</H2>
      <p>
        Yaklaşık konum izni yalnız kıble ve namaz vakitleri ekranlarında, siz istediğinizde sorulur. Koordinat saklanmaz ve Uygulama
        tarafından cihazdan dışarı gönderilmez. Namaz vakitleri ekranında konumunuzdan bulunan ilin ya da şehrin adı (yurt dışındaysa
        ülkesiyle birlikte) saklanır. İzin vermeden de il, ilçe ya da şehri listeden seçebilirsiniz.
      </p>

      <H2>Diğer izinler</H2>
      <p>
        Bildirim (vakit ve hatim hatırlatması), alarm (vakit bildiriminin zamanında gelmesi) ve cihaz yeniden başlayınca alarmların
        yeniden kurulması.
      </p>

      <H2>Paylaşma ve bağlantılar</H2>
      <p>
        Bir ayeti paylaşırsanız seçtiğiniz uygulamaya yalnız o metin verilir. Dış bağlantılar tarayıcınızda açılır; açılan sitenin
        kendi gizlilik kuralları geçerlidir.
      </p>

      <H2>Bize yazarsanız</H2>
      <p>
        E-posta adresinizi ve yazdıklarınızı yalnız yanıtlamak için kullanırız. Verilerinize ilişkin KVKK’nın 11. maddesindeki ve
        GDPR’daki haklarınızı aynı adresten kullanabilirsiniz.
      </p>
    </LegalPage>
  );
}
