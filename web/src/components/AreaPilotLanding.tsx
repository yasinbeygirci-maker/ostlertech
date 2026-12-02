import { AlertTriangle, Check, Mail, ShieldCheck } from "lucide-react";
import BetaDownloadForm from "@/components/BetaDownloadForm";
import AreaPilotPricing from "@/components/AreaPilotPricing";
import { SellerBlock } from "@/components/LegalPage";
import { AREAPILOT } from "@/lib/areapilot";
import { AREAPILOT_COPY, type Lang } from "@/lib/areapilot-content";
import { areapilotAppLd } from "@/lib/areapilot-ld";
import YouTubeFacade from "@/components/YouTubeFacade";
import { VIDEOS_EN, VIDEOS_TR } from "@/lib/videos";

// AreaPilot 1.0 sayfasının gövdesi (TR ve EN aynı yapı). Üst çubuk/alt bilgi sayfa dosyasında.
// Görseller (Deniz [GORSEL-1..5]) henüz yok: nötr örnek çizimden ekran görüntüsü gelince eklenir; yer tutucu gösterilmez.
export default function AreaPilotLanding({ lang }: { lang: Lang }) {
  const c = AREAPILOT_COPY[lang];
  const privacyHref = lang === "tr" ? AREAPILOT.privacyHref : AREAPILOT.privacyHrefEn;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const appLd = areapilotAppLd(lang);
  const allVideos = (lang === "en" ? VIDEOS_EN : VIDEOS_TR).filter((v) => v.product === "AreaPilot");
  const archVideo = allVideos.find((v) => v.id === c.architects.videoId);
  const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => (
    <h2 id={id} className="scroll-mt-28 text-2xl md:text-3xl font-extrabold tracking-tight text-white">
      {children}
    </h2>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
      <section className="section-padding !pt-36">
        <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-[1.2fr_1fr] items-start">
          <div className="space-y-6">
            <p className="eyebrow">{c.badge}</p>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
              {c.h1}
              {/* Boşluk: ekran okuyucu ve arama motoru iki satırı bitişik okumasın ("...var? AreaPilot: ..."). Görünüm aynı (alt satır blok). */}
              {" "}
              <span className="mt-3 block text-lg md:text-xl font-semibold tracking-normal text-primary-light">{c.h1Sub}</span>
            </h1>
            <p className="text-lg text-foreground leading-relaxed font-semibold">{c.lead}</p>
            <p className="text-[17px] text-muted leading-relaxed">{c.sub}</p>
            <a href="#indir" className="btn-primary inline-flex !py-3.5 text-base">
              {c.cta}
            </a>
            <p className="text-base text-muted">{c.ctaNote}</p>
            <p className="flex items-start gap-2 text-[17px] font-semibold text-white">
              <AlertTriangle size={20} className="mt-1 shrink-0 text-weak" aria-hidden /> {c.ltNote}
            </p>
          </div>
          <aside id="indir" className="scroll-mt-28 rounded-3xl border border-primary/30 bg-gradient-to-b from-primary/10 to-card p-6 md:p-8">
            <h2 className="text-xl font-bold text-white">{c.form.title}</h2>
            <p className="mt-1 mb-4 text-base text-muted">{c.form.sub}</p>
            <p className="mb-5 flex items-start gap-2 rounded-xl border border-weak/40 bg-weak/10 px-4 py-3 text-base font-semibold text-white">
              <AlertTriangle size={20} className="mt-0.5 shrink-0 text-weak" aria-hidden /> {c.ltNote}
            </p>
            <BetaDownloadForm copy={c.form} lang={lang} privacyHref={privacyHref} />
            <div className="mt-5 space-y-3 border-t border-line pt-5">
              <p className="text-[15px] leading-relaxed text-muted">{c.store.p}</p>
              <a
                href={AREAPILOT.storeUrl}
                target="_blank"
                rel="noopener"
                className="flex w-full items-center justify-center rounded-xl border border-primary/40 px-4 py-3 text-base font-semibold text-white hover:border-primary"
              >
                {c.store.button}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section id="mimarlar" className="section-padding border-t border-line scroll-mt-28">
        <div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="space-y-6">
            <H2>{c.architects.title}</H2>
            <ul className="space-y-4">
              {c.architects.items.map((it) => (
                <li key={it.h} className="flex gap-3 text-[17px] leading-relaxed text-foreground">
                  <Check size={20} className="mt-1 shrink-0 text-ok" aria-hidden />
                  <span>
                    <strong className="text-white">{it.h}</strong> {it.p}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {/* Küçük resim telefonda başlığın hemen altında (Mert M2); kullanım videosu Videolar bölümünde tekrar edilmez. */}
          <figure className="order-first space-y-3 lg:order-none">
            {archVideo && <YouTubeFacade video={archVideo} lang={lang} priority />}
            <figcaption className="text-base text-muted">{c.architects.videoLabel}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section-padding border-t border-line">
        <div className="max-w-6xl mx-auto space-y-8">
          <H2>{c.featuresTitle}</H2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {c.features.map((f) => (
              <div key={f.h} className="rounded-2xl border border-line bg-card p-6">
                <h3 className="font-bold text-white">{f.h}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{f.p}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted">{c.languages}</p>
        </div>
      </section>

      <section id="videolar" className="section-padding border-t border-line">
        <div className="max-w-6xl mx-auto space-y-8">
          <H2>{lang === "tr" ? "Videolar" : "Videos"}</H2>
          <p className="text-sm text-muted">
            {lang === "tr"
              ? "Kısa tanıtım ve adım adım kullanım. Seslendirme ve altyazı Türkçe."
              : "A short intro and a step-by-step walkthrough, narrated in English."}
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            {allVideos.filter((v) => v.id !== c.architects.videoId).map((v) => (
              <article key={v.id} className="space-y-3">
                <YouTubeFacade video={v} lang={lang} />
                <h3 className="font-bold text-white">{v.title}</h3>
                <p className="text-sm text-muted">{v.durationLabel}</p>
              </article>
            ))}
          </div>
          <p className="text-xs text-muted">
            {lang === "tr"
              ? "Oynat'a bastığında video YouTube'dan (youtube-nocookie.com) yüklenir."
              : "When you press play, the video loads from YouTube (youtube-nocookie.com)."}
          </p>
        </div>
      </section>

      {/* Satın alma bölümü: satış bayrağı kapalıyken hiçbir şey çizmez (AreaPilotPricing). */}
      <AreaPilotPricing lang={lang} />

      <section className="section-padding border-t border-line">
        <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <H2>{c.howTitle}</H2>
            <ol className="space-y-4">
              {c.how.map((s, i) => (
                <li key={s.h} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 font-bold text-primary">{i + 1}</span>
                  <p className="text-foreground">
                    <strong className="text-white">{s.h}</strong> {s.p}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-6">
            <H2>{c.reqTitle}</H2>
            <ul className="space-y-3">
              {c.req.map((r, i) => (
                <li key={r} className="flex gap-3 text-foreground">
                  {i === 3 ? <AlertTriangle size={18} className="mt-1 shrink-0 text-weak" /> : <Check size={18} className="mt-1 shrink-0 text-ok" />}
                  <span className={i === 3 ? "font-semibold text-white" : ""}>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-line">
        <div className="max-w-3xl mx-auto space-y-6">
          <H2>{c.betaTitle}</H2>
          <p className="text-foreground leading-relaxed">{c.betaIntro}</p>
          <ul className="space-y-3">
            {c.betaItems.map((b) => (
              <li key={b.h} className="text-muted leading-relaxed">
                <strong className="text-white">{b.h}</strong> {b.p}
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-line bg-card p-6 space-y-4">
            <h3 className="flex items-center gap-2 text-lg font-bold text-white">
              <ShieldCheck size={20} className="text-primary" /> {c.warnTitle}
            </h3>
            <p className="text-sm text-muted">{c.warnIntro}</p>
            {c.warns.map((w) => (
              <div key={w.h}>
                <p className="font-semibold text-white">{w.h}</p>
                <p className="mt-1 text-sm text-muted leading-relaxed">{w.p}</p>
                {w.link && (
                  <a href={w.link.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-primary underline hover:text-primary-light">
                    {w.link.label}
                  </a>
                )}
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-line bg-card p-6 space-y-3">
            <h3 className="text-lg font-bold text-white">{c.shaTitle}</h3>
            <p className="text-sm text-muted break-words">{c.shaNote}</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-muted">
                  <tr>
                    {c.shaHead.map((h) => (
                      <th key={h} className="pr-4 py-1 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="text-foreground align-top">
                    <td className="pr-4 py-1">{AREAPILOT.version}</td>
                    <td className="pr-4 py-1">{lang === "tr" ? AREAPILOT.releaseDateTr : AREAPILOT.releaseDateEn}</td>
                    <td className="py-1 font-mono text-xs break-all">{AREAPILOT.installerSha256}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-sm text-muted leading-relaxed">{c.disclaimer}</p>
        </div>
      </section>

      <section className="section-padding border-t border-line">
        <div className="max-w-3xl mx-auto space-y-6">
          <H2>{c.faqTitle}</H2>
          {c.faq.map((f) => (
            <details key={f.q} className="rounded-2xl border border-line bg-card p-5">
              <summary className="cursor-pointer font-semibold text-white">{f.q}</summary>
              <p className="mt-3 text-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section-padding border-t border-line">
        <div className="max-w-3xl mx-auto space-y-4">
          <H2>{c.feedbackTitle}</H2>
          <p className="text-foreground">
            <strong className="text-white">{c.feedbackLead}</strong>{" "}
            <a href={`mailto:${AREAPILOT.feedbackEmail}`} className="inline-flex items-center gap-1 text-primary hover:text-primary-light">
              <Mail size={16} /> {AREAPILOT.feedbackEmail}
            </a>
          </p>
          <ul className="list-disc space-y-2 pl-6 text-muted">
            {c.feedbackItems.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="text-sm text-muted leading-relaxed">{c.feedbackDrawing}</p>
        </div>
      </section>

      <section className="section-padding border-t border-line">
        <div className="max-w-3xl mx-auto space-y-6 text-sm leading-relaxed text-muted">
          <H2 id={lang === "tr" ? "gizlilik" : "app-privacy"}>{c.privacyTitle}</H2>
          <h3 className="text-lg font-bold text-white">{c.appPrivacyTitle}</h3>
          <ul className="list-disc space-y-2 pl-6 break-words">
            {c.appPrivacy.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <h3 id={lang === "tr" ? "aydinlatma" : "privacy"} className="scroll-mt-28 pt-4 text-lg font-bold text-white">
            {c.noticeTitle}
          </h3>
          <p>
            <strong className="text-foreground">{lang === "tr" ? "Veri sorumlusu:" : "Controller:"}</strong>
          </p>
          <SellerBlock lang={lang} />
          {c.notice.map((n) => (
            <p key={n.h}>
              <strong className="text-foreground">{n.h}</strong> {n.p}
            </p>
          ))}
          <p className="pt-4 text-xs">{c.trademark}</p>
        </div>
      </section>
    </>
  );
}
