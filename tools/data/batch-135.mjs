/*
Komposite News, batch 135: round Dec 9 headline (Fintech, staff), planned for 10 Dec 2026. publish.mjs, then wire.mjs. The sources file stays outside the repo (tools/ is served publicly): claude-tools/briefs/dec09-results/komposite-news.sources.json.

---------- FINTECH (HEADLINE): "OCC Letter 1199 Reopens Venture Funds to National Banks, but a Fund's Own Rules Decide Whether the Bank Can Take a Stake" ----------
METHOD (9 Dec 2026): read OCC news release 2026-110, Bulletin 2026-62 and Interpretive Letter 1199 (PDF, all 2 Dec 2026) in full. Read the rescinded Bulletin 2021-54 (23 Nov 2021) from an Internet Archive copy (capture of 27 Nov 2021 of the www.occ.gov URL, same text as the Feb 2024 capture, checked at fact-check), because occ.gov now returns 404 for it. Read 12 CFR 5.36, 12 CFR 44.2, 44.10 and 44.15 and 17 CFR 275.203(l)-1 as in the eCFR on 1 Dec 2026 (rechecked against the 8 Dec 2026 eCFR at fact-check), and OCC Interpretive Letter 1077 (11 Jan 2007) from occ.gov. No law-firm or press summary is cited.
OUR READING (labelled as analysis in the text): the letter's "withdraw" route (fund documents that let the bank sell its interest back) sits uneasily with the SEC venture capital fund definition used by the Volcker exclusion, which bars investor withdrawal rights except in extraordinary circumstances (17 CFR 275.203(l)-1(a)(4)). The letter does not say whether venture funds will agree to OCC examination, which the 10-day notice route in 5.36(e)(7) requires.
HERO: Unsplash photo-1541354329998-f4d9a9f9297f, Ferran Fusalba Rosello (@frrn): stone bank building with columns on an empty street, no people, no signage. Not used anywhere in ~/Sites (grep of ID and short ID, 9 Dec). No Unsplash API key in this session, so the download ping was NOT sent: main session to run `node tools/find-unsplash.mjs --download WgUHuGSWPVM` before release.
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
const IL1199 = "https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2026/int1199.pdf";
const B2026 = "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-62.html";
const NR = "https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-110.html";
const B2021 = "https://web.archive.org/web/20211127182709/https://www.occ.gov/news-issuances/bulletins/2021/bulletin-2021-54.html";
const R536 = "https://www.ecfr.gov/current/title-12/section-5.36";
const R4410 = "https://www.ecfr.gov/current/title-12/section-44.10";
const R442 = "https://www.ecfr.gov/current/title-12/section-44.2";
const R4415 = "https://www.ecfr.gov/current/title-12/section-44.15";
const R203 = "https://www.ecfr.gov/current/title-17/section-275.203(l)-1";
const IL1077 = "https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2007/int1077.pdf";

/* ---------- Tables ---------- */
const SHIFT = table(
  ["Point", "OCC Bulletin 2021-54, 23 November 2021", "Interpretive Letter 1199 and Bulletin 2026-62, 2 December 2026"],
  [
    ["Position", "Banks \"are prohibited from making most equity investments in venture capital funds\"", "A national bank \"may make an investment in a venture capital fund pursuant to 12 C.F.R. &sect; 5.36(e)-(f)\""],
    ["Non-controlling investments (12 CFR 5.36)", "One footnote: allowed in businesses doing bank-permissible work if \"convenient and useful\" and not \"mere passive investments\"", "The whole letter, applied to funds"],
    ["Where the usefulness case is made", "Not addressed for funds", "At the fund. The bank \"need not make a particular showing with respect to the technology from each fund investment\""],
    ["The Volcker rule's venture exclusion", "Qualifying \"does not make a fund a permissible investment for a bank\"", "Section 13 \"would not prevent\" a bank's investment in a qualifying fund, if the bank meets the regulation's requirements"],
    ["Consequences named", "Enforcement actions, civil money penalties, and directors' personal liability for losses", "Not mentioned"],
    ["Issued by", "Senior Deputy Comptroller for Bank Supervision Policy", "Senior Deputy Comptroller and Chief Counsel"]
  ],
  `Quotations from the OCC's ${L(B2021, "Bulletin 2021-54")} (archived copy, because the OCC's own page no longer loads), ${L(IL1199, "Interpretive Letter 1199")} and ${L(B2026, "Bulletin 2026-62")}. Table layout is Komposite's.`
);

const GATES = table(
  ["Gate", "Who it applies to", "What it asks of a venture fund investment"],
  [
    ["12 CFR 5.36(e), notice", "National banks, within 10 days after investing", "Certify the bank is well capitalized and well managed (or a covered community bank), and that the fund \"agrees to be subject to OCC supervision and examination\""],
    ["12 CFR 5.36(f), application", "Banks that cannot give those certifications", "Ask the OCC first. Under 5.36(f)(2) the application is deemed approved on the 10th day if the stake is no more than 1% of the bank's capital and surplus and banks own or control no more than half the enterprise, among other conditions"],
    ["Volcker rule, 12 CFR 44.10(c)(16)", "Banks above $10bn in assets, or controlled by a company above it, or with trading assets and liabilities above 5% of assets", "The fund must meet the SEC's venture capital fund definition, must not trade proprietarily, and the bank must not guarantee it. The limits in section 44.15 on conflicts of interest, high-risk assets and threats to safety and soundness apply"],
    ["Volcker rule, 12 CFR 44.2(r)", "Banks at or below $10bn, in a group at or below $10bn, with trading assets and liabilities of 5% or less", "Outside the Volcker rule altogether, as the letter notes"]
  ],
  `From ${L(R536, "12 CFR 5.36")}, ${L(R4410, "12 CFR 44.10")}, ${L(R442, "12 CFR 44.2")} and ${L(R4415, "12 CFR 44.15")}, as in the eCFR on 8 December 2026, and footnote 32 of ${L(IL1199, "Letter 1199")}.`
);

export default [

/* ---------- FINTECH (HEADLINE) ---------- */
FT({ slug: "occ-letter-1199-national-banks-venture-capital-funds", kick: "Bank regulation",
  headline: "OCC Letter 1199 Reopens Venture Funds to National Banks, but a Fund's Own Rules Decide Whether the Bank Can Take a Stake",
  dek: "The Comptroller withdrew a 2021 bulletin that warned banks off venture capital funds. The test the new letter applies is the one that bulletin already cited. What changed is where banks show usefulness, and what did not change is the fund paperwork.",
  metaDesc: "The OCC said on 2 December that national banks may invest in venture capital funds and withdrew its 2021 warning. A fund must still restrict its activities or let the bank withdraw.",
  author: "staff", date: "2026-12-10T14:00:00Z",
  capt: "The columned stone front of a bank building on an empty street, in a file photograph.",
  tags: [
    { name: "Banking", slug: "banking" },
    { name: "Venture Capital", slug: "venture-capital" },
    { name: "Regulation", slug: "regulation" }
  ],
  related: [
    R("/policy/the-occ-finalises-its-stablecoin-rule-and-keeps-rewards-open/", "Regulation"),
    R("/fintech/rain-applies-for-the-charter-the-community-banks-are-suing-over/", "Fintech"),
    R("/fintech/chime-buys-the-bank-it-was-renting/", "Fintech")
  ],
  body: [
    `<strong>The OCC said on 2 December that national banks may take non-controlling stakes in venture capital funds and withdrew a 2021 bulletin that had warned them off, but the legal test it applies is the one that bulletin already cited. Whether a bank can use the permission depends on what a fund's own documents say.</strong>`,
    `The Office of the Comptroller of the Currency published ${L(IL1199, "Interpretive Letter 1199")} and ${L(B2026, "Bulletin 2026-62")} the same day, with ${L(NR, "News Release 2026-110")}. Komposite reported in October that the agency had ${L("/policy/the-occ-finalises-its-stablecoin-rule-and-keeps-rewards-open/", "finalised its stablecoin rule")}. The letter is addressed to Stephen Lybarger, the agency's senior deputy comptroller for chartering, organization and structure, and signed by Chief Counsel Adam Cohen. The bulletin says the guidance applies to community banks too, whose trade group, the ICBA, ${L("/fintech/rain-applies-for-the-charter-the-community-banks-are-suing-over/", "sued the OCC over national trust charters")} in October, and the letter's first footnote extends its reasoning to federal savings associations. Comptroller Jonathan Gould said in the release that it "facilitates broad funding to support the development of technologies and innovative products that will enable national banks to better serve their customers".`,
    `<h2>What did the OCC take back from 2021?</h2>`,
    `Bulletin 2026-62 rescinds ${L(B2021, "OCC Bulletin 2021-54")}, issued on 23 November 2021. That bulletin was written, in its own words, to remind banks that they "are prohibited from making most equity investments in venture capital funds". Its highlights said banks generally may not make passive equity investments in such funds, that meeting the Volcker rule's venture capital exclusion did not make a fund a permissible investment, and that impermissible investments exposed a bank and its institution-affiliated parties to enforcement actions and civil money penalties, and its directors to personal liability for losses under 12 U.S.C. 93(a).`,
    `The new letter drops the warning and keeps the legal frame. In a footnote, the 2021 bulletin had already said that banks may make non-controlling equity investments in businesses doing bank-permissible work, provided the investment is "convenient and useful to the bank's business" and not "mere passive investments". Letter 1199 is that sentence turned into eight pages of guidance about funds.`,
    SHIFT,
    `<h2>What must a bank show to put money into a venture fund?</h2>`,
    `The letter walks through the four conditions in ${L(R536, "12 CFR 5.36(e)-(f)")}. The enterprise's activities must be part of, or incidental to, banking. The bank must be able to stop the enterprise doing anything else or be able to withdraw. The investment must be convenient or useful to the bank's business. And the bank's loss must be legally limited, which rules out being a general partner. A limited partner or LLC member qualifies, and an operating subsidiary may act as general partner.`,
    `Two things here are new in application. The first is the unit of proof. Because the bank is buying into the fund and not into each start-up, it "need not make a particular showing with respect to the technology from each fund investment", and the letter says "the precise benefits to the bank from its investment in the enterprise or fund do not need to be known at the time of the investment". The bank does need a "reasonable likelihood" that it will use the technology the fund backs. The letter's example is a fund focused on technology that "directly benefits and improves banks", provided the bank can show it is reasonably likely to use what the fund develops. "Mere exposure and expertise alone" are not enough.`,
    `The second is how the activity test reaches through a fund. A bank may invest in a fund "if the fund makes investments solely of the kind that are permissible for a national bank and subject to the same restrictions that would apply to a national bank". For technology companies, the letter lists work the OCC already treats as banking, including electronic bill presentment and payments, data processing, merchant card processing and software that does what a bank could do directly. A bank considering a fund that does not clearly limit itself that way, or clearly let the bank withdraw, "should be prepared to present detailed information to the OCC about how this requirement is met".`,
    `<h2>Why a venture fund's paperwork is the sticking point</h2>`,
    `Analysis: the letter offers a bank two ways to satisfy the second condition. Fund documents can limit the fund to bank-permissible businesses, or they can let the bank withdraw by selling its interest back. The second sits awkwardly with the other rulebook that governs these funds. ${L(R203, "The SEC definition of a venture capital fund")}, which the Volcker exclusion borrows, requires that a fund issue only securities that give no holder any right "except in extraordinary circumstances, to withdraw, redeem or require the repurchase" of them. A fund built to qualify for that exclusion therefore has to supply its withdrawal right as an extraordinary-circumstances carve-out, or fall back on the activity limit. The letter does not discuss the overlap.`,
    `The activity limit has its own cost. On the letter's wording, a general venture fund that backs retail software, biotechnology and consumer apps would not pass the first condition as it stands, because the fund must invest "solely" in kinds of business a national bank may enter. It would need a restriction in its documents that keeps it to bank-permissible businesses. The letter also names a third path, a clearly segregated separate account whose assets are the functional equivalent of a separate enterprise, citing the OCC's July 2004 Letter 996. It describes that as depending on "the facts and circumstances".`,
    `The notice route adds a second condition. Under 5.36(e), a bank can file a notice within 10 days after investing only if the enterprise "agrees to be subject to OCC supervision and examination", and the bank is well capitalized and well managed or a covered community bank. Letter 1199 says a bank unable to give that certification "must file an application", which means asking before investing. The regulation softens that for small stakes. Under 5.36(f)(2), an application is deemed approved on the 10th day if the investment is no more than 1 per cent of the bank's capital and surplus, banks and credit unions own or control no more than half the enterprise, and the bank can state the activity is one the OCC lists or has approved before and certify its capital and management standing. The letter does not mention that route, and it does not say whether venture funds, with their own general partners and outside investors, will accept examination. For stakes above the 1 per cent line, that is the practical question the document leaves open.`,
    `<h2>Does the Volcker rule still apply to a small bank and a large one alike?</h2>`,
    `No. Letter 1199 says a bank must also check for "other legal impediments", and names the Volcker rule. A bank with $10bn or less in assets, in a group with $10bn or less, and with trading assets and liabilities of 5 per cent or less of assets, is outside the rule under 12 CFR 44.2(r). A larger bank is not, and needs the fund to fit the venture capital exclusion.`,
    GATES,
    `The exclusion's conditions are narrow. Under the SEC definition, a fund must tell investors it pursues a venture capital strategy, hold no more than 20 per cent of its capital in assets that are not qualifying investments, borrow no more than 15 per cent of its capital and only for terms of up to 120 days, and not be a registered investment company. For a bank that is a passive investor, the Volcker regulation adds that the fund must not engage in proprietary trading and the bank must not guarantee its obligations. The 2021 bulletin said that meeting these conditions did not make a fund a permissible investment. The 2026 letter says they remove one barrier and leave the others.`,
    `<h2>Is there a precedent for what the OCC is approving?</h2>`,
    `The letter's footnotes lean on ${L(IL1077, "Interpretive Letter 1077")}, from 11 January 2007. In that matter four national banks each held an 18 per cent stake in a company selling fraud prevention and identity verification services to financial institutions, and each certified that it was well capitalized and well managed, that its losses were limited and that the company had agreed to OCC examination. Letter 1199 quotes that opinion for the point that an investment can count as useful because it gives the banks "a higher degree of access" to a company's expertise "than they would as customers".`,
    `The difference is that 1077 involved one operating business with a stated service the banks could use. A venture fund invests in a changing list of companies, which is why the fund-level showing in footnote 29 matters. It lets a bank rely on the fund's strategy and its own likely use of the technology, without a case for every start-up.`,
    `<h2>What the letter does not say</h2>`,
    `The letter sets no dollar limit and no cap as a share of capital. It does not address state-chartered banks, which are governed by other rules. It does not say how many banks have asked to invest. It does not define the "reasonable likelihood" of using a fund's technology beyond examples, such as technology that helps a bank "remain agile and competitive" or "improve the way the bank delivers its services now or in the future". A bank unsure whether a proposal fits "may request an interpretation from the OCC".`,
    `What the OCC changed on 2 December is the posture, from a warning to a framework. The rule those conditions come from, 12 CFR 5.36, is the one the 2021 footnote already cited. The first applications and interpretation requests under Letter 1199 will show how many funds will accept them.`,
    `Checked 9 December 2026 against OCC News Release 2026-110, Bulletin 2026-62 and Interpretive Letter 1199 (all 2 December 2026), the rescinded OCC Bulletin 2021-54 (23 November 2021, read from an Internet Archive capture of 27 November 2021 because the OCC's page no longer loads), OCC Interpretive Letter 1077 (11 January 2007), 12 CFR 5.36, 12 CFR 44.2, 44.10 and 44.15 and 17 CFR 275.203(l)-1 as in the eCFR on 8 December 2026. The reading of how the withdrawal condition interacts with the SEC definition, and of what the letter leaves open, is Komposite's analysis, and the OCC has not said it holds that view.`,
    `AI at Komposite News. Komposite uses AI tools to summarise filings, regulatory notices and company statements, to draft articles and to translate some Spanish-language pages. From November 2026 onward, no article goes up until a human editor has approved it.`
  ]
})

];
