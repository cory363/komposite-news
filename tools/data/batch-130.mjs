/*
Komposite News, batch 130: round Nov 28 headline (Crypto, staff), published 28 Nov 2026. publish.mjs, then wire.mjs. The sources file stays on the queue branch (tools/ is served publicly).

---------- CRYPTO (HEADLINE): "MiCA Crypto-Asset Service Providers by EU Country: 415 Firms on ESMA's Register, Five Months After the Transition Ended" ----------
METHOD (28 Nov 2026): downloaded ESMA's interim MiCA register files CASPS.csv and NCASP.csv (curl, no email in the User-Agent) and parsed
  every row in Python. The newest ac_lastupdate in CASPS.csv is 24/11/2026, in NCASP.csv 23/11/2026. Read ESMA's field description file
  (ac_legal_basis is marked "NEW - as of Oct 2026"), ESMA's list of grandfathering periods under Article 143(3) (PDF parsed), ESMA's
  17 Dec 2024 statement on MiCA transitional measures (PDF parsed), the ESMA interactive single rulebook text of MiCA Article 60, and
  Polskie Radio's 11 Jun 2026 report of the third presidential veto of Poland's crypto-assets bill.
OUR ARITHMETIC (CASPS.csv): 415 rows, 412 distinct LEIs (EUWAX, Deutsche WertpapierService Bank and DekaBank appear twice). 28 home
  states, none for Poland or Romania. Legal basis: Article 60 173, Article 63 156, both 8, blank 78 (LU 13, IE 12, LV 12, IT 10, DK 7,
  HR 6, NO 6, FI 5, EE 3, BE 2, IS 1, SE 1). Germany 135 (Article 60 127, Article 63 8), of which 81 have eG, Volksbank, Raiffeisen,
  Sparkasse or VR-Bank in the name. Article 63 or both: FR 30, NL 23, CY 20, MT 20, AT 13, CZ 11, ES 11, DE 8. Rows by authorisation or
  notification date: Dec 2024 to Jun 2025 43, Jul to Dec 2025 109, Jan to Jun 2026 143 (June alone 76), Jul to Nov 2026 117, dated
  December 2026 2 (Raiffeisenbank Landshuter Land 3 Dec, VR-Bank Passau 7 Dec), no date 1. Passport lists: 163 rows name 29 or more
  countries, 173 name one, 4 name none. Services (keyword match): execution of orders 242, custody 240, transfer 223, exchange for funds
  194, exchange for other crypto-assets 143, reception and transmission 106, portfolio management 61, advice 47, placing 36, trading
  platform 22. Withdrawal dates: Decubate 26 Mar 2026 (own request), Stratos Europe 24 Apr 2026. Payhound's withdrawal-date cell holds
  its own name. Binance, Bitget and MEXC have no CASPS.csv row (name search).
  NCASP.csv: 218 rows. CONSOB 181, Bank of Lithuania 27, FSMA 6, Czech National Bank, Estonian FSA, AFM and NBS 1 each. 52 rows carry a
  decision date on or after 1 Jul 2026 (LT 27, IT 23, CZ 1, EE 1). MEXC Global is the AFM row.
HERO: Unsplash 8Yw6tsB8tnc (photo-1608817576203-3c27ed168bd2), Christian Lue: the EU flag in front of the European Parliament in
  Brussels. No people. Not used anywhere in ~/Sites (grep of both IDs, 28 Nov).
*/
import fs from "node:fs";

const P = (dir, sectionLabel, sectionHref, creditLine) => (o) => ({ dir, sectionLabel, sectionHref, ...o,
  photo: { file: "", origW: 1, origH: 1, alt: "", credit: "", capt: o.capt, creditLine } });
const CR = P("crypto", "Crypto", "crypto", "Photograph via Unsplash");

const L = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const MONTHS = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
const R = (href, kick) => {
  const f = href.replace(/^\//, "") + "index.html";
  const h = fs.readFileSync(f, "utf8");
  const title = h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/&amp;/g, "&");
  const d = h.match(/datePublished":"(\d{4})-(\d\d)-(\d\d)/);
  return { href, kick, title, ago: `${MONTHS[+d[2] - 1]} ${+d[3]}, ${d[1]}` };
};

const TH = 'style="text-align:left;border-bottom:2px solid #222;padding:6px 8px"';
const TD = 'style="text-align:left;border-bottom:1px solid #ddd;padding:6px 8px;vertical-align:top"';
const table = (heads, rows, note) => `<div class="datatable" style="overflow-x:auto;margin:18px 0;max-width:calc(100vw - 32px)"><table style="border-collapse:collapse;width:100%;font-size:15px"><caption style="caption-side:bottom;text-align:left;font-size:13px;color:#666;padding:6px 0 0">${note}</caption><thead><tr>${heads.map(h => `<th ${TH}>${h}</th>`).join("")}</tr></thead><tbody>`
  + rows.map(r => `<tr>${r.map(c => `<td ${TD}>${c}</td>`).join("")}</tr>`).join("")
  + `</tbody></table></div>`;

/* Sources */
const CASPS = "https://www.esma.europa.eu/sites/default/files/2024-12/CASPS.csv";
const NCASP = "https://www.esma.europa.eu/sites/default/files/2024-12/NCASP.csv";
const FIELDS = "https://www.esma.europa.eu/sites/default/files/2024-12/Description_of_the_fields_in_the_interim_MiCA_register.csv";
const GRAND = "https://www.esma.europa.eu/sites/default/files/2024-12/List_of_MiCA_grandfathering_periods_art._143_3.pdf";
const STATEMENT = "https://www.esma.europa.eu/sites/default/files/2024-12/ESMA75-453128700-1396_Statement_on_MiCA_transitional_measures.pdf";
const ESMA_MICA = "https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica";
const ART60 = "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-60-provision-crypto-asset-services";
const POLAND = "https://polskieradio.pl/395/7784/Artykul/3697374,polish-president-vetoes-cryptoassets-bill-for-third-time";

/* ---------- Tables ---------- */
const COUNTRY = table(
  ["Home country", "Entries", "Article 63 licence", "Article 60 notice", "Both", "Basis not stated", "Transition allowed"],
  [
    ["Germany", "135", "8", "127", "", "", "12 months"],
    ["France", "36", "27", "6", "3", "", "18 months"],
    ["Netherlands", "30", "23", "7", "", "", "6 months"],
    ["Cyprus", "26", "15", "6", "5", "", "18 months"],
    ["Malta", "24", "20", "4", "", "", "18 months"],
    ["Spain", "18", "11", "7", "", "", "18 months"],
    ["Austria", "13", "13", "", "", "", "12 months"],
    ["Luxembourg", "13", "", "", "", "13", "18 months"],
    ["Czechia", "12", "11", "1", "", "", "18 months"],
    ["Ireland", "12", "", "", "", "12", "12 months"],
    ["Latvia", "12", "", "", "", "12", "6 months"],
    ["Liechtenstein", "12", "6", "6", "", "", "18 months"],
    ["Italy", "10", "", "", "", "10", "18 months"],
    ["Denmark", "7", "", "", "", "7", "18 months"],
    ["Lithuania", "7", "4", "3", "", "", "12 months"],
    ["Slovakia", "7", "6", "1", "", "", "12 months"],
    ["Croatia", "6", "", "", "", "6", "18 months"],
    ["Norway", "6", "", "", "", "6", "12 months"],
    ["Bulgaria", "5", "4", "1", "", "", "18 months"],
    ["Finland", "5", "", "", "", "5", "6 months"],
    ["Slovenia", "5", "3", "2", "", "", "6 months"],
    ["Greece", "4", "3", "1", "", "", "18 months"],
    ["Estonia", "3", "", "", "", "3", "18 months"],
    ["Belgium", "2", "", "", "", "2", "18 months"],
    ["Portugal", "2", "1", "1", "", "", "18 months"],
    ["Hungary", "1", "1", "", "", "", "6 months"],
    ["Iceland", "1", "", "", "", "1", "18 months"],
    ["Sweden", "1", "", "", "", "1", "9 months"],
    ["Poland", "0", "", "", "", "", "6 months"],
    ["Romania", "0", "", "", "", "", "18 months"],
    ["Total", "415", "156", "173", "8", "78", ""]
  ],
  `Komposite's count of every row in ${L(CASPS, "ESMA's interim register of crypto-asset service providers")}, whose most recent entry update is dated 24 November 2026. "Basis not stated" means the national regulator left ESMA's new legal-basis field blank. The transition column is each country's grandfathering period from 30 December 2024, from ${L(GRAND, "ESMA's list")}. Every period has now ended. ESMA noted that some periods were regulators' expectations when it compiled the list.`
);

const TIMING = table(
  ["Date on the register entry", "Entries", "What was happening"],
  [
    ["30 Dec 2024 to 30 Jun 2025", "43", "First licences, while every country's transition was still running"],
    ["Jul to Dec 2025", "109", "Transitions ended in the six, nine and 12-month countries"],
    ["Jan to May 2026", "67", "Only the 18-month countries were still in transition"],
    ["Jun 2026", "76", "The last month before the 1 July 2026 cut-off"],
    ["Jul to Nov 2026", "117", "After every transition had ended"],
    ["Dated Dec 2026", "2", "Two German cooperative banks with future start dates"],
    ["No date", "1", ""]
  ],
  `Komposite's count by the authorisation or notification date ESMA gives for each entry in ${L(CASPS, "the register file")}. Two German entries carry December dates.`
);

const NAMES = table(
  ["Firm on the register", "Home regulator's country", "Date", "Basis"],
  [
    ["MoonPay Europe", "Netherlands", "30 Dec 2024", "Article 63"],
    ["OKX Europe", "Malta", "27 Jan 2025", "Article 63"],
    ["Foris DAX MT (Crypto.com)", "Malta", "27 Jan 2025", "Article 63"],
    ["Bitpanda", "Austria", "9 Apr 2025", "Article 63"],
    ["Bybit EU", "Austria", "28 May 2025", "Article 63"],
    ["Robinhood Europe", "Lithuania", "29 May 2025", "Article 63"],
    ["Coinbase Luxembourg", "Luxembourg", "20 Jun 2025", "Not stated"],
    ["Payward Europe Solutions (Kraken)", "Ireland", "25 Jun 2025", "Not stated"],
    ["Bitvavo", "Netherlands", "26 Jun 2025", "Article 63"],
    ["Gemini Intergalactic EU", "Malta", "21 Aug 2025", "Article 63"],
    ["Revolut Digital Assets (Europe)", "Cyprus", "20 Oct 2025", "Article 63"],
    ["KuCoin EU Exchange", "Austria", "27 Nov 2025", "Article 63"],
    ["Circle Internet Financial Europe", "France", "23 Apr 2026", "Article 60"],
    ["Ripple Payments Europe", "Luxembourg", "29 Jun 2026", "Not stated"],
    ["Deutsche Bank", "Germany", "12 Oct 2026", "Article 60"]
  ],
  `Selected entries from ${L(CASPS, "ESMA's register file")}, in date order. Binance, Bitget and MEXC have no entry under those names.`
);

const BLACKLIST = table(
  ["Regulator that listed the firms", "Entries", "With a decision dated 1 July 2026 or later"],
  [
    ["CONSOB, Italy", "181", "23"],
    ["Bank of Lithuania", "27", "27"],
    ["FSMA, Belgium", "6", "0"],
    ["Czech National Bank", "1", "1"],
    ["Estonian Financial Supervision Authority", "1", "1"],
    ["AFM, Netherlands", "1", "0"],
    ["National Bank of Slovakia", "1", "0"],
    ["Total", "218", "52"]
  ],
  `Komposite's count of ${L(NCASP, "ESMA's list of non-compliant entities")}, updated to 23 November 2026. It holds firms that national regulators say offered crypto services without MiCA authorisation.`
);

export default [

/* ---------- CRYPTO (HEADLINE) ---------- */
CR({ slug: "mica-casp-register-by-country-november-2026", kick: "Regulation",
  headline: "MiCA Crypto-Asset Service Providers by EU Country: 415 Firms on ESMA's Register, Five Months After the Transition Ended",
  dek: "Germany has the most entries, but 127 of its 135 are banks and brokers that notified rather than applied. France, the Netherlands, Malta and Cyprus issued most of the new crypto licences, and Poland still has none.",
  metaDesc: "ESMA's MiCA register lists 415 crypto-asset service providers in 28 countries as of 24 Nov 2026. Germany 135, mostly bank notices. France leads new licences. None in Poland.",
  author: "staff", date: "2026-11-28T22:00:00Z",
  capt: "The flag of the European Union outside the European Parliament in Brussels, in a file photograph.",
  tags: [
    { name: "Digital Assets", slug: "digital-assets" },
    { name: "Regulation", slug: "regulation" },
    { name: "Compliance", slug: "compliance" }
  ],
  related: [
    R("/crypto/eight-days-after-asking-for-a-law/", "Crypto"),
    R("/crypto/usdc-becomes-the-eus-first-significant-token/", "Stablecoins"),
    R("/crypto/uk-opens-a-five-month-authorisation-window/", "Regulation")
  ],
  body: [
    `<strong>The European Securities and Markets Authority's register of firms allowed to offer crypto services under MiCA, the EU's Markets in Crypto-Assets Regulation, now holds 415 entries from 28 countries, and its most recent update is dated 24 November 2026.</strong> Germany accounts for 135 of them, but 127 of those are banks and brokers that used MiCA's notification route rather than applying for a crypto licence. Counting only full licences, France leads with 30, followed by the Netherlands with 23 and Malta and Cyprus with 20 each. No firm lists Poland or Romania as its home country.`,
    `The count is Komposite's, from every row of ${L(CASPS, "ESMA's register file")}. The register matters more now than it did a year ago. Every national transition period under Article 143 of MiCA has ended, the last on 1 July 2026, so a firm offering crypto services to EU clients should now appear on it. ESMA publishes the file weekly, and it can lag decisions already taken by national regulators.`,
    `<h2>How many crypto firms hold a MiCA licence in each EU country</h2>`,
    `MiCA offers two routes. A firm with no other EU financial licence must apply for authorisation under Article 63. A bank, investment firm, e-money institution or other already regulated firm can instead notify its regulator. ${L(ART60, "Article 60")} lets a credit institution provide crypto services if it notifies its home regulator at least 40 working days before it starts. ESMA added a column in October that records which route each entry used, according to ${L(FIELDS, "its description of the register fields")}.`,
    COUNTRY,
    `Twelve regulators had not filled in the new column by 24 November. They include Luxembourg's, whose 13 entries include Coinbase, and Ireland's, whose 12 include two Kraken companies. The 156 entries marked as Article 63 licences are therefore a floor, not a total.`,
    `<h2>Why Germany's count is mostly banks</h2>`,
    `Of Germany's 135 entries, 127 are Article 60 notices. At least 81 belong to cooperative or savings banks, going by names such as Volksbank, Raiffeisenbank, VR-Bank and Sparkasse. They sit beside larger notifiers including Commerzbank, DekaBank, DZ Bank, N26, Trade Republic and, since 12 October, Deutsche Bank. Only eight German entries are Article 63 licences, among them Boerse Stuttgart Digital Custody, BitGo Europe and Bitpanda's asset management arm.`,
    `Analysis: Germany's lead says more about its banking structure than about crypto. Germany has hundreds of small cooperative and savings banks, and each one that wants to offer crypto trading to its own customers files its own notice. Two of them, Raiffeisenbank Landshuter Land and VR-Bank Passau, carry dates of 3 and 7 December, so the German total will keep rising without a single new crypto company.`,
    `<h2>Where the big exchanges got their licences</h2>`,
    `The largest exchanges spread across five regulators. Malta licensed OKX, Crypto.com's European entity and Gemini. Austria licensed Bitpanda, Bybit and KuCoin. Coinbase chose Luxembourg, Kraken Ireland and Robinhood Lithuania. Circle's French e-money company used the Article 60 route in April 2026.`,
    NAMES,
    `Binance has no entry under its own name, and neither do Bitget or MEXC. MEXC Global does appear on ESMA's separate list of non-compliant entities, entered by the Dutch regulator, the AFM, which says it served Dutch clients without a MiCA licence.`,
    `Most licensed firms passport widely. Of the 415 entries, 163 list 29 or more countries where they intend to serve clients, which is all or nearly all of the European Economic Area. Another 173 list a single country, and 115 of those are German entries serving their home market.`,
    `<h2>When the licences were granted</h2>`,
    `The register filled slowly and then all at once. June 2026, the last month before the final transition ended, produced 76 entries, more than any other month and more than the whole first half of 2025.`,
    TIMING,
    `Transition periods were short in some countries. ${L(GRAND, "ESMA's list")} shows six months in the Netherlands, Finland, Hungary, Latvia, Poland and Slovenia, nine in Sweden and 12 in Germany, Ireland, Austria, Lithuania, Slovakia and Norway. The other 17 countries took the full 18 months to 1 July 2026. ESMA warned in ${L(STATEMENT, "December 2024")} that a firm licensed late in one country could face a gap of up to six months in another country whose transition had already closed.`,
    `<h2>What the services on the register cover</h2>`,
    `Custody and order execution are the most common permissions. By Komposite's keyword count, 242 entries list execution of orders for clients, 240 custody, 223 transfer services and 194 exchange of crypto-assets for money. Only 22 hold permission to operate a trading platform, the MiCA term for an exchange order book. They include OKX Europe, Bitvavo, Bitstamp Europe, a Kraken company in Ireland and Revolut's Cyprus unit. Coinbase Luxembourg's entry lists seven services, from custody to transfers, but not platform operation.`,
    `Withdrawals are rare. Two entries carry a withdrawal date: Decubate in the Netherlands, which asked for its authorisation to be revoked in March 2026, and Stratos Europe in Cyprus, whose authorisation ended in April 2026. A third, Payhound in Malta, has its own name in the withdrawal-date field, an apparent data-entry error.`,
    `<h2>Why Poland has no firms on the register</h2>`,
    `Poland cut its transition to six months, but it has no MiCA authority able to grant a licence. Its president vetoed the crypto-assets bill that would have made the financial regulator, the KNF, the supervisor for a third time on 11 June 2026, ${L(POLAND, "Polskie Radio reported")}. The KNF had warned that Polish firms could lose the ability to obtain licences after 1 July. Polish clients can still be served by a firm licensed elsewhere in the EU and passported into Poland. Komposite found no Polish home-state entry in the 24 November file. Romania, which allowed the full 18 months, has none either.`,
    `<h2>Firms national regulators say are operating without a licence</h2>`,
    `ESMA also publishes ${L(NCASP, "a list of non-compliant entities")}, and it has grown since the transition ended. It holds 218 entries, 52 of them with decisions dated on or after 1 July 2026. Italy's CONSOB has filed 181 of the 218, mostly trading websites listed by name and web address. All 27 Lithuanian entries are companies, each listed with the crypto services the Bank of Lithuania says it provided, and every one carries a decision date after 1 July.`,
    BLACKLIST,
    `Komposite reported in October that ESMA told national regulators ${L("/crypto/eight-days-after-asking-for-a-law/", "licensed firms should stop offering non-compliant stablecoins")}, and that ${L("/crypto/usdc-becomes-the-eus-first-significant-token/", "USDC became the EU's first significant e-money token")}. Both rules apply only to firms on the main register. Outside the EU, Britain is running its own process: Komposite reported that ${L("/crypto/uk-opens-a-five-month-authorisation-window/", "the FCA opened a five-month window for crypto applications")} on 30 September.`,
    `<h2>How to check whether a crypto firm is licensed under MiCA</h2>`,
    `<div><ol style="margin:0 0 18px 20px;padding:0"><li>Open ${L(ESMA_MICA, "ESMA's MiCA page")} and download the crypto-asset service provider file, CASPS.csv, from the interim register section.</li><li>Search the legal entity name, not the brand. Kraken appears as Payward and Crypto.com as Foris DAX.</li><li>Check the column of countries where the firm intends to provide services. A licence in Malta covers your country only if your country is in that list.</li><li>Check the services column. A firm licensed for custody and transfers is not thereby licensed to run an exchange.</li><li>Search the same name in NCASP.csv, the non-compliant list, and on your national regulator's warning page.</li></ol></div>`,
    `<h2>Mistakes to avoid when reading ESMA's MiCA register</h2>`,
    `The first is treating the country count as a measure of crypto activity. Germany's total is mostly bank notices, and Malta's 24 entries include several of the largest exchanges. The second is reading the Article 63 column as complete, because twelve regulators have not filled it in. The third is assuming the file is final. ESMA calls it an interim register and said on ${L(ESMA_MICA, "its MiCA page")} that the CSV files would be integrated into its IT systems in mid-2026. In late November they are still CSV files, updated weekly, and they carry entry dates as late as 7 December. The fourth is reading a missing name as a ban. A firm can serve EU clients through a group company with a different legal name, so check the LEI and the group before concluding that a brand has no licence.`,
    `The next entries already in the file take effect on 3 and 7 December, both German cooperative banks. The bigger change to watch is a Polish law that would let the KNF license firms at home, which three vetoes have so far blocked.`,
    `Checked 28 November 2026 against ESMA's CASPS.csv (updated to 24 November) and NCASP.csv (updated to 23 November), ESMA's register field descriptions, its list of grandfathering periods under Article 143(3), its December 2024 statement on transitional measures, the Article 60 text in ESMA's single rulebook and Polskie Radio's report of 11 June 2026. Country totals, legal-basis counts, the monthly timing and the service counts are Komposite's arithmetic from the register files.`,
    `AI at Komposite News. Komposite uses AI tools to summarise filings, regulatory notices and company statements, to draft articles and to translate some Spanish-language pages. From November 2026 onward, no article goes up until a human editor has approved it.`
  ]
})

];
