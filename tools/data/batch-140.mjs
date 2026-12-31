/*
Komposite News, batch 140: Seiko 5 Sports SRPL83 vs Orient Kamasu RA-AA0002L39B, part by part. publish.mjs, then wire.mjs at release.
METHOD: Seiko's US product page (read 31 December 2026); Orient Watch USA listing (price last read 3 December 2026) and Orient's published movement rating. No hands-on testing.
OUR ANALYSIS: the weekly drift arithmetic and the price split.
HERO: site-hosted photograph supplied by the publisher, assets/img/stories/seiko-srpl83-orient-kamasu-blue.jpg.
*/
import fs from "node:fs";
const L = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;
const MONTHS = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
const R = (href, kick) => {
  const h = fs.readFileSync(href.replace(/^\//, "") + "index.html", "utf8");
  const d = h.match(/datePublished":"(\d{4})-(\d\d)-(\d\d)/);
  return { href, kick, title: h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/&amp;/g, "&"), ago: `${MONTHS[+d[2] - 1]} ${+d[3]}, ${d[1]}` };
};
const TH = 'style="text-align:left;border-bottom:2px solid #222;padding:6px 8px"';
const TD = 'style="text-align:left;border-bottom:1px solid #ddd;padding:6px 8px;vertical-align:top"';
const table = (heads, rows, note) => `<div class="datatable" style="overflow-x:auto;margin:18px 0;max-width:calc(100vw - 32px)"><table style="border-collapse:collapse;width:100%;font-size:15px"><caption style="caption-side:bottom;text-align:left;font-size:13px;color:#666;padding:6px 0 0">${note}</caption><thead><tr>${heads.map(h => `<th ${TH}>${h}</th>`).join("")}</tr></thead><tbody>`
  + rows.map(r => `<tr>${r.map(c => `<td ${TD}>${c}</td>`).join("")}</tr>`).join("") + `</tbody></table></div>`;
const SEIKO = "https://www.seikowatches.com/us-en/products/5sports/srpl83";
const ORIENT = "https://www.orientwatchusa.com/products/ra-aa0002l39b";
const SPECS = table(["Component", "Seiko 5 Sports SRPL83", "Orient Kamasu RA-AA0002L39B"], [
  ["Movement", "4R36 automatic, 24 jewels", "F6922 automatic, 22 jewels"],
  ["Power reserve", "About 41 hours", "About 40 hours"],
  ["Rated accuracy", "+45 to -35 seconds a day", "+25 to -15 seconds a day"],
  ["Crystal", "Curved Hardlex (hardened mineral glass)", "Sapphire"],
  ["Bezel", "Unidirectional, glossy glass insert", "Unidirectional, 120 clicks, aluminum insert"],
  ["Crown", "At four o'clock, push-pull", "Screw-down"],
  ["Case back", "See-through, screwed", "No display back listed"],
  ["Water resistance", "10 bar (about 100 meters)", "200 meters"],
  ["Diameter and thickness", "42.5mm by 13.9mm", "41.8mm by 12.8mm"],
  ["Lug to lug", "46mm", "About 47mm"],
  ["Strap width", "22mm", "22mm"],
  ["US price", "$450", "$375"]
], `Sources: ${L(SEIKO, "Seiko's US product page")}, read 31 December 2026, and ${L(ORIENT, "Orient Watch USA")}, price last read 3 December 2026. Prices can change.`);

export default [{
  dir: "technology", sectionLabel: "Technology", sectionHref: "technology",
  slug: "seiko-srpl83-vs-orient-kamasu-blue-spec-check", kick: "Spec check",
  headline: "Seiko 5 Sports SRPL83 vs. Orient Kamasu: What an Extra $75 Buys, Part by Part",
  dek: "One blue automatic spends its budget on glass, shine and a view of the movement. The other spends less, on sapphire, a sealed crown and a tighter accuracy rating.",
  metaDesc: "The $450 Seiko 5 Sports SRPL83 and $375 Orient Kamasu compared by component: movement, accuracy, crystal, bezel, case, water resistance and price.",
  author: "staff", date: "2026-12-31T17:00:00Z",
  photo: { file: "", origW: 1, origH: 1, alt: "", credit: "", capt: "The Seiko 5 Sports SRPL83, left, and the Orient Kamasu RA-AA0002L39B.", creditLine: "Photograph supplied" },
  tags: [{ name: "Consumer Technology", slug: "consumer-technology" }, { name: "Manufacturing", slug: "manufacturing" }, { name: "Product", slug: "product" }],
  related: [R("/technology/edge-inference-consumer-devices/", "Devices"), R("/business/sourcing-moves-faster-than-tariffs/", "Supply chains"), R("/culture/production-follows-the-rebate/", "Production")],
  body: [
    `<strong>The Orient Kamasu is the better-equipped watch for less money. At $375 it has a sapphire crystal, a screw-down crown and a 200-meter rating. The $450 Seiko 5 Sports SRPL83 has none of those three, and puts its extra $75 into a glass bezel, a reworked bracelet and a window onto the movement.</strong>`,
    `On a table the two are easy to confuse. Both are blue, both are steel, and both wind themselves from the motion of the wrist and show the day and date. The differences are in the parts list, which is where two companies working to a similar budget reveal what they think a buyer will notice. This comparison uses published specifications. Komposite has not tested either watch.`,
    `<h2>The parts list</h2>`,
    SPECS,
    `<h2>Movement: the tolerance matters more than the reserve</h2>`,
    `The engines are close relatives in function. Seiko's 4R36 and Orient's F6922 can each be wound by hand, and each stops its seconds hand when the crown is pulled so the time can be set exactly. An hour separates their power reserves, which is too little to plan around.`,
    `Accuracy is where the paper gap opens. Seiko allows the 4R36 to gain up to 45 seconds or lose up to 35 in a day, a window 80 seconds wide. Orient's window is 40 seconds, half that. Left uncorrected at the outer limit, the Seiko could be 5 minutes 15 seconds fast after a week and the Orient 2 minutes 55 seconds, by Komposite's arithmetic. Those are limits, not forecasts, and a given example of either watch may run far closer to true. They do show how much variation each maker is prepared to accept.`,
    `Seiko's answer is visibility. The SRPL83 has a see-through back, so the owner can watch the rotor swing. It also publishes a magnetic resistance figure of 4,800 A/m.`,
    `<h2>Crystal and bezel: two different uses of glass</h2>`,
    `This is the clearest split. Orient covers the dial in sapphire, which resists the fine scratches left by desks, keys and door frames much better than mineral glass does. Seiko uses curved Hardlex, its own hardened mineral glass, and then adds more glass around it, in a glossy bezel insert that catches light where the Orient's aluminum ring stays flat.`,
    `The Seiko therefore puts its premium material where it is seen, and the Orient puts its premium material where it takes the wear. Sapphire can still chip or crack under a hard knock, so neither watch is immune to an accident.`,
    `<h2>Case: slimmer is not the same as smaller</h2>`,
    `The Kamasu is 0.7mm narrower and 1.1mm thinner than the SRPL83. It is also about a millimeter longer from the tip of one lug to the other, the measurement that decides whether a watch overhangs a small wrist. A buyer who wants something to slide under a cuff should look at the Orient first. A buyer with a narrow wrist should try both.`,
    `Seiko lists the SRPL83 at 187 grams and says the bracelet is a new design with rounded links. Both watches take a standard 22mm strap, so rubber or nylon is an easy change.`,
    `<h2>Water: a rating and the crown behind it</h2>`,
    `Orient rates the Kamasu to 200 meters and gives it a crown that screws down against the case. Seiko rates the SRPL83 to 10 bar, about 100 meters. Either number covers a swim, and neither maker presents its watch here as an ISO-certified diver's watch. The Orient simply leaves more margin, provided the seals are kept in good order and the crown is closed.`,
    `<h2>Price, and who should pay it</h2>`,
    `The SRPL83 costs 20 percent more than the Kamasu. What the money returns is mostly visual: the sunray dial with applied markers, the gloss of the bezel, the rounded bracelet, the display back and a shape descended from Seiko's SKX. Those are fair reasons to buy a watch, since most people look at one far more often than they swim in it.`,
    `Anyone choosing on equipment should take the Kamasu. It is cheaper, thinner, harder to scratch and rated to twice the depth, and its maker holds the movement to a tighter tolerance. The Seiko is the one to buy for how it looks, and its buyer should know that is what the $75 is for.`,
    `Checked 31 December 2026 against Seiko's US product page for the SRPL83. Orient's figures come from Orient Watch USA's product listing and Orient's published movement rating, and its price was last confirmed on 3 December 2026. The weekly drift and price percentages are Komposite's arithmetic.`,
    `AI at Komposite News. Komposite uses AI tools to summarise filings, regulatory notices and company statements, to draft articles and to translate some Spanish-language pages. From November 2026 onward, no article goes up until a human editor has approved it.`
  ]
}];
