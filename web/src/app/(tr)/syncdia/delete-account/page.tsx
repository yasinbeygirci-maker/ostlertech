import { Baglanti, Kalin, Kutu, Liste, SyncDiaSilmeDuzeni, syncDiaMeta } from "@/components/SyncDiaSayfa";
import { COMPANY } from "@/lib/site";

// Kaynak: OstlerTech/hukuk/2026-12-05-syncdia-gizlilik-silme-taslak.md §4 (metin değiştirilmez). İngilizcesi /en/syncdia/delete-account.
const BASLIK = "SyncDia - Hesap ve Veri Silme Talebi";

export const metadata = syncDiaMeta({
  lang: "tr",
  sayfa: "delete",
  title: BASLIK,
  description: "SyncDia verilerinizi silme adımları, silinen ve kalan veriler, destek bilgisi.",
});

export default function SyncDiaDeleteAccountPage() {
  return (
    <SyncDiaSilmeDuzeni lang="tr" title={BASLIK}>
      <p>Bu sayfa <Kalin>SyncDia</Kalin> Android uygulaması (geliştirici: <Kalin>OstlerTech</Kalin>) içindir. SyncDia henüz Google Play&apos;de yayında değildir.</p>

      <Kutu title="Verilerinizi Nasıl Silebilirsiniz?">
        <p>SyncDia&apos;da hesap açılmaz; bu nedenle silinecek bir hesap da yoktur. Sağlık kayıtlarınız ve profil bilgileriniz telefonunuzda saklanır.</p>
        <ol className="list-decimal pl-6 space-y-2 marker:text-primary">
          <li><Kalin>Uygulama üzerinden:</Kalin> SyncDia&apos;yı açın.</li>
          <li><Kalin>Ayarlar</Kalin> ekranında <Kalin>Tüm verilerimi sil</Kalin> seçeneğine dokunun.</li>
          <li><Kalin>EVET, HEPSİNİ SİL</Kalin> düğmesiyle onaylayın. Veriler silinir ve uygulama kapanır. İşlem geri alınamaz.</li>
        </ol>
        <p>Uygulamayı açamıyorsanız onu telefonunuzdan kaldırmanız da telefondaki SyncDia verilerini siler.</p>
      </Kutu>

      <Kutu title="Veri Silme Prosedürü ve Süresi">
        <Liste>
          <li><Kalin>Silinenler (hemen):</Kalin> telefondaki şeker, öğün, insülin ve egzersiz kayıtları, notlar, profil bilgileri, ayarlar ve uygulama içinde duran raporlar.</li>
          <li><Kalin>Kalanlar:</Kalin> Health Connect&apos;e yazılmış kayıtlar Health Connect&apos;te kalır; telefonunuzun Health Connect ayarlarından silebilirsiniz. Paylaştığınız PDF raporları ve gönderdiğiniz mesajlar alıcıda kalır.</li>
          <li><Kalin>Üçüncü tarafların kayıtları:</Kalin> barkod aramalarına ilişkin Open Food Facts kayıtları (politikasına göre IP adresi içeren ziyaret kayıtları 3 yıl saklanır) ve Google&apos;ın topladığı barkod tarayıcı verileri, bu kuruluşların kendi politikalarına göre tutulur; bunları biz silemeyiz.</li>
          <li><Kalin>Bizdeki veriler:</Kalin> uygulama sağlık kayıtlarınızı sunucularımıza göndermez; bu nedenle uygulamadan bize ulaşan ve silinmesini istemeniz gereken bir sağlık kaydı yoktur. Destek e-postalarınız (içine yazdığınız bilgiler dahil) konu kapandıktan sonra 1 yıl saklanır; daha erken silinmesini isteyebilirsiniz.</li>
        </Liste>
      </Kutu>

      <Kutu title="İletişim ve Destek">
        <p>
          Silme ya da kişisel verilerinizle ilgili sorular için <Baglanti href={`mailto:${COMPANY.email}`}>{COMPANY.email}</Baglanti> adresine &quot;SyncDia veri silme&quot;
          konulu bir e-posta gönderin. En geç 30 gün içinde yanıtlarız. Lütfen e-postaya sağlık bilginizi eklemeyin.
        </p>
      </Kutu>
    </SyncDiaSilmeDuzeni>
  );
}
