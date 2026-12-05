import { Baglanti, Bolum, Kalin, Liste, SyncDiaGizlilikDuzeni, syncDiaMeta } from "@/components/SyncDiaSayfa";
import { COMPANY } from "@/lib/site";

// Source: OstlerTech/hukuk/2026-12-05-syncdia-gizlilik-silme-taslak.md §5. Turkish version: /syncdia/privacy. Change both together.
export const metadata = syncDiaMeta({
  lang: "en",
  sayfa: "privacy",
  title: "SyncDia Privacy Policy",
  description: "SyncDia privacy policy: data stored on your phone, data that leaves your phone, and how to delete it.",
});

export default function SyncDiaPrivacyEnPage() {
  return (
    <SyncDiaGizlilikDuzeni
      lang="en"
      giris={
        <>
          <p>
            This policy covers the <Kalin>SyncDia</Kalin> Android app (developer: <Kalin>OstlerTech</Kalin>). Data controller: {COMPANY.legalName} ({COMPANY.tradeName}),{" "}
            {COMPANY.address}, Türkiye. Contact: <Baglanti href={`mailto:${COMPANY.email}`}>{COMPANY.email}</Baglanti>.
          </p>
          <p>SyncDia is a diabetes diary. It has no accounts and no sign-in. The app does not send your health records to us, and they are not kept on our servers. The app shows no ads.</p>
          <p className="rounded-xl border border-primary/30 bg-primary/10 p-4 text-white">SyncDia is not yet available on Google Play; this text applies to the first release.</p>
        </>
      }
    >
      <Bolum no="01" title="Information We Collect">
        <p>You enter the following and it is stored on your phone:</p>
        <Liste>
          <li><Kalin>Health records:</Kalin> glucose readings, meal, carbohydrate, insulin and exercise entries, and your notes.</li>
          <li><Kalin>Profile:</Kalin> an optional name or nickname, date of birth, weight and diabetes type.</li>
          <li><Kalin>Settings:</Kalin> units, language, biometric lock choice and similar preferences.</li>
          <li><Kalin>Reports:</Kalin> PDF reports you create.</li>
        </Liste>
        <p>SyncDia does not send these records to us.</p>
      </Bolum>

      <Bolum no="02" title="Data Security">
        <div className="p-6 md:p-8 bg-primary/5 border border-primary/10 rounded-[2rem]">
          <Liste>
            <li>The record database is encrypted on your phone (SQLCipher); its key is protected with Android Keystore.</li>
            <li>Profile details, settings and the recent readings shown in the home screen widget are kept in the app&apos;s private storage on your phone; database encryption does not apply to them.</li>
            <li>SyncDia data is excluded from Android backup and device-to-device transfer. Your records do not move to a new phone.</li>
            <li>If you add the home screen widget, your latest glucose value is visible on your home screen.</li>
            <li>The biometric lock is optional. Without it, someone using your unlocked phone can see your records.</li>
            <li>The app has no analytics or crash reporting tool of our own. It uses no advertising ID. We do not sell your data.</li>
          </Liste>
        </div>
      </Bolum>

      <Bolum no="03" title="Data That Leaves Your Phone">
        <p>
          <Kalin>Barcode lookup (Open Food Facts).</Kalin> When you scan a packaged product, the barcode number is sent to the Open Food Facts association (France) to fetch
          carbohydrate information. Your phone&apos;s IP address and the app name and version reach them with the request. Your health records, profile and name are not sent.
          The Open Food Facts privacy policy states that visit logs including IP addresses are kept for 3 years for security and technical purposes:{" "}
          <Baglanti href="https://world.openfoodfacts.org/privacy" />. If you do not scan a barcode, this request is not made.
        </p>
        <p>
          <Kalin>Barcode scanner (Google ML Kit).</Kalin> Barcodes are read with Google&apos;s code scanner. According to Google, ML Kit collects device information (such as
          manufacturer, model and OS version), application information, device or other identifiers, performance metrics, API configuration, input and output size, feature
          version, event type and error codes, for diagnostics and usage analytics. Google states that this data is encrypted in transit (HTTPS) and not transferred to third
          parties: <Baglanti href="https://developers.google.com/ml-kit/android-data-disclosure" />
        </p>
        <p>
          <Kalin>Font.</Kalin> One font used in the app is requested from Google Play services on your phone, which may download it from the internet. Your records are not part
          of this request.
        </p>
        <p>
          <Kalin>What you send yourself.</Kalin> When you share a PDF report, your phone&apos;s share sheet opens. When you use the SOS button, a prepared message containing
          your latest glucose value opens in your messaging app. You choose the recipient and you send it. Shared reports and messages remain with the recipient and in the app
          you used.
        </p>
        <p>
          <Kalin>Support email.</Kalin> If you email us, we process your address and message to reply. Email to <Baglanti href={`mailto:${COMPANY.email}`}>{COMPANY.email}</Baglanti>{" "}
          is forwarded through Cloudflare, Inc. (USA) to our mailbox (Google&apos;s Gmail service). Please do not include health information in your email.
        </p>
      </Bolum>

      <Bolum no="04" title="Permissions and Health Connect">
        <Liste>
          <li>
            If you allow it, SyncDia <Kalin>writes</Kalin> your glucose readings, meal carbohydrates and exercise to Health Connect on your phone; it does <Kalin>not read</Kalin>{" "}
            data from Health Connect. You can manage permissions and written records in Health Connect settings.
          </li>
          <li>The app has internet and network state permissions; barcode lookup needs the internet.</li>
          <li>The notification permission is for app notifications created on your phone. This version has no glucose alarms.</li>
          <li>The biometric permission is for the optional lock. The app does not receive your fingerprint or face data; your phone performs the check.</li>
          <li>The app does not request camera, location, microphone, SMS or Bluetooth permissions.</li>
        </Liste>
      </Bolum>

      <Bolum no="05" title="Retention and Deletion">
        <Liste>
          <li>Data on your phone stays there until you delete it or uninstall the app.</li>
          <li>
            To delete in the app: <Kalin>Settings &gt; Delete all my data &gt; YES, DELETE EVERYTHING.</Kalin> SyncDia records, settings and reports held in the app are deleted
            and the app closes. This cannot be undone.
          </li>
          <li>PDF reports are held in the app&apos;s temporary folder; when you create a new report, those older than one day are deleted.</li>
          <li>Not deleted: records written to Health Connect (delete them in Health Connect settings), reports and messages you shared, and Open Food Facts&apos; and Google&apos;s own records.</li>
          <li>Support email is kept for 1 year after the matter is closed.</li>
          <li>Details: <Baglanti href="https://www.ostlertech.com/en/syncdia/delete-account" /></li>
        </Liste>
      </Bolum>

      <Bolum no="06" title="Legal Basis and Transfers Abroad">
        <p>
          Barcode lookup and scanning are needed to fetch the product information you ask for; support email is needed to answer your request. The legal basis is Article
          5(2)(c) of Turkish Law No. 6698 on the Protection of Personal Data (directly related to the conclusion or performance of a contract). Data is collected
          electronically, through the app and by email.
        </p>
        <p><Kalin>Your data goes abroad from Türkiye:</Kalin> the barcode number and your IP address to Open Food Facts in France; barcode scanner data to Google; support email passes through Cloudflare in the USA and is stored in Google&apos;s email service.</p>
      </Bolum>

      <Bolum no="07" title="Your Rights">
        <p>
          Under Article 11 of Law No. 6698 you may learn whether your personal data is processed, request information, learn the purpose, know the third parties in Türkiye or
          abroad to whom it is transferred, request correction or deletion and that recipients be informed of this, object to a result against you arising solely from automated
          analysis, and claim compensation for damage. Write to <Baglanti href={`mailto:${COMPANY.email}`}>{COMPANY.email}</Baglanti>. We reply within 30 days at the latest. As we do not hold the health records in the app, you can view them yourself on your phone. This version cannot edit or delete individual records; you can delete all of them with Settings &gt; Delete all my data.
        </p>
      </Bolum>

      <Bolum no="08" title="Children">
        <p>
          SyncDia is intended for users aged 9 and over. For younger children, a parent or guardian should use the app. SyncDia asks for no account, email or location and shows no ads; the name field is optional. Records entered on a child&apos;s phone are also stored on that phone; the
          data flows listed above apply when a child uses the app. Children should use the app with the knowledge and supervision of a parent or guardian.
        </p>
      </Bolum>

      <Bolum no="09" title="Medical Notice">
        <p>
          SyncDia is not a medical device. It does not diagnose, treat, cure or prevent any medical condition. It does not calculate or recommend insulin doses. This version has no glucose alarms and shows no glucose predictions. It does not replace your glucose meter or sensor. Consult a healthcare professional for medical advice,
          diagnosis or treatment. In an emergency, call your local emergency number.
        </p>
      </Bolum>

      <Bolum no="10" title="Changes">
        <p>If this policy changes, we update this page and the date above.</p>
      </Bolum>
    </SyncDiaGizlilikDuzeni>
  );
}
