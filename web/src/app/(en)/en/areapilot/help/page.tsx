import type { Metadata } from "next";
import LegalPage, { H2, List } from "@/components/LegalPage";
import { AREAPILOT } from "@/lib/areapilot";
import { paylasimMeta } from "@/lib/paylasim-meta";

// AutoCAD şeridinde AreaPilot düğmesinin üstünde F1 bu adresi açar (SpaceCalc paket/magaza/cuix-uret.py, HelpSource).
// ADRESİ DEĞİŞTİRME: dağıtılmış paketler buraya bağlanır. Metnin kaynağı: SpaceCalc paket/magaza/yardim-en.html.
// Yalnız İngilizce; Türkçe karşılığı yok.
const PATH = `${AREAPILOT.enPath}/help`;
const title = "AreaPilot help: quick start";
const description = "How to install AreaPilot, measure closed areas in your AutoCAD drawing, write labels into the drawing and export the list to Excel.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  ...paylasimMeta({
    title: `${title} | OstlerTech`,
    description,
    path: PATH,
    lang: "en",
    image: "/areapilot/og-areapilot-en.png?v=20261108",
    imageAlt: title,
  }),
};

const link = "text-primary hover:text-primary-light";
const strong = "text-foreground";

const LIBRARIES = [
  ["ClosedXML", "0.102.2", "MIT", "github.com/ClosedXML/ClosedXML"],
  ["DocumentFormat.OpenXml", "2.16.0", "MIT", "github.com/dotnet/Open-XML-SDK"],
  ["ExcelNumberFormat", "1.1.0", "MIT", "github.com/andersnm/ExcelNumberFormat"],
  ["Irony.NetCore", "1.0.11", "MIT", "github.com/daxnet/irony"],
  ["SixLabors.Fonts", "1.0.0", "Apache-2.0", "github.com/SixLabors/Fonts"],
  ["XLParser", "1.5.2", "MPL-2.0", "github.com/spreadsheetlab/XLParser"],
  ["System.IO.Packaging", "6.0.1", "MIT", "github.com/dotnet/runtime"],
  ["System.Buffers, System.Memory, System.Numerics.Vectors, System.Runtime.CompilerServices.Unsafe", "4.x", "MIT", "github.com/dotnet/runtime"],
];

export default function AreaPilotHelpPage() {
  return (
    <LegalPage
      eyebrow="AreaPilot"
      title="Help: quick start"
      lang="en"
      updatedOn="30 November 2026"
      altLink={{ href: AREAPILOT.path, label: "Türkçe ürün sayfası" }}
      enCta={{ href: AREAPILOT.enPath, label: "About AreaPilot", menuLabel: "AreaPilot product page" }}
    >
      {/* Gövde en az 17px (ortak yasal düzen daha küçük). */}
      <div className="space-y-6 text-[17px]">
      <p>
        AreaPilot is an add-in for AutoCAD® that finds closed areas in your drawing (glazing, rooms, curtain wall panels),
        reads their codes from the text next to them, adds them up, writes the results into the drawing and exports them
        to Excel.
      </p>

      <H2>Requirements</H2>
      <p>Windows 10 or 11 (64-bit) and AutoCAD (64-bit). AutoCAD LT is not supported.</p>

      <H2>Installation and first start</H2>
      <List>
        <li>Run the AreaPilot installer. It puts AreaPilot where AutoCAD finds it automatically. The installer from the Autodesk Design and Make Marketplace needs administrator rights, as for every Marketplace installer.</li>
        <li>Start AutoCAD (restart it if it was open). AreaPilot appears as a panel on the <strong className={strong}>Add-ins</strong> tab of the ribbon. You can also type <strong className={strong}>AREAPILOT</strong> at the command line.</li>
        <li>The first time you use it, AutoCAD may show <em>Security - Unsigned Executable File</em>. Choose <strong className={strong}>Always Load</strong>; AutoCAD does not ask again.</li>
      </List>
      <p>AreaPilot loads only when you use one of its commands.</p>

      <H2>How to use it</H2>
      <List>
        <li>Open a drawing. Work on a copy while you learn the tool.</li>
        <li>Click <strong className={strong}>AreaPilot</strong> on the Add-ins tab. In the window, pick the areas: select objects, select by layer, or click inside an area. Areas inside blocks are found too.</li>
        <li>Check the units and scale. <em>From drawing</em> is enough for most drawings; if the scale differs, use <em>Calibrate</em> and measure a known length.</li>
        <li>Inner voids (columns, shafts) can be subtracted from the area; duplicates drawn on top of each other can be removed.</li>
        <li>Use <em>Apply to Drawing</em> to write the area labels into the drawing, and <em>Export to Excel</em> to save the list.</li>
      </List>
      <p>
        The interface is available in 10 languages (Settings, Language). Check the results against your own drawing before
        you use them for pricing or ordering.
      </p>

      <H2>About and legal</H2>
      <p>
        The second button of the panel (or the command <strong className={strong}>AREAPILOT_ABOUT</strong>) shows the version,
        the license agreement, the privacy policy and the user guide. Online:{" "}
        <a href={`${AREAPILOT.enPath}/license-agreement`} className={link}>License Agreement</a> and{" "}
        <a href={`${AREAPILOT.enPath}/privacy`} className={link}>Privacy Policy</a>.
      </p>

      <H2>Trial</H2>
      <p>
        AreaPilot runs fully for {AREAPILOT.trialDays} days from first use. When the trial ends, it keeps working in free
        mode (up to {AREAPILOT.freeLimit} areas per run). Enter a license code to unlock everything (one-time, for
        AreaPilot 1.x). Contact us:{" "}
        <a href={`mailto:${AREAPILOT.feedbackEmail}`} className={link}>{AREAPILOT.feedbackEmail}</a>.
      </p>

      <H2>Uninstall</H2>
      <p>
        Windows Settings, Apps, Installed apps, AreaPilot, Uninstall (or from the Autodesk App Manager). Your drawings are
        not changed. After uninstalling, the license and trial record remain on the computer.
      </p>

      <H2>Support</H2>
      <p>
        Write to <a href={`mailto:${AREAPILOT.feedbackEmail}`} className={link}>{AREAPILOT.feedbackEmail}</a>. If an error
        occurs, AreaPilot saves a report on your computer only (never sent automatically, deleted after 30 days). You can
        copy the latest report with the command <strong className="text-foreground break-all">AREAPILOT_HATARAPORU</strong> and
        paste it into an email.
      </p>

      <H2>Open source libraries</H2>
      <List>
        {LIBRARIES.map(([name, version, license, source]) => (
          <li key={name} className="break-words">
            <strong className={strong}>{name}</strong> {version} · {license} · {source}
          </li>
        ))}
      </List>
      <p>
        XLParser (MPL-2.0) is used unmodified; its source code is at the address above. License texts:{" "}
        <a href="https://opensource.org/license/mit" target="_blank" rel="noopener" className={link}>MIT</a>,{" "}
        <a href="https://www.apache.org/licenses/LICENSE-2.0" target="_blank" rel="noopener" className={link}>Apache-2.0</a>,{" "}
        <a href="https://www.mozilla.org/MPL/2.0/" target="_blank" rel="noopener" className={link}>MPL-2.0</a>.
      </p>
      <p>
        AreaPilot © 2026 OstlerTech. AutoCAD is a trademark of Autodesk, Inc. and/or its subsidiaries. AreaPilot is not
        made, endorsed or supported by Autodesk.
      </p>
      </div>
    </LegalPage>
  );
}
