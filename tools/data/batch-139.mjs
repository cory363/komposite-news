/*
Komposite News, batch 139: round Dec 13 story 1 (Markets, staff, headline), planned for 18 Dec 2026. publish.mjs, then wire.mjs. The sources file stays outside the repo (tools/ is served publicly): claude-tools/briefs/dec13-results/komposite-news/1.sources.json.

---------- MARKETS: "The SEC's Short-Selling Rewrite Would End Form SHO, Publish Only Totals on Securities Loans ..." ----------
METHOD (12 Dec 2026): read the SEC's two proposing releases of 11 December in full text (34-107135, 230 pages, and 34-107136, 259 pages), the two SEC rule pages, the Federal Register copy of the 3 December 2025 exemption order (2025-22158), the current eCFR text of 17 CFR 240.13f-2 and 240.10c-1a (as of 10 December 2026) and the SEC rulemaking activity list. No law-firm or press summary is cited.
OUR ANALYSIS (labelled in the text): the side-by-side tables, the benefit and cost arithmetic and the compliance-clock illustration.
HERO: Unsplash photo-1770461846516-b7e5993a8e4f, David Vives (@davidvives): New York Stock Exchange facade with flags, no people. Not used on any page in ~/Sites (grep of ID and short ID xnzSgqyP8Hs, 12 Dec; it sits only in Komposite's unsplash-pool.json candidate list). Download ping NOT sent (no API key): main session to run `node tools/find-unsplash.mjs --download xnzSgqyP8Hs` before release.
*/
import fs from "node:fs";

const P = (dir, sectionLabel, sectionHref, creditLine) => (o) => ({ dir, sectionLabel, sectionHref, ...o,
  photo: { file: "", origW: 1, origH: 1, alt: "", credit: "", capt: o.capt, creditLine } });
const MK = P("markets", "Markets", "markets", "Photograph via Unsplash");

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
const SHO = "https://www.sec.gov/files/rules/proposed/2026/34-107135.pdf";
const LOANS = "https://www.sec.gov/files/rules/proposed/2026/34-107136.pdf";
const SHO_PAGE = "https://www.sec.gov/rules-regulations/2026/12/s7-2026-43";
const LOANS_PAGE = "https://www.sec.gov/rules-regulations/2026/12/s7-2026-44";
const ORDER = "https://www.federalregister.gov/documents/2025/12/08/2025-22158/order-granting-temporary-exemptive-relief-pursuant-to-sections-13f3-and-36a1-of-the-securities";
const ECFR_13F2 = "https://www.ecfr.gov/current/title-17/section-240.13f-2";
const ECFR_10C1A = "https://www.ecfr.gov/current/title-17/section-240.10c-1a";
const ACTIVITY = "https://www.sec.gov/rules-regulations/rulemaking-activity";
const FR_SHO = "https://www.federalregister.gov/documents/2026/12/17/2026-25756/short-position-and-short-activity-reporting";
const FR_LOANS = "https://www.federalregister.gov/documents/2026/12/16/2026-25606/reporting-of-securities-loans";
const BANKCAP = "/markets/bank-capital-final-rule-largest-holding-companies-up-0-4-per-cent/";
const COMP = "/policy/the-sec-moves-to-retire-compensation-actually-paid/";
const XFER = "/markets/sec-transfer-agent-rules-proposal/";

/* ---------- Tables ---------- */
const SEEN = table(
  ["What the public sees", "Today's rules, as adopted in 2023", "The 11 December proposals"],
  [
    ["Short positions", "The SEC publishes, about a month after month-end, each stock's aggregate short position held by institutional managers that cross a reporting threshold ($10 million or 2.5 percent of shares outstanding for reporting companies, $500,000 for others)", "FINRA publishes twice a month, for every equity security, the aggregate short position in managers' accounts, with no threshold, plus the prior figure, the change in shares and percent, average daily volume and days to cover"],
    ["Daily short activity", "Net daily purchases or sales by those managers, aggregated, from Form SHO Information Table 2", "Dropped. Form SHO is rescinded"],
    ["Who files", "Institutional investment managers, on Form SHO within 14 days of month-end", "Broker-dealers, to FINRA, within two business days of the reporting settlement date"],
    ["Securities loans, loan by loan", "FINRA would publish each loan's data elements the morning after it is made, with the loan amount held back until the twentieth business day", "No loan-level data. Dropped"],
    ["Securities loans, aggregates", "Aggregate activity and distribution of loan rates for each security, daily", "Ticker plus a high, mid and low volume-weighted metric across loans outstanding, grouped by borrower type, by the end of the next business day"],
    ["Who reports loans", "Any covered person that agrees to a loan, or a reporting agent for it", "Only broker-dealers that are members of a national securities association (FINRA, today), settled loans only. Reporting agents eliminated"]
  ],
  `Sources: the SEC's ${L(SHO, "Release 34-107135")} and ${L(LOANS, "Release 34-107136")}, and the eCFR text of ${L(ECFR_13F2, "Rule 13f-2")} and ${L(ECFR_10C1A, "Rule 10c-1a")} as of 10 December 2026. Komposite built the side-by-side.`
);

const MONEY = table(
  ["The SEC's own estimate (2026 dollars)", "Rule 10c-1a, securities loans", "Rule 13f-2, short positions"],
  [
    ["One-time savings", "$1.226 billion", "$5.0 million to $19.8 million"],
    ["Annual savings", "$549 million", "$25.4 million to $100.5 million"],
    ["One-time cost", "None monetized", "$70.1 million"],
    ["Annual cost", "None monetized", "$2.13 million"],
    ["Present value of savings over 10 years, 7 percent", "$5.2 billion", "$165 million to $653 million (table)"],
    ["Entities counted", "1,294 roles across five entity types", "252 to 1,000 managers saving, 3,247 broker-dealers paying"]
  ],
  `Sources: Tables 3 and 4 of ${L(LOANS, "Release 34-107136")}, and Tables AMBAC 1, 2 and 3 of ${L(SHO, "Release 34-107135")}. The SEC says it cannot practicably monetize the loss of transparency under Rule 10c-1a.`
);

const CLOCK = table(
  ["Milestone", "Rule 10c-1a", "Rule 13f-2"],
  [
    ["Adopted 13 October 2023, first reports due", "2 January 2026, public data 2 April 2026", "Compliance from 2 January 2025, first Form SHO reports due 14 February 2025"],
    ["After the Fifth Circuit remand and the 3 December 2025 order", "Reporting 28 September 2028, public data 29 March 2029", "2 January 2028"],
    ["Proposed schedule, listed stocks", "FINRA rules proposed 4 months after a final rule takes effect, effective within 12 months, reporting at 24 months, public data within 90 days after", "No compliance date in the rule text"],
    ["Proposed schedule, over-the-counter stocks", "16, 24 and 36 months, public data within 90 days after", "Not applicable"],
    ["Komposite illustration: final rule effective 1 April 2027", "Listed-stock reporting from 2 April 2029, public data by 1 July 2029. OTC reporting April 2030", "Not computed"]
  ],
  `Sources: the ${L(ORDER, "3 December 2025 order")} as published in the Federal Register, and Part II.G of ${L(LOANS, "Release 34-107136")}. The 1 April 2027 effective date is Komposite's assumption, chosen only to show how the proposed clock runs.`
);

/* ---------- Article ---------- */
export default [

/* ---------- MARKETS ---------- */
MK({ slug: "sec-short-selling-rewrite-form-sho-securities-loans-2029", kick: "Short selling",
  headline: "The SEC's Short-Selling Rewrite Would End Form SHO, Publish Only Totals on Securities Loans and Start Loan Reporting in 2029 at the Earliest, for an Estimated $1.2 Billion Saved",
  dek: "Two proposals the SEC published on 11 December would replace the 2023 short-selling transparency rules with lighter ones. The agency's own tables show where the savings are, what the public would no longer see and why the dates move back.",
  metaDesc: "The SEC proposed on 11 December to rescind Form SHO and to limit Rule 10c-1a securities loan data to aggregates. Its estimates: $1.2 billion saved up front under 10c-1a, $70 million of cost under 13f-2, and loan reporting from 2029 at the earliest.",
  author: "staff", date: "2026-12-17T20:00:00Z",
  capt: "The columned facade of the New York Stock Exchange building with American flags, in a file photograph.",
  tags: [
    { name: "Regulation", slug: "regulation" },
    { name: "Capital Markets", slug: "capital-markets" },
    { name: "Transparency", slug: "transparency" }
  ],
  related: [
    R(COMP, "Disclosure"),
    R(BANKCAP, "Bank capital"),
    R(XFER, "Market structure")
  ],
  body: [
    `<strong>The SEC proposed on 11 December to rescind Form SHO and to cut Rule 10c-1a, its 2023 securities lending rule, down to published totals. By the agency's own estimate the lending change alone saves about $1.2 billion up front and $549 million a year, and the cost of less transparency is not put in dollars.</strong>`,
    `The two proposals are ${L(SHO_PAGE, "File S7-2026-43")}, which would replace Rule 13f-2 and Form SHO, and ${L(LOANS_PAGE, "File S7-2026-44")}, which would amend Rule 10c-1a. The SEC adopted both rules on 13 October 2023. A federal appeals court sent both back in August 2025, without striking them down, so the agency could weigh their combined economic cost. The ${L(SHO, "short position release")} runs 230 pages and the ${L(LOANS, "securities loan release")} 259. The Federal Register printed the ${L(FR_LOANS, "securities loan proposal")} on 16 December and the ${L(FR_SHO, "short position proposal")} on 17 December, and comments on both are due by 16 February 2027.`,
    `<h2>What would the public see instead?</h2>`,
    `Less about who is short and how fast, and more about how much stock is short and how often. Under Rule 13f-2 as adopted, institutional managers over a threshold would report each month on Form SHO, and the SEC would publish aggregates about a month later, including each day's net activity. The proposal moves the job to broker-dealers and to FINRA, the only national securities association registered today. The SEC says the change uses the machinery that already collects short interest twice a month under FINRA Rule 4560.`,
    SEEN,
    `Two things stand out in the table. The proposed short position data would be broader than today's, since the proposal drops the reporting thresholds, which the release says would add some noise. And the securities loan data would be narrower: no loan-level lines, no loan amounts, only a ticker and three volume-weighted rate points by borrower type. The release's reason is that loan-by-loan data "may indicate the initiation of a short position", in the words of market participants it cites. It names a May 2026 SIFMA letter as the source of several changes, including next-day reporting and settled loans only.`,
    `<h2>Is this a new idea?</h2>`,
    `No, and the release says so. When the SEC adopted Rule 13f-2 in 2023 it considered having FINRA collect and publish the short interest of managers separately from everyone else's, and set the idea aside. Its 2023 reasoning, as the new release restates it, was that the managers' positions would overlap heavily with total short interest and that the approach would reveal less about how concentrated large positions were, though it would likely be cheaper. The new release says that alternative "should be reconsidered", citing the court's remand, continuing complaints from market participants and a presidential memorandum of January 2025 that directed agencies to consider postponing rules not yet in effect. The trade is the one the 2023 release already described: less visibility into large positions in return for lower cost.`,
    `<h2>What do the SEC's numbers say?</h2>`,
    `That the savings sit almost entirely in securities lending. Rule 10c-1a would save $1.226 billion in one-time costs and $549 million a year across 1,294 entity roles, with broker-dealers acting as lenders or borrowers accounting for 47 percent of both totals by Komposite's arithmetic ($579.8 million of the one-time figure, $260.9 million of the annual). Present value of the savings over ten years is $6.0 billion at a 3 percent discount rate and $5.2 billion at 7 percent.`,
    MONEY,
    `Rule 13f-2 runs the other way at the start. The release counts $70.1 million of one-time cost against at most $19.8 million of one-time savings, because it assumes managers had already spent about 85 percent of what Form SHO required before the SEC exempted them a week before the first report was due. The largest line is a one-time assessment by each of 3,247 broker-dealers of whether it has manager customers with short positions: $19,000 each, or $61.7 million, 88 percent of the one-time total by Komposite's arithmetic. Annual savings then run between $25.4 million and $100.5 million against $2.13 million of annual cost. Komposite's undiscounted payback: between about six months, on the high savings case, and 2.8 years on the low one.`,
    `Two cautions about the numbers. The tables are rule by rule. The releases describe the combined effect on transparency in words and say adopting both would have a "cumulative effect" in reducing the risk of revealing short sellers' identities and strategies, which is the question the court sent back. And the short position release gives two sets of present values for its benefits: $225 million to $890 million at 3 percent in the text, $200 million to $791 million in Table AMBAC 3. The tables are the ones used in the money table above.`,
    `<h2>What does the SEC say it would give up?</h2>`,
    `The lending release is open about it. Securities loans matter to short sellers because, in the release's description, the main reason for a wholesale loan is to settle a customer's short sale, when a broker-dealer has no shares of its own to deliver. Publishing only aggregates, the release says, would reduce customers' ability to benchmark loan terms and ease competitive pressure on broker-dealers, which may leave borrowing costs higher than the 2023 rule would have. Higher borrowing costs make shorting dearer, and the release says that may slow the point at which negative information reaches prices. It expects the effect to concentrate in hard-to-borrow stocks and in stocks where borrowing costs vary widely.`,
    `Narrowing the rule to certain equity securities also takes fixed-income securities lending out of it. The release says that reduces transparency in that market and may raise financing costs for banks, by an amount it calls likely small next to the other drivers of bank funding costs. Among the five alternatives it weighs, the first would add loan volume to the published rates: shares on loan and the number of loans behind each rate band, after a lag of at least ten business days. The release says that would help readers judge whether a rate rests on many loans or a handful, since non-cash-collateralized wholesale loans are far fewer than cash-collateralized ones and thin categories swing on sampling variation alone. It lists the cost as a higher risk of leaking short sellers' strategies, plus extra work for FINRA.`,
    `<h2>When would any of it start?</h2>`,
    `Later than the schedule now in force. Both rules sit under temporary exemptions the SEC issued on ${L(ORDER, "3 December 2025")}: Rule 13f-2 and Form SHO until 2 January 2028, and Rule 10c-1a reporting until 28 September 2028 with public data from 29 March 2029.`,
    CLOCK,
    `The proposed lending clock starts at the effective date of a final rule, not at a calendar date. For listed stocks, covered persons would report on the first business day 24 months after it. A final rule would have had to take effect by 28 September 2026 to make the current reporting date, and that date has passed. Comments close on 16 February 2027, and a final rule would come after the SEC weighs them. On that arithmetic, which is Komposite's, listed-stock loan reporting lands in 2029 at the earliest and over-the-counter reporting a year after it. The short position release proposes no compliance date in its rule text, and the existing exemption date of 2 January 2028 stays in place until the SEC acts.`,
    `<h2>What stays open?</h2>`,
    `Whether the lighter rules would still do what Congress asked. The Dodd-Frank Act told the SEC to make short sale data public at least monthly, and the 2023 rule was the SEC's answer. The proposed version meets the monthly test on its face, with data twice a month, but only for positions in managers' accounts. The securities loan rule rests on a different Dodd-Frank section, and the release says reporting by FINRA-member broker-dealers should capture "the vast majority of loans of equity securities".`,
    `The short position release asks whether managers, or customers generally, should have to identify themselves to their broker-dealers, a question that matters because the report depends on a broker-dealer knowing which accounts belong to managers. It also asks whether a safe harbor should protect a broker-dealer that uses best efforts to identify them, whether two business days is enough time to report, and whether one year of retained history is enough.`,
    `The date to watch is 16 February 2027, when comments on both proposals are due. Another SEC proposal, the executive pay disclosure rewrite that ${L(COMP, "Komposite reported on 17 November")}, is already open for comment until 19 January 2027.`,
    `Checked 17 December 2026 against the SEC's proposing releases 34-107135 (File S7-2026-43, RIN 3235-AN72) and 34-107136 (File S7-2026-44, RIN 3235-AN73) of 11 December 2026, the SEC rule pages for both files, the Federal Register notices of both proposals (2026-25606 of 16 December and 2026-25756 of 17 December), the Federal Register copy of the Commission's order of 3 December 2025, the eCFR text of 17 CFR 240.13f-2 and 240.10c-1a as of 10 December 2026 and the SEC rulemaking activity list. The side-by-side tables, the shares and the payback arithmetic and the illustrative 1 April 2027 effective date are Komposite's. The SEC fact sheets and FINRA's SLATE rules were not read for this story.`,
    `AI at Komposite News. Komposite uses AI tools to summarise filings, regulatory notices and company statements, to draft articles and to translate some Spanish-language pages. From November 2026 onward, no article goes up until a human editor has approved it.`
  ]
})

];
