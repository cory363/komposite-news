/*
Komposite News, batch 136: round Dec 11 story 1 (HEADLINE, Policy, staff), planned for 12 Dec 2026. publish.mjs, then wire.mjs. The sources file stays outside the repo (tools/ is served publicly): claude-tools/briefs/dec11-results/komposite-news/1.sources.json.

---------- POLICY (HEADLINE): "The FDIC Finished Its Stablecoin Rule by Moving to the OCC's Text ..." ----------
METHOD (11 Dec 2026): read the FDIC press release and the 365-page final rule notice (board approval 10 Dec 2026, RIN 3064-AG19 and AG20) in full where cited, including the regulatory text for 12 CFR 303.252, 330.3(k), 330.11(a)(3) and part 350. Read the OCC final rule (91 FR 67000, 23 Oct 2026, regulatory text for 12 CFR part 15) and OCC Bulletin 2026-50. FDIC April proposal described from the final rule's own account of it and checked against Federal Register metadata (91 FR 18534). 12 U.S.C. 5903 read for the yield and insurance wording. No law-firm or press summary is cited.
OUR ANALYSIS (labelled in the text): the side-by-side tables, the $250,000 arithmetic and the earliest-approval date.
HERO: Unsplash photo-1793857253320-1e771ed11cbe, Karolina Bobek (@karolinabobek): the U.S. Department of the Treasury building in Washington, no people. Not used anywhere in ~/Sites (grep of ID and short ID 2Xndqkf2BMI, 11 Dec). No Unsplash API key in this session, so the download ping was NOT sent: main session to run `node tools/find-unsplash.mjs --download 2Xndqkf2BMI` before release.
*/
import fs from "node:fs";

const P = (dir, sectionLabel, sectionHref, creditLine) => (o) => ({ dir, sectionLabel, sectionHref, ...o,
  photo: { file: "", origW: 1, origH: 1, alt: "", credit: "", capt: o.capt, creditLine } });
const PO = P("policy", "Policy", "policy", "Photograph via Unsplash");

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
const FDIC_PR = "https://www.fdic.gov/news/press-releases/2026/fdic-board-approves-final-rule-implementing-genius-act";
const FDIC_RULE = "https://www.fdic.gov/board/federal-register-notice-genius-ppsi.pdf";
const FDIC_PROP = "https://www.federalregister.gov/documents/2026/04/10/2026-06974/genius-act-requirements-and-standards-for-fdic-supervised-permitted-payment-stablecoin-issuers-and";
const OCC_FR = "https://www.federalregister.gov/documents/2026/10/23/2026-21706/implementing-the-guiding-and-establishing-national-innovation-for-us-stablecoins-act-for-the";
const OCC_B = "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html";
const ACT = "https://www.law.cornell.edu/uscode/text/12/5903";
const OCC_STORY = "/policy/the-occ-finalises-its-stablecoin-rule-and-keeps-rewards-open/";
const FED_STORY = "/fintech/two-hundred-and-seventy-seven-questions/";
const ARITH_STORY = "/fintech/the-charter-picks-the-arithmetic/";
const USD1_STORY = "/crypto/usd1-depeg-who-can-redeem-bitgo-reserves-genius-act/";

/* ---------- Tables ---------- */
const MOVED = table(
  ["Provision", "FDIC proposal, 10 April 2026", "FDIC final rule, 10 December 2026", "OCC final rule, 21 October 2026"],
  [
    ["Interest or yield paid by others", "A rebuttable presumption against yield paid through affiliates and related third parties", "Presumption dropped. Section 350.3(b)(4) repeats the statute's ban on yield paid \"solely in connection with the holding, use, or retention\" of a coin", "Presumption dropped, ban repeated in section 15.10"],
    ["What counts as capital", "Common equity tier 1 and additional tier 1 capital on bank definitions, no deductions, no subordinated debt", "Stockholders' equity under GAAP, less goodwill and other intangibles, deferred tax assets net of valuation allowances, and equity-funded backstop assets", "GAAP equity less the same three deductions (section 15.40)"],
    ["Operational backstop", "12 months of expenses", "12 months of expenses, of which up to 50% may be funded by qualifying subordinated debt. One-time costs can be excluded with FDIC approval, and an acquirer adds the target's expenses", "12 months of expenses, same 50% debt limit"],
    ["Reserve list", "Seven categories, from currency and Federal Reserve balances to Treasuries of 93 days or less, repo and government money funds, and no catch-all for other federal assets", "Adds \"any other similarly liquid Federal Government-issued asset\" if the FDIC approves it (section 350.4(f)(8))", "Same category (section 15.11(b)(7))"],
    ["Counterparty limit", "No more than 40% of reserve assets with any one eligible financial institution, measured each business day", "No more than 40% with any one counterparty of any kind, every day, except the US government and centrally cleared repo. Assets held in custody do not count (section 350.4(g))", "40% limit with the same exceptions (section 15.11(c)(2))"]
  ],
  `Sources: the FDIC's description of its proposal and the regulatory text in ${L(FDIC_RULE, "the final rule notice")}, and the regulatory text of ${L(OCC_FR, "the OCC's final rule")}. Komposite's side-by-side. The proposal column follows the FDIC's own account of what it proposed.`
);

const STILL = table(
  ["Point", "FDIC, section", "OCC, section"],
  [
    ["Notice of a run (requests above 10% of outstanding issuance in 24 hours)", "\"Immediate notice to the FDIC\" (350.5(d)(1))", "Notice \"within 24 hours\" (15.12(d)(1))"],
    ["Deadline for the monthly reserve report", "By close of business on the last day of the month (350.4(h))", "By noon on the last day of the month (15.11(e))"],
    ["Who may apply", "A subsidiary of an insured state nonmember bank or state savings association (303.252(a))", "National banks, federal savings associations and federal branches and their subsidiaries, plus nonbank federal qualified issuers, foreign issuers and some state qualified issuers (section 15.1(b))"],
    ["Deposit insurance wording", "Amends 12 CFR part 330: reserve deposits are the issuer's, tokenised deposits are deposits (330.11(a)(3), 330.3(k))", "No equivalent, because the OCC does not write insurance rules"]
  ],
  `Sources: regulatory text of ${L(FDIC_RULE, "the FDIC rule")} and ${L(OCC_FR, "the OCC rule")}. Both rules define the trigger the same way, as requests above 10 percent of outstanding issuance value in a single 24-hour period.`
);

/* ---------- Article ---------- */
export default [

/* ---------- POLICY (HEADLINE) ---------- */
PO({ slug: "fdic-genius-act-final-rule-matches-occ-stablecoin-text", kick: "Stablecoin regulation",
  headline: "The FDIC Finished Its Stablecoin Rule by Moving to the OCC's Text: Five Changes From April, Two Differences That Remain and $250,000 of Insurance",
  dek: "The FDIC board approved its GENIUS Act rule on 10 December. Against its own April proposal it dropped the yield presumption, rebuilt its capital definition and took on the OCC's backstop. It still wants notice of a run sooner than the OCC does, and it says reserve deposits are insured to the issuer, not to coin holders.",
  metaDesc: "The FDIC's final GENIUS Act rule takes effect 18 January 2027. It matches the OCC on yield, capital and the backstop, differs on run notice, and insures reserve deposits to the issuer only.",
  author: "staff", date: "2026-12-12T14:00:00Z",
  capt: "The United States Department of the Treasury building in Washington under a clear sky, in a file photograph.",
  tags: [
    { name: "Stablecoins", slug: "stablecoins" },
    { name: "Regulation", slug: "regulation" },
    { name: "Banking", slug: "banking" }
  ],
  related: [
    R(OCC_STORY, "Regulation"),
    R(ARITH_STORY, "Stablecoins"),
    R(USD1_STORY, "Stablecoins")
  ],
  body: [
    `<strong>The Federal Deposit Insurance Corporation's board approved its final GENIUS Act rule on 10 December, effective 18 January 2027, and on yield, capital and the operational backstop it now sits where the OCC's October rule does. The FDIC still asks an issuer to tell it about a run sooner than the OCC does, and it says money held at a bank as stablecoin reserves is insured to the issuer, not to the people holding the coins.</strong>`,
    `The rule is a ${L(FDIC_RULE, "365-page notice")} that merges two proposals, one on applications published on 19 December 2025 and one on prudential standards published on ${L(FDIC_PROP, "10 April 2026")}. The ${L(FDIC_PR, "FDIC's press release")} describes it as a framework for FDIC-supervised institutions to issue payment stablecoins through subsidiaries. The notice itself says the FDIC "endeavored to align many of the requirements and standards" with the OCC, whose ${L(OCC_FR, "final rule")} appeared in the Federal Register on 23 October and which Komposite ${L(OCC_STORY, "reported when it was announced")}.`,
    `The scope is narrower than the OCC's. Only a subsidiary of an insured state nonmember bank or state savings association can apply to the FDIC. At 30 June 2026 the FDIC insured 4,247 institutions and was the primary federal regulator of 2,667 of them. For its cost estimates it assumes about 10 applications a year and five to 30 issuers within three years, and says it has no operating history to check that against.`,
    `<h2>What did the FDIC change from its April proposal?</h2>`,
    `Five provisions moved. On yield the notice says the FDIC is aligning with the OCC because it holds that "a consistent standard" across issuers is "particularly important in this case". The proposal had carried a rebuttable presumption that payments to coin holders from affiliates and related third parties were prohibited yield. The FDIC now says the presumption "could cause significant confusion" and may have been "both too narrow and too broad". What remains is the statute's sentence, now ${L(ACT, "12 U.S.C. 5903(a)(11)")}, repeated in section 350.3(b)(4), plus the FDIC's reserved power to act against evasion.`,
    MOVED,
    `The capital change is the one that reads least like a tweak. In April the FDIC defined issuer capital with the common equity tier 1 and additional tier 1 categories used for banks. The final rule discards that for GAAP stockholders' equity, less goodwill and other intangibles, deferred tax assets and the part of the operational backstop that equity pays for. The FDIC says the new definition is simpler for issuers to apply and "substantively consistent" with the OCC. Debt that meets nine conditions, including a five-year minimum maturity, subordination to coin holders and no funding from affiliates other than the parent bank, may fund up to half of the 12-month backstop. The $5 million floor, held for 36 months by a new issuer, and the 12 months of expenses are the same figures the OCC used, and both were already in the FDIC's April proposal.`,
    `<h2>Where do the two rules still differ?</h2>`,
    `Mostly in timing language and in who may apply. Both rules define a significant redemption request the same way, as requests above 10 percent of outstanding issuance value within 24 hours, and both allow the regulator to extend the two-business-day redemption deadline. The FDIC requires "immediate notice". The OCC gives 24 hours. The FDIC rule does not say what "immediate" means in hours.`,
    STILL,
    `The monthly reserve report is a smaller gap with the same flavour. Both agencies use a similar template, which has separate lines for insured and uninsured deposits and for average tenor and custody location, but the FDIC allows until close of business and the OCC until noon.`,
    `<h2>Why reserve deposits are insured to the issuer, not to the holders</h2>`,
    `The FDIC amended its deposit insurance rules in part 330 so that deposits held as reserves for a payment stablecoin are "deposits of the stablecoin issuer" and are treated as corporate deposits. The notice gives the reason in the statute's words. Payment stablecoins may not be "subject to deposit insurance by the Federal Deposit Insurance Corporation", and it is unlawful to say they are. Pass-through coverage, which lets a third party's customers each count for the $250,000 limit, requires funds owned by others, and the FDIC says reserve assets belong to the issuer, even though coin holders have first claim on them if it fails.`,
    `Komposite's arithmetic shows how little that leaves. The rule limits exposure to any one counterparty to 40 percent of reserves, with exceptions for the US government and centrally cleared repo. An issuer with $1 billion of coins in circulation that kept the full 40 percent, $400 million, on deposit at one insured bank would have $250,000 of it covered there, about 0.06 percent, because all of its corporate deposits at that bank are added together. The monthly report shows the split between insured and uninsured deposits. Reserves must still equal or exceed coins outstanding at all times.`,
    `Tokenised deposits are treated differently. New section 330.3(k) says the technology a bank uses to record a deposit "does not affect whether those liabilities constitute 'deposits'", so a tokenised deposit has the same coverage as any other. That is the line between a stablecoin and a bank's own token, and the FDIC chose to draw it in the insurance rule.`,
    `<h2>What does an applicant face on 18 January?</h2>`,
    `The FDIC has 30 days to say whether an application is substantially complete and 120 days after a complete one to approve or deny it, and silence counts as approval. If an application filed on 18 January 2027 were complete on arrival, the earliest deemed-approval date would be 18 May 2027. That is Komposite's count. The notice allows a denied applicant 30 days to ask for a hearing.`,
    `The FDIC puts a price on the paperwork, not the capital. It estimates 80 hours and $13,146 to prepare an application, 378 hours and $60,737 for a new issuer's initial reporting, recordkeeping and disclosure work, and 905 hours and $106,864 for ongoing compliance. The $5 million capital floor and the backstop of 12 months of expenses come on top.`,
    `<h2>What the final rule leaves for later</h2>`,
    `The FDIC did not finalise its Bank Secrecy Act and sanctions proposal of 5 June, and says it will do so separately. It expects the joint customer identification rule to be finalised "in the near future", plans to finalise reporting forms so they take effect on 18 January, and is considering further rules for its role if an issuer fails. Komposite described the Federal Reserve's two proposals in ${L(FED_STORY, "September")} and the ${L(ARITH_STORY, "capital numbers the agencies had proposed")} the same month. Neither is covered here. How the OCC and the FDIC read the yield ban in a real rewards programme will be known only after the first approvals.`,
    `Checked 11 December 2026 against the FDIC's press release of 10 December, the FDIC final rule notice (RIN 3064-AG19 and AG20) including the regulatory text for 12 CFR 303.252, 330.3, 330.11 and part 350, the OCC's final rule (91 FR 67000, 23 October 2026) and OCC Bulletin 2026-50, the Federal Register record for the FDIC's April proposal (91 FR 18534) and 12 U.S.C. 5903. The FDIC's description of its own proposal is taken from the final notice. The side-by-side tables, the $250,000 example and the 18 May date are Komposite's calculations or readings. The Federal Reserve and NCUA rules were not checked for this story.`,
    `AI at Komposite News. Komposite uses AI tools to summarise filings, regulatory notices and company statements, to draft articles and to translate some Spanish-language pages. From November 2026 onward, no article goes up until a human editor has approved it.`
  ]
})

];
