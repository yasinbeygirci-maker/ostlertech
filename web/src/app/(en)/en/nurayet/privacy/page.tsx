import type { Metadata } from "next";
import LegalPage, { H2, List } from "@/components/LegalPage";
import { COMPANY } from "@/lib/site";

// English version of /nurayet/privacy. Keep both in sync.
export const metadata: Metadata = {
  title: "Quran, Prayer Times, Khatm Privacy Policy",
  description: "Quran, Prayer Times, Khatm: no account, no internet permission, no ads or analytics; what you save stays on your device.",
  alternates: { canonical: "/en/nurayet/privacy", languages: { tr: "/nurayet/privacy", en: "/en/nurayet/privacy" } },
};

export default function NurAyetPrivacyEnPage() {
  return (
    <LegalPage eyebrow="Quran, Prayer Times, Khatm" title="Quran, Prayer Times, Khatm Privacy Policy" lang="en" updatedOn="1 December 2026" altLink={{ href: "/nurayet/privacy", label: "Türkçe sürüm" }} buyuk>
      <p>
        This policy explains what information the Quran, Prayer Times, Khatm mobile app (the &quot;App&quot;) keeps and where. It serves as the
        information notice under Turkey&apos;s Personal Data Protection Law No. 6698 (KVKK) and the EU General Data Protection
        Regulation (GDPR).
      </p>
      <p>
        Quran, Prayer Times, Khatm is developed by {COMPANY.legalName} – {COMPANY.tradeName} (sole proprietorship). Address: {COMPANY.address},
        Türkiye. Contact: {COMPANY.email}
      </p>

      <H2>In short</H2>
      <List>
        <li>No account, no sign-in.</li>
        <li>The App does not ask for internet permission and sends us no data.</li>
        <li>No advertising, analytics or crash reporting tools.</li>
      </List>

      <H2>What stays on your device</H2>
      <p>
        Your reading position, bookmarks, khatm progress, duas, dhikr counts, the dhikr you add, your chosen province, district or city (with its country),
        prayer notification choices and settings are stored only on your device. App data is not included in your Google account
        backup. It is deleted when you uninstall the App or clear its data.
      </p>

      <H2>Location (optional)</H2>
      <p>
        Approximate location is requested only on the qibla and prayer times screens, when you choose to use it. Coordinates are not
        stored and the App does not send them off the device. On the prayer times screen, the name of the province or city found from your
        location (with its country, if outside Turkey) is saved. You can also choose the province, district or city from the list without granting permission.
      </p>

      <H2>Other permissions</H2>
      <p>
        Notifications (prayer times and khatm reminder), alarms (so that prayer notifications arrive on time) and restoring alarms
        after the device restarts.
      </p>

      <H2>Sharing and links</H2>
      <p>
        When you share a verse, only that text is handed to the app you choose. External links open in your browser; the privacy rules
        of that website apply.
      </p>

      <H2>If you write to us</H2>
      <p>
        We use your e-mail address and message only to reply. You can exercise your data protection rights (GDPR, Turkish Law No.
        6698) at the same address.
      </p>
    </LegalPage>
  );
}
