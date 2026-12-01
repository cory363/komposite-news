/*
Komposite News, batch 133: Cory Chamberlain feature (Business), published 1 Dec 2026. Text approved by Cory, used verbatim.
US spelling (Cory's byline). No disclosure and no AI note on this piece, at Cory's instruction.
HERO: Unsplash uROXq1PEQac (photo-1698389912782-93fe4c0d3b90), Tim Mossholder: a yellow "we are open" sign hanging in a shop
  window. No people. Not used anywhere in ~/Sites (grep of both IDs, 1 Dec).
*/
import fs from "node:fs";

const P = (dir, sectionLabel, sectionHref, creditLine) => (o) => ({ dir, sectionLabel, sectionHref, ...o,
  photo: { file: "", origW: 1, origH: 1, alt: "", credit: "", capt: o.capt, creditLine } });
const BU = P("business", "Business", "business", "Photograph via Unsplash");

const MONTHS = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
const R = (href, kick) => {
  const f = href.replace(/^\//, "") + "index.html";
  const h = fs.readFileSync(f, "utf8");
  const title = h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/&amp;/g, "&");
  const d = h.match(/datePublished":"(\d{4})-(\d\d)-(\d\d)/);
  return { href, kick, title, ago: `${MONTHS[+d[2] - 1]} ${+d[3]}, ${d[1]}` };
};

export default [

/* ---------- BUSINESS ---------- */
BU({ slug: "older-small-business-owners-ai-adoption-age-luzran-perry-luzier", kick: "Small Business",
  headline: `Are Older Business Owners Really Behind on AI? Luzran's Perry Luzier Says Age Is Only Part of the Story`,
  dek: `Payment records show older small business owners paying for AI at lower rates. A 22-year-old founder who works with owners twice his age thinks method matters more.`,
  metaDesc: "Payment data shows Baby Boomer small business owners paying for AI at less than half the rate of Millennials. Luzran founder Perry Luzier says method matters more than age.",
  author: "cory-chamberlain", date: "2026-12-01T22:00:00Z",
  capt: "A yellow sign reading We Are Open hangs in a shop window.",
  tags: [
    { name: "AI", slug: "ai" },
    { name: "Enterprise AI", slug: "enterprise-ai" },
    { name: "Workforce", slug: "workforce" }
  ],
  related: [
    R("/ai/ramp-ai-index-vs-census-btos-business-ai-adoption/", "Adoption"),
    R("/business/middle-market-adopts-enterprise-ai/", "Business"),
    R("/business/the-training-budget-finds-a-purpose/", "Workforce")
  ],
  body: [
    `More than half of America's small business owners are 55 or older, according to <a href="https://www.census.gov/library/visualizations/2020/comm/business-owners-ages.html" rel="noopener">Census data</a>. When it comes to paying for AI, the oldest of them trail well behind.`,
    `That is the picture from a May 2026 report by the <a href="https://www.jpmorganchase.com/institute/all-topics/business-growth-and-entrepreneurship/ai-adoption-gap-gender-generation-among-small-business-owners" rel="noopener">JPMorganChase Institute</a>, which measured AI adoption by tracking payments to AI services through Chase business accounts instead of asking owners about their habits. By the end of 2025, 10.3% of firms classified as Baby Boomer-owned had paid for an AI service, less than half the 22.1% rate for Millennial-owned firms. Generation X firms reached about 16.9%, and Generation Z firms 18.6%.`,
    `The institute used authorized signers on Chase business accounts as a proxy for owners, assigning each firm to a generation by its youngest identified owner. Its figures track business purchases, which may differ from what each owner does personally.`,
    `Read quickly, the data says younger owners are ahead and age explains why.`,
    `Perry Luzier thinks age explains only part of it.`,
    `Luzier, 22, founded <a href="https://luzran.com" rel="noopener">Luzran</a>, an Atlanta company that builds AI systems for service businesses.`,
    `"I have found that the owners twice my age catch on as fast as anyone once they have a clear way to start," he said in an interview with Komposite News.`,
    `In his view, the real divide is about approach. "What separates owners is whether they have a method for deciding where AI belongs," he said.`,
    `Age may track with adoption, but it says little about whether an owner can learn to use AI well.`,
    `<h2>Two ways to count AI use</h2>`,
    `Part of the confusion is over what counts as using AI. Surveys, which ask owners whether they use it, run much higher than payment records.`,
    `<a href="https://www.businesswire.com/news/home/20260625243838/en/AI-Adoption-Continues-to-Rise-but-70-Say-They-Need-More-Training-to-Use-It-Effectively" rel="noopener">Thryv</a>, which sells AI marketing software to local service businesses, surveyed 561 small and midsize business decision-makers in April 2026. None were Thryv customers. In that survey, 66% said they use AI, up from 55% a year earlier. Seventy percent said they need more training to use it well.`,
    `The two figures measure different things. A free chatbot shows up in a survey answer but not in a payment record. An owner who tried a chatbot once can answer yes to a survey without changing anything about how the business runs.`,
    `<h2>What gets in the way</h2>`,
    `In a spring 2026 <a href="https://www.sofi.com/research/promises-and-perils-of-ai-for-business-owners/" rel="noopener">SoFi survey</a> of more than 500 owners, privacy and security ranked well ahead of job losses among AI concerns. Thirty-six percent named data privacy and security as their biggest worry, 15% the time and complexity of learning the tools, 14% the risk of errors and 11% AI replacing human jobs.`,
    `The <a href="https://www.fedsmallbusiness.org/2026-report-on-employer-firms" rel="noopener">Federal Reserve's Small Business Credit Survey</a>, fielded in fall 2025, points to practical barriers. Among employer firms already using AI, the top challenges were accuracy, at 46%, and adapting tools to meet business needs, at 43%. Among employer firms planning to start, 54% cited finding tools that fit, and 37% the time needed to set them up or train staff.`,
    `Each of those comes down to deciding which tools fit the business and who answers for them when they fail.`,
    `<h2>The audit comes first</h2>`,
    `"The most expensive lesson I have learned at Luzran came from skipping the discovery on early projects," Luzier said.`,
    `On one project, he took a client straight into building a central AI system without first auditing how the business ran. He was diagnosing the business and building the system at once, and problems surfaced mid-project that a diagnosis would have caught at the start.`,
    `"I picked the tool before I sorted the work, and that is what most owners do with AI," he said, describing the owners he works with.`,
    `He turned that project into a rule. Every Luzran engagement now opens with an AI Infrastructure Audit, the firm's review of where a business loses time and revenue, before any tool is chosen or recommended.`,
    `The lesson applies to any business. A diagnosis is cheap before a project starts. Once the build is underway, every problem it would have caught costs more to fix.`,
    `<h2>Built inside client businesses</h2>`,
    `Luzier is the author of The AI Manager. Luzran builds the systems that handle intake, follow-up, scheduling and knowledge capture for owner-operated service businesses across metro Atlanta.`,
    `For Abrams BC&A Services, a business consulting and accounting firm, Luzran built an operational dashboard and taught the team where AI could support the business.`,
    `Luzran's process, which the firm calls the Infrastructure Doctrine, starts with the question Luzier tells owners to answer before buying anything. What work does the business actually do, and which of it should a machine handle?`,
    `<h2>Where experience may count</h2>`,
    `The payment data shows who is paying for AI. It says nothing about why.`,
    `Where experience helps most is in deciding where AI belongs. An owner with 30 years in a trade already knows which jobs are routine and where a small mistake turns expensive, and the sort depends on that knowledge.`,
    `Paying for a tool is different from knowing where it fits. Younger owners may be starting faster, and older owners often know their businesses better. The owners who gain the most may be the ones who bring both. They are willing to adopt new tools, and they have the judgment to know which decisions should remain human.`
  ]
})

];
