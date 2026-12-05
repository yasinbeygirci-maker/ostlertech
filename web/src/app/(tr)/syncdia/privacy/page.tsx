import { Baglanti, Bolum, Kalin, Liste, SyncDiaGizlilikDuzeni, syncDiaMeta } from "@/components/SyncDiaSayfa";
import { COMPANY } from "@/lib/site";

// Kaynak: OstlerTech/hukuk/2026-12-05-syncdia-gizlilik-silme-taslak.md §3 (metin değiştirilmez). İngilizcesi /en/syncdia/privacy.
export const metadata = syncDiaMeta({
  lang: "tr",
  sayfa: "privacy",
  title: "SyncDia Gizlilik Politikası",
  description: "SyncDia gizlilik politikası: telefonunuzda saklanan veriler, telefondan dışarı çıkanlar ve veri silme.",
});

export default function SyncDiaPrivacyPage() {
  return (
    <SyncDiaGizlilikDuzeni
      lang="tr"
      giris={
        <>
          <p>
            Bu politika <Kalin>SyncDia</Kalin> Android uygulaması (geliştirici: <Kalin>OstlerTech</Kalin>) içindir. Veri sorumlusu:{" "}
            {COMPANY.legalName} ({COMPANY.tradeName}), {COMPANY.address}, Türkiye. İletişim: <Baglanti href={`mailto:${COMPANY.email}`}>{COMPANY.email}</Baglanti>.
          </p>
          <p>SyncDia bir diyabet günlüğüdür. Uygulamada hesap ve giriş yoktur. Uygulama sağlık kayıtlarınızı bize göndermez; bu kayıtlar sunucularımızda tutulmaz. Uygulamada reklam yoktur.</p>
          <p className="rounded-xl border border-primary/30 bg-primary/10 p-4 text-white">SyncDia henüz Google Play&apos;de yayında değildir; bu metin ilk sürüm içindir.</p>
        </>
      }
    >
      <Bolum no="01" title="Toplanan Bilgiler">
        <p>Aşağıdaki bilgileri siz girersiniz ve telefonunuzda saklanır:</p>
        <Liste>
          <li><Kalin>Sağlık Kayıtları:</Kalin> şeker ölçümleri, öğün ve karbonhidrat, insülin ve egzersiz kayıtları ile notlarınız.</li>
          <li><Kalin>Profil Bilgileri:</Kalin> isteğe bağlı ad ya da takma ad, doğum tarihi, kilo ve diyabet tipi.</li>
          <li><Kalin>Ayarlar:</Kalin> ölçü birimi, dil, biyometrik kilit tercihi ve benzeri uygulama tercihleri.</li>
          <li><Kalin>Raporlar:</Kalin> sizin oluşturduğunuz PDF raporları.</li>
        </Liste>
        <p>SyncDia bu kayıtları bize göndermez.</p>
      </Bolum>

      <Bolum no="02" title="Veri Güvenliği">
        <div className="p-6 md:p-8 bg-primary/5 border border-primary/10 rounded-[2rem]">
          <Liste>
            <li>Kayıt veritabanı telefonunuzda şifrelenir (SQLCipher); veritabanı anahtarı Android Keystore ile korunur.</li>
            <li>Profil bilgileri, ayarlar ve ana ekran bileşeninde gösterilen son ölçümler uygulamanın telefondaki özel alanında tutulur; bunlara veritabanı şifrelemesi uygulanmaz.</li>
            <li>SyncDia verileri Android yedeğine ve cihazdan cihaza aktarıma dahil edilmez. Telefon değiştirdiğinizde kayıtlar yeni telefona geçmez.</li>
            <li>Ana ekran bileşenini eklerseniz son şeker değeriniz telefonunuzun ana ekranında görünür.</li>
            <li>Biyometrik kilit isteğe bağlıdır. Açmazsanız, kilidi açık telefonunuzu kullanan biri kayıtlarınızı görebilir.</li>
            <li>Uygulamada kendi analiz ya da çökme raporu aracımız yoktur. Reklam kimliği kullanılmaz. Verileriniz satılmaz.</li>
          </Liste>
        </div>
      </Bolum>

      <Bolum no="03" title="Telefonunuzdan Dışarı Çıkan Veriler">
        <p>
          <Kalin>Barkod araması (Open Food Facts).</Kalin> Paketli bir ürünün barkodunu taradığınızda, karbonhidrat bilgisini almak için barkod numarası Open Food Facts
          derneğine (Fransa) gönderilir. İstekle birlikte telefonunuzun IP adresi ve uygulamanın adı ile sürümü de ulaşır. Sağlık kayıtlarınız, profil bilgileriniz ve adınız
          gönderilmez. Open Food Facts&apos;in gizlilik politikası, IP adresi içeren ziyaret kayıtlarının güvenlik ve teknik amaçlarla 3 yıl saklandığını belirtir:{" "}
          <Baglanti href="https://world.openfoodfacts.org/privacy" />. Barkod taramazsanız bu istek yapılmaz.
        </p>
        <p>
          <Kalin>Barkod tarayıcı (Google ML Kit).</Kalin> Barkod, Google&apos;ın kod tarayıcısıyla okunur. Google&apos;ın açıklamasına göre ML Kit; cihaz bilgisi (üretici,
          model, işletim sistemi sürümü gibi), uygulama bilgisi, cihaz ya da diğer kimlikler, performans ölçümleri, kullanılan ayar, girdi ve çıktı boyutu, özellik sürümü, olay
          türü ve hata kodlarını teşhis ve kullanım analizi için toplar. Google bu verilerin aktarım sırasında şifrelendiğini (HTTPS) ve üçüncü taraflara aktarılmadığını
          belirtir: <Baglanti href="https://developers.google.com/ml-kit/android-data-disclosure" />
        </p>
        <p>
          <Kalin>Yazı tipi.</Kalin> Uygulamadaki bir yazı tipi telefonunuzdaki Google Play hizmetlerinden istenir; Google Play hizmetleri bunu internetten indirebilir. Bu
          istekte kayıtlarınız yer almaz.
        </p>
        <p>
          <Kalin>Sizin gönderdikleriniz.</Kalin> PDF raporunu paylaştığınızda telefonunuzun paylaşım ekranı açılır. SOS düğmesini kullandığınızda, son şeker değerinizi içeren
          hazır bir mesaj, mesajlaşma uygulamanızda açılır. Alıcıyı siz seçersiniz ve gönderimi siz yaparsınız. Gönderilen rapor ve mesaj alıcıda ve kullandığınız uygulamada kalır.
        </p>
        <p>
          <Kalin>Destek yazışmaları.</Kalin> Bize e-posta yazarsanız e-posta adresiniz ve mesajınız size yanıt vermek için işlenir.{" "}
          <Baglanti href={`mailto:${COMPANY.email}`}>{COMPANY.email}</Baglanti> adresine gelen e-postalar Cloudflare, Inc. (ABD) üzerinden posta kutumuza (Google&apos;ın Gmail hizmeti) iletilir. Lütfen
          e-postanıza sağlık bilginizi eklemeyin.
        </p>
      </Bolum>

      <Bolum no="04" title="İzinler ve Health Connect">
        <Liste>
          <li>
            İzin verirseniz SyncDia şeker ölçümlerinizi, öğün karbonhidratınızı ve egzersizinizi telefonunuzdaki Health Connect&apos;e <Kalin>yazar</Kalin>; Health
            Connect&apos;ten veri <Kalin>okumaz</Kalin>. İzinleri ve yazılan kayıtları Health Connect ayarlarından yönetebilirsiniz.
          </li>
          <li>İnternet ve ağ durumu izinleri bulunur; barkod araması internet gerektirir.</li>
          <li>Bildirim izni telefonda üretilen uygulama bildirimleri içindir. Bu sürüm şeker alarmı vermez.</li>
          <li>Biyometrik izin isteğe bağlı kilit içindir; parmak izi ya da yüz verinizi uygulama almaz, doğrulamayı telefonunuz yapar.</li>
          <li>Uygulama kamera, konum, mikrofon, SMS ve Bluetooth izni istemez.</li>
        </Liste>
      </Bolum>

      <Bolum no="05" title="Saklama ve Silme">
        <Liste>
          <li>Telefondaki veriler siz silene ya da uygulamayı kaldırana kadar telefonda kalır.</li>
          <li>
            Uygulamadan silmek için: <Kalin>Ayarlar &gt; Tüm verilerimi sil &gt; EVET, HEPSİNİ SİL.</Kalin> Telefondaki SyncDia kayıtları, ayarları ve uygulama içinde duran
            raporlar silinir, uygulama kapanır. Bu işlem geri alınamaz.
          </li>
          <li>Oluşturulan PDF raporları uygulamanın geçici klasöründe durur; yeni bir rapor oluşturduğunuzda bir günden eski olanlar silinir.</li>
          <li>Silinmeyenler: Health Connect&apos;e yazılmış kayıtlar (Health Connect ayarlarından silebilirsiniz), paylaştığınız raporlar ve mesajlar, Open Food Facts&apos;in ve Google&apos;ın kendi kayıtları.</li>
          <li>Destek yazışmaları konu kapandıktan sonra 1 yıl saklanır.</li>
          <li>Ayrıntı: <Baglanti href="https://www.ostlertech.com/syncdia/delete-account" /></li>
        </Liste>
      </Bolum>

      <Bolum no="06" title="Hukuki Sebep ve Yurt Dışına Aktarım">
        <p>
          Barkod araması ve barkod okuma, istediğiniz ürün bilgisini getirmek için; destek yazışmaları, talebinizi yanıtlamak için gereklidir. Bu işlemelerde dayanak, 6698
          sayılı Kanun&apos;un 5. maddesinin 2. fıkrasının (c) bendidir (bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması). Veriler elektronik ortamda,
          uygulama ve e-posta yoluyla toplanır.
        </p>
        <p><Kalin>Verileriniz yurt dışına gider:</Kalin> barkod numarası ve IP adresiniz Fransa&apos;daki Open Food Facts&apos;e, barkod tarayıcı verileri Google&apos;a gider; destek e-postaları ABD merkezli Cloudflare üzerinden iletilir ve Google&apos;ın e-posta hizmetinde saklanır.</p>
      </Bolum>

      <Bolum no="07" title="Haklarınız">
        <p>
          6698 sayılı Kanun&apos;un 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi isteme, amacını öğrenme, yurt içinde ve yurt dışında
          aktarıldığı üçüncü kişileri bilme, düzeltme ve silme isteme, bu işlemlerin aktarılan kişilere bildirilmesini isteme, münhasıran otomatik analizle aleyhinize çıkan
          sonuca itiraz etme ve zararınızın giderilmesini isteme haklarınız vardır. Başvuru: <Baglanti href={`mailto:${COMPANY.email}`}>{COMPANY.email}</Baglanti>.
          Başvurunuzu en geç 30 gün içinde yanıtlarız. Uygulamadaki sağlık kayıtlarınız bizde bulunmadığı için bunları telefonunuzda kendiniz görebilirsiniz. Bu sürümde kayıtlar tek tek düzeltilemez ve silinemez; Ayarlar &gt; Tüm verilerimi sil seçeneğiyle hepsini silebilirsiniz.
        </p>
      </Bolum>

      <Bolum no="08" title="Çocuklar">
        <p>
          SyncDia 9 yaş ve üzeri kullanıcılar içindir. Daha küçük çocuklar için uygulamayı velisi kullanmalıdır. SyncDia hesap, e-posta ya da konum istemez ve reklam göstermez; ad alanı isteğe bağlıdır. Çocuğun telefonunda girilen kayıtlar da o telefonda saklanır; yukarıda
          sayılan dışarı çıkan veriler çocuk kullandığında da geçerlidir. Çocuklar uygulamayı velilerinin bilgisi ve gözetiminde kullanmalıdır.
        </p>
      </Bolum>

      <Bolum no="09" title="Tıbbi Uyarı">
        <p>
          SyncDia tıbbi cihaz değildir. Hiçbir hastalığı ya da sağlık durumunu teşhis etmez, tedavi etmez, iyileştirmez ya da önlemez. İnsülin dozu hesaplamaz ve önermez.
          Bu sürüm şeker alarmı vermez ve ileriye dönük şeker tahmini göstermez. Ölçüm cihazınızın ya da sensörünüzün yerini tutmaz. Tıbbi tavsiye, teşhis ve tedavi için bir
          sağlık uzmanına danışın. Acil durumda 112&apos;yi arayın.
        </p>
      </Bolum>

      <Bolum no="10" title="Değişiklikler">
        <p>Bu politika değişirse bu sayfada güncellenir ve güncelleme tarihi değiştirilir.</p>
      </Bolum>
    </SyncDiaGizlilikDuzeni>
  );
}
