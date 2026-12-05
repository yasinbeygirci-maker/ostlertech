import { Baglanti, Kalin, Kutu, Liste, SyncDiaSilmeDuzeni, syncDiaMeta } from "@/components/SyncDiaSayfa";
import { COMPANY } from "@/lib/site";

// Source: OstlerTech/hukuk/2026-12-05-syncdia-gizlilik-silme-taslak.md §6. Turkish version: /syncdia/delete-account. Change both together.
const TITLE = "SyncDia - Account and Data Deletion Request";

export const metadata = syncDiaMeta({
  lang: "en",
  sayfa: "delete",
  title: TITLE,
  description: "How to delete your SyncDia data, what is deleted, what remains, and support contact.",
});

export default function SyncDiaDeleteAccountEnPage() {
  return (
    <SyncDiaSilmeDuzeni lang="en" title={TITLE}>
      <p>This page is for the <Kalin>SyncDia</Kalin> Android app (developer: <Kalin>OstlerTech</Kalin>). SyncDia is not yet available on Google Play.</p>

      <Kutu title="How Can You Delete Your Data?">
        <p>SyncDia has no accounts. Your health records and profile are stored on your phone.</p>
        <ol className="list-decimal pl-6 space-y-2 marker:text-primary">
          <li>Open SyncDia.</li>
          <li>In <Kalin>Settings</Kalin>, tap <Kalin>Delete all my data</Kalin>.</li>
          <li>Confirm with <Kalin>YES, DELETE EVERYTHING</Kalin>. The data is deleted and the app closes. This cannot be undone.</li>
        </ol>
        <p>If you cannot open the app, uninstalling it also deletes the SyncDia data on your phone.</p>
      </Kutu>

      <Kutu title="Deletion Procedure and Timing">
        <Liste>
          <li><Kalin>Deleted (immediately):</Kalin> glucose, meal, insulin and exercise records, notes, profile, settings and reports held in the app on your phone.</li>
          <li><Kalin>What remains:</Kalin> records written to Health Connect stay in Health Connect; you can delete them in your phone&apos;s Health Connect settings. PDF reports and messages you shared remain with the recipient.</li>
          <li><Kalin>Third-party records:</Kalin> Open Food Facts records of barcode lookups (its policy states that visit logs including IP addresses are kept for 3 years) and Google&apos;s barcode scanner data are kept under their own policies; we cannot delete them.</li>
          <li><Kalin>Data with us:</Kalin> the app does not send your health records to our servers, so no health record reaches us from the app that you would need to ask us to delete. Support email, including anything you wrote in it, is kept for 1 year after the matter is closed; you may ask for earlier deletion.</li>
        </Liste>
      </Kutu>

      <Kutu title="Contact and Support">
        <p>
          For questions about deletion or your personal data, email <Baglanti href={`mailto:${COMPANY.email}`}>{COMPANY.email}</Baglanti> with the subject &quot;SyncDia data
          deletion&quot;. We reply within 30 days at the latest. Please do not include health information.
        </p>
      </Kutu>
    </SyncDiaSilmeDuzeni>
  );
}
