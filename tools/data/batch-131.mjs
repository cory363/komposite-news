/*
Komposite News, batch 131: round Nov 28 standard (AI, staff), published 28 Nov 2026. publish.mjs, then wire.mjs. The sources file stays on the queue branch (tools/ is served publicly).

---------- AI: "Ramp AI Index vs the Census Bureau Survey: Why One Puts U.S. Business AI Use at 56.8 Per Cent and the Other at 25 Per Cent" ----------
SOURCES READ (28 Nov 2026):
- Ramp, AI Index page (WebFetch): data through Oct 2026. 56.8% of U.S. businesses on Ramp with a paid AI transaction in October, up 1.0
  pt from 55.8% in September and 13.3 pts from a year earlier. Sample "more than 85,000 American businesses". Adoption = a positive
  transaction for an AI product or service in a month, from card, invoice and ACH data, matched by merchant name and line items. Says it
  likely underestimates adoption because of free tools and personal accounts. Size: Micro-SMB 51.2, SMB 63.2, Mid-Market 66.7,
  Enterprise 59.0 (segments from revenue and employee models, thresholds not published). Industry: Information 80.1, Finance and
  Insurance 74.3, Professional, Scientific and Technical 70.8, Accommodation and Food 35.0, Public Administration 36.4. Anthropic 44.8,
  OpenAI 40.6. Lead economist Ara Kharazian.
- Census Bureau BTOS downloads National.xlsx, Employment Size Class.xlsx, Sector.xlsx (curl, parsed). Question 7 (any business
  function), national, by cycle: 202619 Yes 23.8 No 66.5 DK 9.7, 202620 23.8/66.4/9.8, 202621 24.6/65.8/9.6, 202622 24.2/61.9/13.9,
  202623 25.0/61.6/13.3. Standard errors for Do not know 0.17 to 0.28 pts. 202524 Yes 17.3. Question 8 (employees used generative SI),
  first asked 202622: 26.8, then 27.6. Cycle 202623: collection 2 to 15 Nov 2026, reference 19 Oct to 1 Nov, published 19 Nov. 202622:
  collection 19 Oct to 1 Nov, published 5 Nov. 202624 publishes 3 Dec. Size classes 202623 Yes: 1-4 23.4, 5-9 25.3, 10-19 27.8, 20-49
  28.1, 50-99 33.1, 100-249 35.3, 250+ 44.0. Sectors 202623 Yes: 51 Information 49.6, 52 Finance and insurance 42.7, 54 Professional
  services 40.8, 72 Accommodation and food 14.3.
- Census Bureau, "BTOS AI Core Question Updates", 3 Dec 2025 (PDF parsed): wording changed from 17 Nov 2025 to "in any of its business
  functions", level shift, new series from data released 4 Dec 2025.
- Census Bureau BTOS FAQ (curl): defines "Super Intelligence or SI (formerly referred to as Artificial Intelligence or AI)".
- Executive Order 14434, "Inaugurating the Era of Super Intelligence", 29 Sep 2026 (whitehouse.gov, curl): agencies to use "Super
  Intelligence" and "SI" in place of AI. Sec 3(b): APST to submit proposed legislative language within 60 days.
- Federal Reserve FEDS Note, Jeffrey S. Allen, 3 Apr 2026 (WebFetch): BTOS is a fortnightly survey of 1.2 million businesses in cohorts
  of 200,000 asked every 12 weeks, about 20,000 responses per survey late in 2025, distribution mirrors the firm population. About 18%
  of firms had adopted AI at end-2025 on BTOS.
- Simon Willison, 2 Nov 2026 (WebFetch), quoting the BTOS about page: wording updated due to EO 14434 from the 19 Oct 2026 collection.
OUR ARITHMETIC: Ramp/BTOS ratios: national 56.8/25.0 = 2.3, Information 1.6, Finance 1.7, Professional 1.7, Accommodation 2.4. BTOS change
  202621 to 202622: No -3.9 pts, DK +4.3 pts, Yes -0.4. BTOS 202524 to 202623 +7.7 pts. 60 days from 29 Sep 2026 is 28 Nov 2026.
HERO: Unsplash b-5ubnkM0LU (photo-1632152053640-da3a8b3ee812), 2H Media: a stack of papers on a wooden table. No people. Not used
  anywhere in ~/Sites (grep of both IDs, 28 Nov).
*/
import fs from "node:fs";

const P = (dir, sectionLabel, sectionHref, creditLine) => (o) => ({ dir, sectionLabel, sectionHref, ...o,
  photo: { file: "", origW: 1, origH: 1, alt: "", credit: "", capt: o.capt, creditLine } });
const AI = P("ai", "AI", "ai", "Photograph via Unsplash");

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
const RAMP = "https://ramp.com/data/ai-index";
const BTOS_DL = "https://www.census.gov/hfp/btos/data_downloads";
const BTOS_NAT = "https://www.census.gov/hfp/btos/downloads/National.xlsx";
const BTOS_SIZE = "https://www.census.gov/hfp/btos/downloads/Employment%20Size%20Class.xlsx";
const BTOS_SEC = "https://www.census.gov/hfp/btos/downloads/Sector.xlsx";
const WORDING = "https://www.census.gov/hfp/btos/downloads/AI%20Question%20Wording%20Updates.pdf";
const FAQ = "https://www.census.gov/programs-surveys/btos/about/faq.html";
const EO = "https://www.whitehouse.gov/presidential-actions/2026/09/inaugurating-the-era-of-super-intelligence/";
const FED = "https://www.federalreserve.gov/econres/notes/feds-notes/monitoring-ai-adoption-in-the-u-s-economy-20260403.html";
const WILLISON = "https://simonwillison.net/2026/nov/2/census-bureau-super-intelligence";

/* ---------- Tables ---------- */
const METHODS = table(
  ["", "Ramp AI Index", "Census Bureau BTOS"],
  [
    ["Latest figure", "56.8% (October 2026)", "25.0% (19 October to 1 November 2026)"],
    ["What counts as using AI", "A paid transaction for an AI product or service in the month", "The business says it used AI, now called SI, in any business function in the past two weeks"],
    ["How it is measured", "Card, invoice and ACH payments matched by merchant name and line item", "A respondent answers a survey question"],
    ["Who is covered", "More than 85,000 businesses that use Ramp", "A sample of 1.2 million businesses, about 200,000 asked each fortnight"],
    ["What it misses", "Free tools and personal accounts, by Ramp's own account", "Use the respondent does not know about. 13.3% answered Do not know"],
    ["How often", "Monthly", "Every two weeks"]
  ],
  `From ${L(RAMP, "Ramp's AI Index page")}, the Census Bureau's ${L(BTOS_NAT, "BTOS national file")} and the Federal Reserve's ${L(FED, "April 2026 note")} on adoption measures, which describes the BTOS sample.`
);

const RENAME = table(
  ["BTOS cycle (reference weeks)", "Wording", "Yes", "No", "Do not know"],
  [
    ["24 Aug to 6 Sep 2026", "AI", "23.8%", "66.5%", "9.7%"],
    ["7 to 20 Sep", "AI", "23.8%", "66.4%", "9.8%"],
    ["21 Sep to 4 Oct", "AI", "24.6%", "65.8%", "9.6%"],
    ["5 to 18 Oct", "Super Intelligence (SI)", "24.2%", "61.9%", "13.9%"],
    ["19 Oct to 1 Nov", "Super Intelligence (SI)", "25.0%", "61.6%", "13.3%"]
  ],
  `Share of U.S. businesses answering the question on use in any business function, from the Census Bureau's ${L(BTOS_NAT, "national BTOS file")}. The SI wording started with the collection that opened on 19 October, which asks about the previous two weeks. Standard errors on the Do not know share are 0.3 points or less.`
);

const SIZE = table(
  ["BTOS employment size", "Using AI (SI)", "Ramp size segment", "Paid AI adoption"],
  [
    ["1 to 4 employees", "23.4%", "Micro-SMB", "51.2%"],
    ["5 to 9", "25.3%", "SMB", "63.2%"],
    ["10 to 19", "27.8%", "Mid-Market", "66.7%"],
    ["20 to 49", "28.1%", "Enterprise", "59.0%"],
    ["50 to 99", "33.1%", "", ""],
    ["100 to 249", "35.3%", "", ""],
    ["250 or more", "44.0%", "", ""]
  ],
  `BTOS cycle for 19 October to 1 November 2026, from the ${L(BTOS_SIZE, "employment size file")}, and Ramp's October 2026 segments. Ramp does not publish the employee or revenue cut-offs for its segments, so the rows do not line up one for one.`
);

const SECTOR = table(
  ["Industry", "Ramp, October", "BTOS, 19 Oct to 1 Nov", "Ramp divided by BTOS"],
  [
    ["Information", "80.1%", "49.6%", "1.6"],
    ["Finance and insurance", "74.3%", "42.7%", "1.7"],
    ["Professional, scientific and technical services", "70.8%", "40.8%", "1.7"],
    ["Accommodation and food services", "35.0%", "14.3%", "2.4"],
    ["All businesses", "56.8%", "25.0%", "2.3"]
  ],
  `Ramp's industry figures and the BTOS ${L(BTOS_SEC, "sector file")}. The ratio is Komposite's arithmetic.`
);

export default [

/* ---------- AI (STANDARD) ---------- */
AI({ slug: "ramp-ai-index-vs-census-btos-business-ai-adoption", kick: "Adoption",
  headline: "Ramp AI Index vs the Census Bureau Survey: Why One Puts U.S. Business AI Use at 56.8 Per Cent and the Other at 25 Per Cent",
  dek: "Ramp counts paid AI transactions among its card customers. The Census Bureau asks a national sample of businesses, and since October it has asked about Super Intelligence instead of AI. The rename moved answers from No to Do not know.",
  metaDesc: "Ramp's AI Index says 56.8% of businesses paid for AI in October 2026. The Census BTOS says 25.0%. How each measure works, and what the Super Intelligence rename did.",
  author: "staff", date: "2026-11-28T21:30:00Z",
  capt: "A stack of paper forms on a wooden table, in a file photograph.",
  tags: [
    { name: "AI", slug: "ai" },
    { name: "Enterprise AI", slug: "enterprise-ai" },
    { name: "Economics", slug: "economics" }
  ],
  related: [
    R("/markets/the-ai-payoff-stops-at-seven-companies/", "Markets"),
    R("/ai/sarbanes-oxley-without-the-filing/", "Policy"),
    R("/ai/the-ftc-asks-two-labs-for-their-incident-files/", "AI")
  ],
  body: [
    `<strong>The Ramp AI Index puts business AI adoption in the United States at 56.8 per cent for October 2026, while the Census Bureau's Business Trends and Outlook Survey puts it at 25.0 per cent for the two weeks to 1 November, and the gap comes mostly from who each one counts and what it counts as use.</strong> Ramp measures paid AI transactions among more than 85,000 of its own corporate card customers. The Census survey asks a national sample of U.S. businesses, most of them very small, whether they used the technology. Neither number is wrong, but they answer different questions.`,
    `The two are moving in the same direction. ${L(RAMP, "Ramp's index")} rose 1.0 point in October and 13.3 points from a year earlier. ${L(BTOS_NAT, "The Census series")} has risen from 17.3 per cent in the first fortnight measured on its current wording, in November 2025, to 25.0 per cent now.`,
    `<h2>How the Ramp AI Index and the Census survey measure adoption</h2>`,
    METHODS,
    `Ramp counts a business as an adopter in a month when it records a positive transaction for an AI product or service, including subscriptions, tokens and API spending, identified from merchant names and line items. Its page says the method likely underestimates adoption, because free tools and staff using personal accounts leave no payment behind. The Census question, which the Bureau ${L(WORDING, "broadened in November 2025")} from AI "in producing goods or services" to AI "in any of its business functions", captures free tools but depends on the person filling in the form knowing what the business uses.`,
    `<h2>Why the two AI adoption rates are so far apart</h2>`,
    `The main reason is the sample. The Federal Reserve's Jeffrey Allen wrote in ${L(FED, "an April 2026 note")} that the BTOS distribution generally mirrors the population of firms, and most firms are small. Ramp's sample is businesses that chose its corporate card and spend management platform, which is not a random draw of U.S. firms. Ramp does not say on its page that it reweights its sample to the national business population.`,
    `The gap is widest where AI use is lowest. Ramp's accommodation and food figure is 2.4 times the Census figure, against about 1.6 to 1.7 times in information, finance and professional services. Analysis: that pattern fits a sample effect. A restaurant that runs its spending through Ramp is likely to be larger and more office-like than the typical restaurant in the Census sample, while an information company is digital in either sample.`,
    SECTOR,
    `<h2>How AI use by business size differs between Ramp and the Census</h2>`,
    `Size works differently in the two. In the Census data, use rises steadily with headcount, from 23.4 per cent at businesses with one to four employees to 44.0 per cent at those with 250 or more. Ramp's figure peaks in its mid-market segment at 66.7 per cent and falls to 59.0 per cent among enterprises. Analysis: one possible reason, which Ramp's page does not test, is that large companies are more likely to buy AI through enterprise software contracts or cloud bills that do not show up as a separate AI merchant.`,
    SIZE,
    `<h2>What changed when the Census Bureau renamed AI as Super Intelligence</h2>`,
    `On 29 September 2026 President Trump signed ${L(EO, "Executive Order 14434")}, which tells executive agencies to use "Super Intelligence" and "SI" in place of "Artificial Intelligence" and "AI" in public communications, websites and reports. It was signed the same day as the ${L("/ai/sarbanes-oxley-without-the-filing/", "White House Accord on Super Intelligence")} with six AI companies. The Census Bureau applied the order to the survey itself. Beginning with the collection that opened on 19 October, the BTOS question asks whether the business used "Super Intelligence or SI (formerly referred to as Artificial Intelligence or AI)", a change the blogger Simon Willison ${L(WILLISON, "spotted")} on the survey's about page. The Bureau's ${L(FAQ, "respondent FAQ")} now defines SI as computer systems that perform tasks normally requiring human intelligence.`,
    `The share answering Yes did not move. The share answering No fell by 3.9 points and the share answering Do not know rose by 4.3 points, from 9.6 per cent to 13.9 per cent, and stayed there in the next fortnight.`,
    RENAME,
    `Analysis: a jump of that size in two weeks, against standard errors of a few tenths of a point, is far larger than the survey's normal movement. Komposite cannot prove the cause from published data, but the timing matches the new wording, and the obvious reading is that some respondents who would have said No to "AI" were unsure what "Super Intelligence" meant. The same collection also added a new question on whether employees used generative SI, which 26.8 per cent and then 27.6 per cent of businesses answered Yes.`,
    `The Bureau has not, in anything Komposite found, said whether it will start a new series as it did in ${L(WORDING, "December 2025")}, when it judged that a wording change had produced a level shift. The Yes figure is the one most people quote, and it looks continuous, but anyone using the No or Do not know shares should split the series at 19 October.`,
    `<h2>Which AI adoption figure to use</h2>`,
    `Use the Census figure for a statement about U.S. businesses as a whole, because its sample is built for that. Use Ramp's figure for spending trends among companies that buy software, and for vendor shares, which the Census does not collect. Ramp reports that 44.8 per cent of its businesses paid Anthropic in October and 40.6 per cent paid OpenAI. Komposite reported in October that ${L("/markets/the-ai-payoff-stops-at-seven-companies/", "Apollo's chief economist drew on Ramp's token data")} to argue the payoff outside big tech is still missing.`,
    `<h2>Mistakes to avoid when quoting either number</h2>`,
    `Do not compare Census figures from before December 2025 with later ones, because the wording change created a break. Do not describe Ramp's figure as the share of all U.S. businesses. Ramp's own page calls it the share of businesses on Ramp. Do not compare a Ramp month with a single Census fortnight without saying the periods differ. And do not treat the Census Do not know share after 19 October as a sign of new uncertainty about the technology itself, when the question changed underneath it.`,
    `The next Census release, covering 2 to 15 November, is due on 3 December. Executive Order 14434 also gave the President's science adviser 60 days to send proposed legislative language for a federal definition of Super Intelligence, a deadline that fell on 28 November.`,
    `Checked 28 November 2026 against Ramp's AI Index page (data through October 2026), the Census Bureau's BTOS national, size and sector files (cycle published 19 November), its December 2025 wording note and respondent FAQ, Executive Order 14434 and the Federal Reserve's April 2026 note. The ratios and the changes between cycles are Komposite's arithmetic.`,
    `AI at Komposite News. Komposite uses AI tools to summarise filings, regulatory notices and company statements, to draft articles and to translate some Spanish-language pages. From November 2026 onward, no article goes up until a human editor has approved it.`
  ]
})

];
