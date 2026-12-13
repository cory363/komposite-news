/*
Komposite News, batch 137: round Dec 11 story 2 (Fintech, staff), released 13 Dec 2026. publish.mjs, then wire.mjs. The sources file stays outside the repo (tools/ is served publicly): claude-tools/briefs/dec11-results/komposite-news/2.sources.json.

---------- FINTECH: "Affirm Bank Gets FDIC Deposit Insurance 321 Days After It Applied ..." ----------
METHOD (11 Dec 2026): read the FDIC Order and Statement for Affirm Bank (10 Dec 2026) and for OneMain Bank (17 Nov 2026) in full, the two FDIC press releases, the FDIC pending-applications page (as of 8 Dec 2026), Affirm's 10-Q for the quarter ended 30 Sep 2026 (Note 4 loan figures) and its shareholder letter (GMV, funding capacity), and the BPI/ICBA and NCRC comment letters of 25 Feb 2026 on the application. No law-firm or press summary is cited.
OUR ANALYSIS (labelled in the text): the side-by-side table, the day count and the leverage-ratio arithmetic.
HERO: Unsplash photo-1763872011479-aa293bf083a8, Money Knack (@moneyknack): red "buy now!" key on a computer keyboard, no people. Not used anywhere in ~/Sites (grep of ID and short ID Dl0ZuNo6wwA, 11 Dec). Download ping NOT sent (no API key): main session to run `node tools/find-unsplash.mjs --download Dl0ZuNo6wwA` before release.
*/
import fs from "node:fs";

const P = (dir, sectionLabel, sectionHref, creditLine) => (o) => ({ dir, sectionLabel, sectionHref, ...o,
  photo: { file: "", origW: 1, origH: 1, alt: "", credit: "", capt: o.capt, creditLine } });
const FT = P("fintech", "Fintech", "fintech", "Photograph via Unsplash");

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
const AF_PR = "https://www.fdic.gov/news/press-releases/2026/fdic-approves-deposit-insurance-application-affirm-bank-henderson-nevada";
const AF_ORDER = "https://www.fdic.gov/affirm-bank-order-and-statement.pdf";
const OM_PR = "https://www.fdic.gov/news/press-releases/2026/fdic-approves-deposit-insurance-application-onemain-bank-west-valley-city";
const OM_ORDER = "https://www.fdic.gov/onemain-bank-order-and-statement.pdf";
const PENDING = "https://www.fdic.gov/bank-examinations/summary-new-deposit-insurance-application-activities";
const AF_10Q = "https://www.sec.gov/Archives/edgar/data/1820953/000162828026071153/afrm-20260930.htm";
const AF_LETTER = "https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm";
const BPI = "https://bpi.com/bpi-and-icba-comment-on-affirm-banks-application-for-deposit-insurance/";
const NCRC = "https://ncrc.org/ncrc-comment-in-opposition-to-affirm-holdings-inc-application-for-federal-deposit-insurance/";
const CHIME = "/fintech/chime-buys-the-bank-it-was-renting/";
const RAIN = "/fintech/rain-applies-for-the-charter-the-community-banks-are-suing-over/";
const FDIC_STORY = "/policy/fdic-genius-act-final-rule-matches-occ-stablecoin-text/";

/* ---------- Table ---------- */
const COMPARE = table(
  ["Term", "Affirm Bank, order of 10 December", "OneMain Bank, order of 17 November"],
  [
    ["Charter and home", "Nevada thrift company, Henderson", "Utah industrial bank, West Valley City"],
    ["Initial paid-in capital", "Not less than $350,000,000", "Not less than $341,000,000"],
    ["Leverage ratio", "At least 15%", "At least 15%"],
    ["Parent agreements", "Capital and Liquidity Maintenance Agreement and Parent Company Agreement with the FDIC", "The same two agreements, signed by two parent companies"],
    ["What it will lend", "Unsecured consumer instalment and buy-now-pay-later loans nationwide, online, to prime and subprime borrowers, plus virtual cards and NOW accounts", "Unsecured personal, auto-secured and auto purchase loans and credit cards, funded by brokered deposits and a nominal amount of retail savings. Most loans sold to OneMain within two days"],
    ["Conditions in the order", "15", "20"],
    ["Community Reinvestment Act plan", "Not named in the order", "Condition: a CRA strategic plan approved by the FDIC before opening"],
    ["Conditions on dealings with the parent", "A condition that the parts of the loan purchase agreement covering the required reserve account cannot change without FDIC approval", "Independent third-party valuation of the initial loan transfer and a market-terms analysis of the sale and service agreements"],
    ["Other terms", "12-month expiry, Nevada approval needed, pre-opening visit", "12-month expiry, Utah approval needed, pre-opening visit, compliance with a 2023 CFPB consent order on add-on products"]
  ],
  `Sources: the FDIC's ${L(AF_ORDER, "Affirm Bank order and statement")} and ${L(OM_ORDER, "OneMain Bank order and statement")}. Condition counts and the side-by-side are Komposite's.`
);

/* ---------- Article ---------- */
export default [

/* ---------- FINTECH ---------- */
FT({ slug: "affirm-bank-fdic-approval-321-days-conditions-onemain", kick: "Fintech banking",
  headline: "Affirm Bank Gets FDIC Deposit Insurance 321 Days After It Applied, With a $350 Million Capital Floor and 15 Conditions to OneMain's 20",
  dek: "The FDIC approved the buy-now-pay-later lender's Nevada thrift company on 10 December. Set against the OneMain Bank order from 17 November, the capital and leverage terms match, and the Community Reinvestment Act condition does not.",
  metaDesc: "The FDIC approved Affirm Bank on 10 December with $350 million of paid-in capital and a 15 percent leverage ratio. OneMain's order of 17 November had $341 million, the same ratio and 20 conditions.",
  author: "staff", date: "2026-12-13T17:00:00Z",
  capt: "A red buy now key on a computer keyboard, in a file photograph.",
  tags: [
    { name: "Banking", slug: "banking" },
    { name: "Lending", slug: "lending" },
    { name: "Fintech", slug: "fintech" }
  ],
  related: [
    R(CHIME, "Fintech"),
    R(RAIN, "Fintech"),
    R(FDIC_STORY, "Stablecoin regulation")
  ],
  body: [
    `<strong>The FDIC board approved deposit insurance for Affirm Bank on 10 December, 321 days after the application arrived on 23 January. The order requires $350 million of paid-in capital and a leverage ratio of at least 15 percent, the same ratio it set for OneMain Bank 23 days earlier, but it carries 15 conditions to OneMain's 20 and does not name the Community Reinvestment Act.</strong>`,
    `The ${L(AF_PR, "FDIC's press release")} calls Affirm Bank a Nevada-chartered thrift company and likens the charter to an industrial loan company. It will be a wholly owned subsidiary of Affirm Holdings, the Nasdaq-listed buy-now-pay-later company. The application was received on 23 January 2026, according to the FDIC's ${L(PENDING, "list of pending applications")}, current to 8 December. The day count is Komposite's. The ${L(AF_ORDER, "order and statement")} are dated 10 December.`,
    `<h2>What will Affirm Bank be allowed to do?</h2>`,
    `According to the FDIC's statement, it will make unsecured consumer instalment loans and buy-now-pay-later loans nationwide, online, to prime and subprime borrowers. It will have no physical locations. It will issue virtual card numbers that pay a merchant after a consumer takes a loan, and it will offer negotiable order of withdrawal (NOW) accounts through a website and a mobile app. A majority of its directors must be independent of Affirm Holdings. The parent will sign a Capital and Liquidity Maintenance Agreement and a Parent Company Agreement, the second of which gives the FDIC reporting and examination rights over a parent that is not under consolidated federal bank supervision.`,
    `<h2>How do the Affirm and OneMain orders compare?</h2>`,
    `The FDIC ${L(OM_PR, "approved OneMain Bank")} on 17 November, a Utah industrial bank for a consumer finance company that makes personal loans, car loans and credit cards. The two orders read as cousins. Both start from initial paid-in capital of more than $340 million, both hold the bank to a 15 percent leverage ratio, both require the same two parent agreements, both bar changes to the board or senior officers for three years without the FDIC's written non-objection and both lapse if insurance has not taken effect within 12 months.`,
    COMPARE,
    `The differences follow the businesses. OneMain's bank will sell most of the loans it originates to OneMain within two days and will take on loans from OneMain when it opens, so the FDIC asked for a third-party valuation of the loans moving in and a review of whether the sale and service agreements are on market terms. It also required the bank and its affiliates to follow a 2023 consent order from the Consumer Financial Protection Bureau on add-on products if the bank finances them. Affirm's order has a narrower safeguard around the same relationship. Condition 9 bars the bank or any other party from ending or changing the parts of its Intercompany Loan Purchase and Sale Agreement that relate to the required reserve account without the FDIC's approval.`,
    `<h2>What does a 15 percent leverage ratio on $350 million allow?</h2>`,
    `The leverage ratio is defined in the FDIC's capital regulations, 12 CFR part 324, as tier 1 capital divided by average total assets. If all $350 million counted as tier 1 capital on opening day, a 15 percent floor would let the bank carry about $2.3 billion of average assets (350 divided by 0.15). That is Komposite's arithmetic and it ignores retained earnings, losses and any later capital from the parent. OneMain's $341 million gives about $2.27 billion on the same assumption.`,
    `Set that against Affirm's size. In its ${L(AF_10Q, "10-Q for the quarter ended 30 September")}, Affirm said it bought $11.8 billion of loans from its originating bank partners in the three months, up from $8.7 billion a year earlier, and directly originated $2.7 billion, up from $1.9 billion. Its ${L(AF_LETTER, "shareholder letter")} reported gross merchandise volume of $14.4 billion for the quarter and funding capacity of $31.7 billion. On those figures, the bank's opening-day balance sheet limit would be about a fifth of one quarter's partner purchases. The documents do not say how much of its lending Affirm will move to the bank, or when.`,
    `<h2>What the objectors asked for, and what the order says</h2>`,
    `The application drew opposition. In a letter of 25 February, the ${L(BPI, "Bank Policy Institute and the Independent Community Bankers of America")} said the FDIC should not insure any industrial bank applicant until Congress closes the exemption that lets a commercial parent own an insured bank without consolidated supervision. The ${L(NCRC, "National Community Reinvestment Coalition")} wrote on the same day that the application's assessment area covered only the Las Vegas-Henderson-North Las Vegas metro area for a bank that would operate nationally, and asked the FDIC to reject it unless Affirm strengthened its plan.`,
    `The FDIC approved without a condition that names a Community Reinvestment Act plan. Its statement says the bank's plans "appear to satisfy the convenience and needs of the community", the statutory factor, and finds no undue risk to the Deposit Insurance Fund. OneMain's order does have a CRA condition. The documents do not show whether the FDIC dealt with the point in the written agreements it requires, which are not part of the order.`,
    `<h2>What has to happen before Affirm Bank opens</h2>`,
    `Insurance does not take effect until Nevada grants the charter and approves the bank, the FDIC has completed a pre-opening visit with satisfactory findings and the bank has met the order's other conditions. If insurance is not effective within 12 months of 10 December, the approval lapses unless the FDIC extends it. The bank must also tell the FDIC within 15 days if it breaches any risk limit in its business plan. Affirm's 10-Q lists the plan for Affirm Bank and "the benefits and timing thereof" among its forward-looking statements. Komposite wrote in September about ${L(CHIME, "Chime buying the bank it was renting")}. The 10 December order is the other route, a new charter built with the parent's capital and the FDIC's conditions attached.`,
    `Checked 13 December 2026 against the FDIC's press releases of 10 December (Affirm Bank) and 17 November (OneMain Bank), the FDIC Order and Statement for each bank, the FDIC's summary of new deposit insurance applications (current to 8 December 2026), Affirm Holdings' 10-Q for the quarter ended 30 September 2026 and its shareholder letter for the same quarter, and the BPI and ICBA and NCRC comment letters of 25 February 2026. The comparison table, the 321-day count and the leverage arithmetic are Komposite's.`,
    `AI at Komposite News. Komposite uses AI tools to summarise filings, regulatory notices and company statements, to draft articles and to translate some Spanish-language pages. From November 2026 onward, no article goes up until a human editor has approved it.`
  ]
})

];
