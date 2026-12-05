// SyncDia gizlilik ve veri silme sayfalarının ortak düzeni (TR + EN). Metin sayfa dosyalarında durur;
// kaynak: OstlerTech/hukuk/2026-12-05-syncdia-gizlilik-silme-taslak.md (Zeynep). Bir dilde değişen diğerinde de değişir.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { EnHeader, EnFooter } from "./EnShell";
import { paylasimMeta } from "@/lib/paylasim-meta";
import { COMPANY, SITE_URL } from "@/lib/site";
import { SYNCDIA } from "@/lib/syncdia";

type Dil = "tr" | "en";

export function syncDiaMeta({ lang, sayfa, title, description }: { lang: Dil; sayfa: "privacy" | "delete"; title: string; description: string }): Metadata {
  const tr = sayfa === "privacy" ? SYNCDIA.privacyPath : SYNCDIA.deletePath;
  const en = sayfa === "privacy" ? SYNCDIA.privacyEnPath : SYNCDIA.deleteEnPath;
  const path = lang === "tr" ? tr : en;
  return {
    title,
    description,
    alternates: { canonical: path, languages: { tr, en } },
    icons: { icon: [{ url: "/products/syncdia-favicon.svg", type: "image/svg+xml" }, { url: "/products/syncdia-favicon-32.png", sizes: "32x32", type: "image/png" }] },
    ...paylasimMeta({ title, description, path, lang }),
  };
}

export function Baglanti({ href, children }: { href: string; children?: ReactNode }) {
  // Metinde tam adres yazılır; sitenin kendi adresi göreli bağlanır (yerel ve önizleme sunucusunda da çalışsın).
  const hedef = href.startsWith(SITE_URL) ? href.slice(SITE_URL.length) : href;
  return <a href={hedef} className="text-primary hover:text-primary-light underline underline-offset-4 break-words [overflow-wrap:anywhere]">{children ?? href}</a>;
}

export function Kalin({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>;
}

export function Liste({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 space-y-3 marker:text-primary">{children}</ul>;
}

export function Bolum({ no, title, children }: { no: string; title: string; children: ReactNode }) {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-4">
        <span className="w-8 h-8 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">{no}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

const GIZLILIK = {
  tr: { etiket: "Yasal Belge", bas: "Gizlilik", vurgu: "Politikası", surum: "Versiyon", tarih: "Son Güncelleme", soru: "Sorularınız mı var?", destek: "Hızlı Destek", web: "Kurumsal Web", marka: "Google Play ve Android, Google LLC'nin ticari markalarıdır." },
  en: { etiket: "Legal Document", bas: "Privacy", vurgu: "Policy", surum: "Version", tarih: "Last updated", soru: "Questions?", destek: "Support", web: "Website", marka: "Google Play and Android are trademarks of Google LLC." },
};

// font-variant-ligatures:none: yazı tipi "(c)" yazımını © çiziyor, 6698 m.5/2-(c) yanlış okunuyordu.
export function SyncDiaGizlilikDuzeni({ lang, giris, children }: { lang: Dil; giris: ReactNode; children: ReactNode }) {
  const t = GIZLILIK[lang];
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 [font-variant-ligatures:none]">
      {lang === "tr" ? <Navbar /> : <EnHeader trHref={SYNCDIA.privacyPath} />}

      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-accent-purple/5 blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-40 pb-24">
        <div className="space-y-4 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black uppercase tracking-widest">
            {t.etiket}
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white">
            {t.bas} <span className="text-primary">{t.vurgu}</span>
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-muted text-xs font-bold uppercase tracking-widest pt-2">
            <span>{t.surum} {SYNCDIA.version}</span>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <span>{t.tarih}: {lang === "tr" ? SYNCDIA.updated : SYNCDIA.updatedEn}</span>
          </div>
        </div>

        <div className="space-y-16 text-[1.0625rem] text-foreground/80 leading-relaxed font-medium">
          <section className="glass-card space-y-4 p-8 md:p-12 border-white/[0.05] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            {giris}
          </section>

          {children}

          <section className="space-y-8 pt-12 border-t border-white/5">
            <h3 className="text-xl font-bold text-white">{t.soru}</h3>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 glass-card p-6 border-white/[0.05]">
                <p className="text-xs font-black text-primary uppercase tracking-widest mb-2">{t.destek}</p>
                <p className="text-white font-bold"><a href={`mailto:${COMPANY.email}`} className="inline-flex min-h-[44px] items-center">{COMPANY.email}</a></p>
              </div>
              <div className="flex-1 glass-card p-6 border-white/[0.05]">
                <p className="text-xs font-black text-primary uppercase tracking-widest mb-2">{t.web}</p>
                <p className="text-white font-bold"><a href={lang === "tr" ? "/" : "/en"} className="inline-flex min-h-[44px] items-center">www.ostlertech.com</a></p>
              </div>
            </div>
            <p className="text-base text-muted">{t.marka}</p>
          </section>
        </div>
      </div>

      {lang === "tr" ? <Footer /> : <EnFooter />}
    </main>
  );
}

export function SyncDiaSilmeDuzeni({ lang, title, children }: { lang: Dil; title: string; children: ReactNode }) {
  const tr = lang === "tr";
  const ust = "inline-flex min-h-[44px] items-center text-base text-primary hover:underline";
  return (
    <main className="min-h-screen bg-background text-foreground/80 px-6 py-16 md:px-20 lg:px-32">
      <div className="max-w-3xl mx-auto space-y-8 text-[1.0625rem] leading-relaxed">
        <div>
          <div className="flex flex-wrap justify-between gap-x-6 mb-4">
            <a href={tr ? "/" : "/en"} className={ust}>&larr; {tr ? "OstlerTech Ana Sayfa" : "OstlerTech Home"}</a>
            <a href={tr ? SYNCDIA.deleteEnPath : SYNCDIA.deletePath} lang={tr ? "en" : "tr"} hrefLang={tr ? "en" : "tr"} className={ust}>{tr ? "English" : "Türkçe"}</a>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">{title}</h1>
          <p className="text-base text-muted mt-2">{tr ? `Son Güncelleme Tarihi: ${SYNCDIA.updated}` : `Last updated: ${SYNCDIA.updatedEn}`}</p>
        </div>
        {children}
      </div>
    </main>
  );
}

export function Kutu({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4 bg-card p-6 rounded-2xl border border-line">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      {children}
    </section>
  );
}
