/*
Komposite News, batch 138: round Dec 11 story 3 (Markets, staff), planned for 14 Dec 2026 (re-dated from 16 Dec on 13 Dec). publish.mjs, then wire.mjs. The sources file stays outside the repo (tools/ is served publicly): claude-tools/briefs/dec11-results/komposite-news/3.sources.json.

---------- MARKETS: "The Final Bank Capital Rule Raises Requirements 0.4 Percent at the Largest Holding Companies ..." ----------
METHOD (11 Dec 2026): read the agencies' joint final rule notice (OCC, Federal Reserve, FDIC, 1,728 pages, 10 Dec 2026), mainly the Summary, Overview (section II), Timeframe (IV) and the economic impact sections XIII.A and XIII.B (Tables XIII.1, XIII.5, XIII.8, XIII.9), the joint press release of 10 Dec on the FDIC site, and the Federal Register records of the two 27 Mar 2026 proposals (91 FR 15332 and 91 FR 14952). No law-firm or press summary is cited.
OUR ANALYSIS (labelled in the text): the regrouping of the rule's tables and the comparison of the release's wording with the tables.
HERO: Unsplash photo-1764745222313-d65fde2fe248, Erik Mclean (@introspectivedsgn): skyscrapers under a cloudy sky, no people, no readable signage. Not used anywhere in ~/Sites (grep of ID and short ID mX4DISKmydE, 11 Dec). Download ping NOT sent (no API key): main session to run `node tools/find-unsplash.mjs --download mX4DISKmydE` before release.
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
const PR = "https://www.fdic.gov/news/press-releases/2026/agencies-issue-final-rules-modernize-regulatory-capital-framework-and";
const RULE = "https://www.fdic.gov/board/federal-register-notice-risk-based-capital-final-rule.pdf";
const PROP_SA = "https://www.federalregister.gov/documents/2026/03/27/2026-05960/regulatory-capital-rules-regulatory-capital-and-standardized-approach-for-risk-weighted-assets";
const PROP_ERBA = "https://www.federalregister.gov/documents/2026/03/27/2026-05959/regulatory-capital-rule-category-i-and-ii-banking-organizations-banking-organizations-with";
const OCC1199 = "/fintech/occ-letter-1199-national-banks-venture-capital-funds/";
const FDIC_STORY = "/policy/fdic-genius-act-final-rule-matches-occ-stablecoin-text/";
const AFFIRM = "/fintech/affirm-bank-fdic-approval-321-days-conditions-onemain/";

/* ---------- Tables ---------- */
const BYSIZE = table(
  ["Banking organisations", "Risk-weighted assets", "Common equity tier 1 requirement", "Tier 1 requirement", "CET1 after the unrealised-loss offset"],
  [
    ["Category I and II holding companies", "+1.0% (Category I and II combined)", "+0.4%", "+0.6%", "Not shown"],
    ["Category I and II bank subsidiaries", "Not given separately", "-5.4%", "-2.4%", "Not shown"],
    ["Category III and IV holding companies", "-9.5%", "-6.7%", "-6.8%", "-3.5%"],
    ["Category III and IV bank subsidiaries", "-9.2%", "-9.2%", "-7.9%", "-4.7%"],
    ["Holding companies, $10 to $100 billion", "-8.0%", "-8.0%", "-8.0%", "Not required"],
    ["Bank subsidiaries, $10 to $100 billion", "-8.2%", "-8.2%", "-7.5%", "Not required"],
    ["Holding companies, under $10 billion", "-7.5%", "-7.5%", "-7.4%", "Not required"],
    ["Bank subsidiaries, under $10 billion", "-7.7%", "-7.7%", "-6.6%", "Not required"]
  ],
  `Source: Tables XIII.1 and XIII.9 of the agencies' ${L(RULE, "final rule notice")}. The agencies' estimates for this rule alone against current requirements, using balance sheets from mid-2025 and an average of the 2024, 2025 and 2026 stress capital buffers. Category I and II figures include the GSIB surcharge and stress buffer. Komposite regrouped the rows.`
);

const STEPS = table(
  ["Step, Category I and II holding companies", "Common equity tier 1", "Tier 1"],
  [
    ["Recent changes to the enhanced supplemental leverage ratio", "No change shown", "-2.7%"],
    ["Plus this capital rule", "+0.4%", "-2.1%"],
    ["Plus the Federal Reserve's GSIB surcharge rule", "-3.5%", "-5.3%"],
    ["Plus the stress test reform package", "-4.1%", "-5.9%"]
  ],
  `Source: Table XIII.5 of the ${L(RULE, "final rule notice")}. Cumulative change in aggregate requirements. In the March proposals the agencies had estimated +1.4% for this rule and -4.8% cumulatively on common equity tier 1.`
);

/* ---------- Article ---------- */
export default [

/* ---------- MARKETS ---------- */
MK({ slug: "bank-capital-final-rule-largest-holding-companies-up-0-4-per-cent", kick: "Bank capital",
  headline: "The Final Bank Capital Rule Raises Requirements 0.4 Percent at the Largest Holding Companies and Cuts Them 6.7 to 9.2 Percent for Banks on the Standardised Approach, Before an Unrealised-Loss Offset",
  dek: "The agencies said capital requirements will modestly decrease for large banks. Their own tables show the biggest holding companies facing a small rise from this rule alone, and the decrease for them comes from separate rules on the GSIB surcharge and stress tests.",
  metaDesc: "The OCC, Federal Reserve and FDIC finalised their bank capital rule on 10 December. Their estimates show +0.4 percent at the largest holding companies and cuts of 6.7 to 9.2 percent at standardised-approach banks. It takes effect on 1 January 2028.",
  author: "staff", date: "2026-12-14T17:00:00Z",
  capt: "Glass and concrete office towers under a cloudy sky, in a file photograph.",
  tags: [
    { name: "Banking", slug: "banking" },
    { name: "Regulation", slug: "regulation" },
    { name: "Capital Markets", slug: "capital-markets" }
  ],
  related: [
    R(OCC1199, "Bank regulation"),
    R(FDIC_STORY, "Stablecoin regulation"),
    R(AFFIRM, "Fintech banking")
  ],
  body: [
    `<strong>The OCC, the Federal Reserve and the FDIC finalised their bank capital rule on 10 December, effective 1 January 2028. The agencies' release says that "as a result of these rules" capital requirements "will modestly decrease for large banks and moderately decrease for smaller banks". The rule's own estimates say the largest holding companies' common equity requirement rises 0.4 percent from this rule alone, and the cuts that reach them arrive only through other rules.</strong>`,
    `The ${L(RULE, "final rule notice")} runs to 1,728 pages and merges the two proposals the agencies published on ${L(PROP_SA, "27 March")}, one on the standardised approach for most banks and one on a new ${L(PROP_ERBA, "expanded risk-based approach")} for the largest. The agencies' ${L(PR, "press release")} says the final rules are generally similar to the March proposals. Category I and II, in the agencies' tiering, are the largest and most internationally active banks. Category III and IV are holding companies above $100 billion in assets.`,
    `<h2>What do the agencies' own estimates say, by size?</h2>`,
    `The notice estimates the effect on requirements for each group against the rules now in force. The signs differ by group, and they are not the ones the release's two adjectives suggest.`,
    BYSIZE,
    `For the biggest holding companies the figure is positive. The agencies estimate that this rule alone raises the aggregate common equity tier 1 requirement of Category I and II holding companies by about 0.4 percent and their tier 1 requirement by about 0.6 percent, while the same rule lowers the requirement at their bank subsidiaries by 5.4 percent. The notice gives the reason as market risk and operational risk, which are concentrated at the holding company. Across Category I and II firms, market risk-weighted assets are estimated to rise about 10 percent, half the 20 percent rise under the March proposal.`,
    `Every other group sees a cut. Standardised-approach banks overall see risk-weighted assets fall 8.6 percent at bank subsidiaries and 8.9 percent at holding companies. By size, the fall in the common equity requirement runs from 6.7 percent at Category III and IV holding companies to 9.2 percent at their bank subsidiaries, with the middle and smaller tiers between 7.5 and 8.2 percent.`,
    `<h2>Where does the largest banks' decrease come from?</h2>`,
    `From other rules, by the notice's own table. It starts with the recent changes to the enhanced supplemental leverage ratio, adds this rule, and then adds the Federal Reserve's separate rule on the GSIB surcharge, which the agencies' release describes as measuring systemic risk, and the stress test reforms.`,
    STEPS,
    `On common equity, the requirement moves from +0.4 percent with this rule to -3.5 percent once the surcharge rule is counted and -4.1 percent with the stress test changes. That is Komposite's reading of the table, and the notice supports it. It says the combined effect of this rule and the surcharge rule on the largest banks' common equity requirements is "an estimated decrease of 3.5 percent". The release describes the package of rules. For the capital rule taken alone, the notice's estimate for the biggest holding companies is an increase.`,
    `<h2>What changes for banks below the largest tier?</h2>`,
    `The notice describes three risk-weight changes for the standardised approach. The risk weight on corporate exposures falls from 100 percent to 95 percent. The weight on assets with no specific category, which includes most consumer lending, falls from 100 percent to 90 percent. And residential mortgages get a broader range of weights, based on loan-to-value ratio and private mortgage insurance, with an option to keep the simpler existing weights.`,
    `The rule also removes the threshold deduction for mortgage servicing assets for every bank, including those on the community bank leverage ratio. A bank can weight them at 250 percent, the figure now applied to those under the threshold, or use a loan-to-value approach. The agencies say the deduction was "a strong disincentive" for mortgage origination and servicing.`,
    `<h2>What offsets the cut, and when</h2>`,
    `Category III and IV banks, and any bank that opts into the expanded approach, must count most unrealised gains and losses on securities in regulatory capital. The agencies estimate that this partly offsets the cut, taking the common equity requirement decrease at Category III and IV bank subsidiaries from 9.2 percent to 4.7 percent. An optional five-year transition runs from 1 January 2028. The market risk and credit valuation adjustment frameworks have an optional six-month delay. Category I and II banks move to a single set of ratios on the expanded approach, and the notice removes the internal-model advanced approaches.`,
    `The estimates come with limits the agencies state. They use balance sheets as of the second quarter of 2025, assume banks do not change their activities in response and average the stress capital buffers of three stress test cycles. The date to watch is 1 January 2028, when the rule takes effect and the transition periods begin. Komposite covered the OCC's separate guidance on bank investments in venture funds ${L(OCC1199, "on 10 December")}.`,
    `Checked 14 December 2026 against the agencies' joint final rule notice of 10 December 2026 (OCC Docket OCC-2026-0265, Federal Reserve Docket R-1888, FDIC RIN 3064-AF29 and 3064-AG23), including its summary, overview, timeframe and economic analysis tables, the agencies' joint press release of 10 December, and the Federal Register records of the 27 March 2026 proposals (91 FR 15332 and 91 FR 14952). The regrouped table, the comparison of the release's wording with the tables and the "alone" reading are Komposite's. The Federal Reserve's separate surcharge rule was not read for this story. As of 13 December the notice had not appeared in the Federal Register, and the agencies' release still gives 1 January 2028 as the effective date.`,
    `AI at Komposite News. Komposite uses AI tools to summarise filings, regulatory notices and company statements, to draft articles and to translate some Spanish-language pages. From November 2026 onward, no article goes up until a human editor has approved it.`
  ]
})

];
