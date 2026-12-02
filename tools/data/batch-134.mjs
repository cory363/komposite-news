/*
Komposite News, batch 134: round Dec 2 headline (Crypto, staff), published 2 Dec 2026. publish.mjs, then wire.mjs. The sources file stays outside the repo (tools/ is served publicly): claude-tools/briefs/dec02-results/komposite-news.sources.json.

---------- CRYPTO (HEADLINE): "Who Can Redeem USD1 at $1? After the Saturday Depeg, BitGo's Terms, KPMG's Reserve Reports and the Rules That Start 18 January" ----------
METHOD (2 Dec 2026): downloaded all 19 USD1 reserve reports linked from bitgo.com/usd1/attestations (Apr 2025 to Oct 2026) and read the
  month-end figures from each (redeemable tokens, redemption assets by type, surplus, report signing date). Read BitGo's Coin Minting &
  Redemption Services Terms (updated 25 Mar 2026), BitGo Stablecoin Public Terms (updated 12 Dec 2025) and Additional Terms (updated
  20 Nov 2026), the GENIUS Act as enacted (Pub. L. 119-27, govinfo), the OCC's final GENIUS Act rule (nr-occ-2026-92a, sec. 15.12 and
  preamble), Comptroller Gould's written testimony of 1 Dec 2026 (ct-occ-2026-107) and Circle's S-1 of 1 Apr 2025 (EDGAR).
  Supply now: totalSupply() on the Ethereum and BNB Smart Chain contracts (public RPC) and getTokenSupply on Solana, read 2 Dec ~21:55 UTC:
  ETH 667.18m, BNB 1,028.76m, Solana 684.60m. Supply path: CoinGecko market_chart (market cap / price), hourly, for usd1-wlfi.
OUR ARITHMETIC: 31 Oct minted 3,874,661,689 (report) vs 2,853.0m implied at 00:00 UTC 28 Nov = -1,021.7m (-26.4%). 00:00 UTC 28 Nov to
  21:51 UTC 2 Dec: 2,853.0m to 2,410.7m = -442.3m (-15.5%). Largest net 24h fall 06:00 28 Nov to 06:00 29 Nov: 2,853.0m to 2,571.1m
  (-9.9%). Cash share of reserve: 31 Dec 2025 498.7m of 3,313.5m = 15.1%, 31 Jan 2026 551.4m of 5,066.5m = 10.9%, 31 Mar 958.9m of
  4,392.8m = 21.8%, 30 Jun 1,178.6m of 4,634.6m = 25.4%, 30 Sep 1,162.5m of 4,416.6m = 26.3%, 31 Oct 1,081.3m of 3,875.1m = 27.9%.
  Chains 31 Oct (report, minted) vs 2 Dec: ETH 1,295.3m to 667.2m -48.5%, BNB 1,164.7m to 1,028.8m -11.7%, Solana 1,385.1m to 684.6m -50.6%.
  CoinGecko hourly low 0.9605 at 07:00 UTC 28 Nov. Binance low of $0.94: Unchained (via Yahoo Finance) and Crypto Briefing, 28 Nov/2 Dec.
HERO: Unsplash UENYI2DL1RA (photo-1684679674829-fc7b436ec8e8), POURIA (@poeti8): an illuminated "Bank" sign at night. No people, no
  brand. Not used anywhere in ~/Sites (grep of both IDs, 2 Dec).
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
const REPORTS = "https://www.bitgo.com/usd1/attestations/";
const OCT = "https://landing.bitgo.com/rs/552-OGK-141/images/USD1_Reserve_Attestation_Report_October_2026.pdf";
const MINT_TERMS = "https://www.bitgo.com/legal/bitgo-coin-minting-services-terms/";
const PUBLIC_TERMS = "https://www.bitgo.com/bitgo-stablecoin-public-terms-archive/";
const ADD_TERMS = "https://www.bitgo.com/legal/bitgo-additional-terms";
const GENIUS = "https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm";
const OCC_RULE = "https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92a.pdf";
const GOULD = "https://www.occ.gov/news-issuances/congressional-testimony/2026/ct-occ-2026-107-written.pdf";
const CIRCLE_S1 = "https://www.sec.gov/Archives/edgar/data/1876042/000119312525070481/d737521ds1.htm";
const CG = "https://www.coingecko.com/en/coins/usd1-wlfi";
const ETHERSCAN = "https://etherscan.io/token/0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d";
const BSCSCAN = "https://bscscan.com/token/0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d";
const SOLSCAN = "https://solscan.io/token/USD1ttGY1N17NEEHLmELoaybftRBUSErhqYiQzvEmuB";
const UNCHAINED = "https://finance.yahoo.com/markets/crypto/articles/occ-review-world-liberty-usd1-103025877.html";
const BRIEFING = "https://cryptobriefing.com/world-liberty-financial-usd1-depeg-scrutiny/";

/* ---------- Tables ---------- */
const RESERVES = table(
  ["Report date", "Redeemable USD1", "Reserve assets", "Bank deposits", "Government money market fund", "Deposits as share of reserve"],
  [
    ["31 Dec 2025", "$3.314bn", "$3.314bn", "$0.499bn", "$2.815bn", "15%"],
    ["31 Jan 2026", "$5.067bn", "$5.067bn", "$0.551bn", "$4.515bn", "11%"],
    ["31 Mar 2026", "$4.393bn", "$4.393bn", "$0.959bn", "$3.434bn", "22%"],
    ["30 Jun 2026", "$4.634bn", "$4.635bn", "$1.179bn", "$3.456bn", "25%"],
    ["30 Sep 2026", "$4.416bn", "$4.417bn", "$1.162bn", "$3.254bn", "26%"],
    ["31 Oct 2026", "$3.847bn", "$3.875bn", "$1.081bn", "$2.794bn", "28%"]
  ],
  `From BitGo's ${L(REPORTS, "monthly USD1 reserve reports")}. Bank deposits include small balances held at BitGo itself on 31 January. On 31 October, reserve assets also covered 27.8 million tokens that were temporarily restricted and so not counted as redeemable. Shares are Komposite's arithmetic.`
);

const CHAINS = table(
  ["Network", "USD1 on 31 Oct", "USD1 on 2 Dec", "Change"],
  [
    ["Ethereum", "1,295.3m", "667.2m", "-48%"],
    ["BNB Smart Chain", "1,164.7m", "1,028.8m", "-12%"],
    ["Solana", "1,385.1m", "684.6m", "-51%"],
    ["Tron, Aptos, Tempo and Canton", "29.6m", "Not read", ""]
  ],
  `31 October: tokens minted on each network, from ${L(OCT, "BitGo's October reserve report")}. 2 December: total supply read by Komposite from the token contracts on ${L(ETHERSCAN, "Ethereum")}, ${L(BSCSCAN, "BNB Smart Chain")} and ${L(SOLSCAN, "Solana")} at about 21:55 UTC.`
);

const RULES = table(
  ["Question", "USD1 today, under BitGo's terms", "From 18 January 2027, under the GENIUS Act and the OCC rule"],
  [
    ["Who can redeem", "BitGo customers in good standing only", "Customers, subject to screening and onboarding that is not designed to delay them, including in times of stress"],
    ["How fast", "BitGo aims to start the transfer \"typically within two business days\"", "No later than two business days after the request"],
    ["Smallest amount", "Not stated in the public terms", "Any amount of one token or more"],
    ["Fees", "Linked from the additional terms to a page in BitGo's customer app", "All purchase and redemption fees disclosed publicly in plain language, changed only on seven days' notice"],
    ["A rush of redemptions", "No trigger in BitGo's public terms", "Notice to the OCC within 24 hours if requests top 10% of supply in 24 hours"],
    ["Monthly reserve report", "Examined by KPMG", "Examined by a registered accounting firm, and certified by the chief executive and finance chief"]
  ],
  `Komposite's comparison of BitGo's ${L(MINT_TERMS, "minting and redemption terms")} and ${L(PUBLIC_TERMS, "public stablecoin terms")} with section 15.12 of the ${L(OCC_RULE, "OCC's final GENIUS Act rule")} and section 4 of the ${L(GENIUS, "GENIUS Act")}.`
);

export default [

/* ---------- CRYPTO (HEADLINE) ---------- */
CR({ slug: "usd1-depeg-who-can-redeem-bitgo-reserves-genius-act", kick: "Stablecoins",
  headline: "Who Can Redeem USD1 at $1? After the Saturday Depeg, BitGo's Terms, KPMG's Reserve Reports and the Rules That Start 18 January",
  dek: "USD1's last examined reserve report covered every redeemable token. But only BitGo account holders can redeem, the dollars move on business days, and the federal two-day redemption rule is seven weeks away.",
  metaDesc: "USD1 fell to 94 cents on Binance on Saturday 28 Nov. Only BitGo account holders can redeem it at $1, and the OCC's two-business-day rule starts 18 Jan 2027.",
  author: "staff", date: "2026-12-02T21:00:00Z",
  capt: "An illuminated bank sign at night, in a file photograph.",
  tags: [
    { name: "Stablecoins", slug: "stablecoins" },
    { name: "Regulation", slug: "regulation" },
    { name: "Digital Assets", slug: "digital-assets" }
  ],
  related: [
    R("/policy/the-occ-finalises-its-stablecoin-rule-and-keeps-rewards-open/", "Regulation"),
    R("/crypto/the-fsb-says-stablecoins-are-untested-in-a-crisis/", "Stablecoins"),
    R("/fintech/treasury-genius-act-stablecoin-rules/", "Policy")
  ],
  body: [
    `<strong>USD1, the stablecoin sold under World Liberty Financial's brand, fell as low as 94 cents on Binance early on Saturday 28 November, even though its issuer's most recent reserve report showed assets covering every redeemable token. The gap is about access, not assets. Only BitGo account holders in good standing can redeem USD1 for dollars, those dollars move on business days, and the federal rule that will cap redemption at two business days does not apply until 18 January 2027.</strong>`,
    `The 94-cent low was reported by ${L(UNCHAINED, "Unchained")} and ${L(BRIEFING, "Crypto Briefing")}. ${L(CG, "CoinGecko's")} hourly price across exchanges bottomed at 96.05 cents at 07:00 UTC, 2am in New York, and was back above 99 cents within the hour.`,
    `The selling did not start that weekend. By Komposite's count from BitGo's reports and CoinGecko's market data, USD1 supply fell from $3.87bn on 31 October to about $2.85bn at midnight UTC on 28 November, a drop of roughly $1bn, or 26 per cent, in four weeks when the coin's daily price on CoinGecko never closed below 99.6 cents. About $442m more has gone since, leaving roughly $2.41bn on the evening of 2 December. That is under half the $5.14bn BitGo reported on 17 February, the highest figure in any of its reports.`,
    `<h2>Who can redeem USD1 for dollars</h2>`,
    `USD1 is issued and redeemed by BitGo Bank & Trust, a national trust bank supervised by the Office of the Comptroller of the Currency (OCC). World Liberty Financial and an affiliate own the brand, according to the background section of ${L(OCT, "BitGo's October reserve report")}. The same page says who can turn a token back into a dollar. Minting and redemption are open only to registered BitGo customers with an active account in "Good Standing", which means passing BitGo's identity, anti-money-laundering and sanctions checks. Anyone else can move USD1 between wallets but does "not have direct redemption rights" with BitGo.`,
    `BitGo's ${L(PUBLIC_TERMS, "public stablecoin terms")} put it the same way: a holder who is not an accountholder may not redeem with BitGo "unless and until" they become one. Even then, holders have a contractual claim, not a stake in the reserve. The October report says their rights do not amount to a security interest in any specific reserve asset.`,
    `For customers, the clock runs on banking days. BitGo's ${L(MINT_TERMS, "minting and redemption terms")}, last updated on 25 March 2026, say a redemption counts as done when BitGo starts the dollar transfer, which it aims to do "typically within two business days" of a complete request, once compliance reviews are finished. BitGo accepts no liability for delays caused by payment rails, outages or the law. The low came on the Saturday after Thanksgiving. The first business day after it was Monday 30 November.`,
    `<h2>Why a fully backed stablecoin can trade at 94 cents</h2>`,
    `Analysis: a stablecoin stays at $1 because traders who can redeem at $1 buy it whenever it is cheaper. When that group is limited to one issuer's vetted customers, and their dollars cannot arrive before Monday, a holder selling on a Saturday morning sells to buyers who must carry the risk and the wait over the weekend. The discount prices that wait. It does not by itself show missing reserves, and nothing Komposite read shows a shortfall. The October report is the latest available, and it predates the weekend.`,
    `Circle described the same mechanism in its ${L(CIRCLE_S1, "April 2025 listing prospectus")}. When Silicon Valley Bank failed in March 2023 with more than $3bn of USDC reserves on deposit, USDC saw a "temporary price dislocation" on secondary markets "during the period when banks were closed", until the backlog of redemption requests cleared. USD1's weekend had no failed bank, but it had the same closed banks.`,
    `<h2>What BitGo's monthly reserve reports show</h2>`,
    `BitGo has published a reserve report for every month since April 2025. Crowe examined the reports through May 2026. KPMG has examined each one since June, under the American Institute of Certified Public Accountants' stablecoin reporting criteria. The reserve sits in two places: bank deposits in segregated accounts at US commercial banks, and shares of a government money market fund identified by CUSIP 31607A703.`,
    RESERVES,
    `The reserve has become more liquid as it has shrunk. Bank deposits made up 15 per cent of it at the end of 2025 and 28 per cent on 31 October, which leaves more cash on hand for a rush of redemptions. The cushion above $1 per token is thin by design. On 31 October, reserve assets exceeded redeemable and temporarily restricted tokens by $454,379, about 0.01 per cent. BitGo's terms promise $1 for each token, not more.`,
    `KPMG signed its opinion on the October report on 24 November. The four reports before it were signed between the 24th and the 31st of the following month, so the November report, the first to cover the depeg, is likely in late December.`,
    `<h2>Where the redeemed USD1 came from, by blockchain</h2>`,
    `Supply on Ethereum and Solana has roughly halved since 31 October. Supply on BNB Smart Chain fell by about an eighth.`,
    CHAINS,
    `These figures show where tokens were destroyed after redemption, not who redeemed them. A BitGo customer can collect tokens on one network and redeem them, and the report does not break redemptions down by customer.`,
    `<h2>What changes when the GENIUS Act takes effect on 18 January 2027</h2>`,
    `The ${L(GENIUS, "GENIUS Act")}, signed on 18 July 2025, takes effect 18 months after enactment or 120 days after regulators issue final rules, whichever comes first. The OCC's final rule takes effect on 18 January 2027, Comptroller Jonathan Gould repeated in ${L(GOULD, "his written testimony")} to the House Financial Services Committee on 1 December. Komposite reported in October that the OCC ${L("/policy/the-occ-finalises-its-stablecoin-rule-and-keeps-rewards-open/", "finalised that rule and left reward programmes to case-by-case review")}. Its redemption section, 15.12, is the part the weekend tested.`,
    RULES,
    `Two changes matter most for a weekend like this one. The first is the deadline. Today "two business days" is BitGo's typical practice. From January it becomes a legal ceiling that only a regulator can extend. The second is onboarding. The rule starts the two-day clock once a customer has been onboarded, but only if the issuer's onboarding is designed not to "unduly delay" retail and other customers, including in times of stress. It does not give every wallet holder a redemption right. It does stop slow onboarding from serving as a gate.`,
    `The 10 per cent trigger is close to what happened. Komposite's estimate from CoinGecko's hourly data puts the largest net fall in USD1 supply in any 24 hours at about 9.9 per cent, from 06:00 UTC on 28 November. The rule counts redemption requests, not net supply, so the figure is only an indication. The OCC dropped the automatic seven-day extension it had proposed for such rushes, saying in the rule's preamble that it could prove pro-cyclical and trigger runs. An issuer must now ask for more time, and the OCC can say no.`,
    `<h2>What the OCC has said about USD1</h2>`,
    `Gould's written testimony does not mention USD1. Asked about it at the hearing, he said the OCC would look into "that six-cent loss of peg" and described a "white label arrangement" with an issuer "that we currently supervise", ${L(UNCHAINED, "Unchained reported")}. He gave no timetable. World Liberty's own trust bank, which received preliminary conditional approval from the OCC in August, is not yet the issuer, so BitGo's terms remain the ones that apply.`,
    `The Financial Stability Board warned in October that ${L("/crypto/the-fsb-says-stablecoins-are-untested-in-a-crisis/", "stablecoins remain untested in a crisis")}. The USD1 weekend was a small test: the reserve was there, the redemption door was narrow, and it was shut until Monday.`,
    `<h2>How to check USD1's backing yourself</h2>`,
    `<div><ol style="margin:0 0 18px 20px;padding:0"><li>Open BitGo's ${L(REPORTS, "USD1 reserve report page")} and read the newest report. Note B gives the reserve by type and Note C the surplus or deficit.</li><li>Check the report dates. Each report covers two dates in the month, and the examination is signed weeks later.</li><li>Compare the report's token count with live supply on ${L(ETHERSCAN, "Etherscan")}, ${L(BSCSCAN, "BscScan")} and ${L(SOLSCAN, "Solscan")}, using the contract addresses the report lists.</li><li>Read BitGo's ${L(MINT_TERMS, "minting and redemption terms")} before assuming you can redeem. Holding the token does not make you a BitGo customer.</li><li>From 18 January, look for the redemption policy the OCC rule requires, with its deadline, minimum amount, fees and a link to where holders redeem.</li></ol></div>`,
    `<h2>Mistakes to avoid when reading a stablecoin depeg</h2>`,
    `The first is reading the exchange price as a verdict on the reserve. A 6 per cent discount on one venue on a Saturday says more about who can redeem, and when, than about what the issuer holds. The second is the reverse: treating a clean October report as proof about late November. The reserve could only be confirmed for 28 November by the next report. The third is taking "redeemable 1:1", the phrase on ${L("https://worldlibertyfinancial.com/usd1", "World Liberty's USD1 page")}, to mean redeemable by anyone. Under BitGo's terms it means redeemable by BitGo's customers.`,
    `The next dates to watch are the November reserve report, due by the pattern of past reports in late December, and 18 January, when the two-business-day limit becomes law for BitGo and every other OCC-supervised issuer. Treasury proposed a separate rule in August on ${L("/fintech/treasury-genius-act-stablecoin-rules/", "who may issue and sell stablecoins in the US")}.`,
    `Checked 2 December 2026 against BitGo's USD1 reserve reports from April 2025 to October 2026 (the October report examined by KPMG and signed 24 November), BitGo's minting and redemption terms, public stablecoin terms and additional terms, the GENIUS Act as enacted, the OCC's final GENIUS Act rule, Comptroller Gould's written testimony of 1 December, Circle's April 2025 prospectus, token supply read from the Ethereum, BNB Smart Chain and Solana contracts, and CoinGecko's hourly market data. Supply changes, reserve shares and the 24-hour estimate are Komposite's arithmetic. The Binance low and Gould's spoken remarks are as reported by Unchained and Crypto Briefing.`,
    `AI at Komposite News. Komposite uses AI tools to summarise filings, regulatory notices and company statements, to draft articles and to translate some Spanish-language pages. From November 2026 onward, no article goes up until a human editor has approved it.`
  ]
})

];
