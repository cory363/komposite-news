/*
Komposite News, batch 132: round Nov 28 standard (AI, staff), published 28 Nov 2026. publish.mjs, then wire.mjs. The sources file stays on the queue branch (tools/ is served publicly).

---------- AI: "Every Nvidia Nemotron 3 and 3.5 Model Since December 2025: Parameters, Context Length, Licence and the Benchmarks Nvidia Published" ----------
METHOD (28 Nov 2026): Hugging Face API list of nvidia models matching "Nemotron" (235 repos, curl). Read the README model card of each
  main release with curl from huggingface.co/<repo>/raw/main/README.md: NVIDIA-Nemotron-3-Nano-30B-A3B-BF16, NVIDIA-Nemotron-3-Super-
  120B-A12B-BF16, NVIDIA-Nemotron-3-Nano-4B-BF16, Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16, NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16,
  NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16, NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16, NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16,
  NVIDIA-Nemotron-3.5-Bolt-E4B-BF16, NVIDIA-Nemotron-3.5-Transcribe-30B-A4B, Nemotron-3.5-Embed-8B-BF16, Nemotron-3.5-Rerank-8B-BF16,
  Nemotron-3.5-Rerank-1B-BF16. Release dates, parameter counts, context lengths, licence names and benchmark rows are as each card
  states. Read the NVIDIA Nemotron Open Model License (v. 15 Dec 2025) and OpenMDW 1.1 (WebFetch).
OUR ARITHMETIC: licence by release: Nemotron Open Model License 3 (Nano 30B, Super, Nano 4B), NVIDIA Open Model Agreement 1 (Nano
  Omni), OpenMDW 1.1 every release from Ultra (4 Jun 2026) on. Same-model scores on two Nvidia cards: Nano 30B GPQA 73.0 vs 74.05,
  HLE 10.6 vs 10.89, MMLU-Pro 78.3 vs 78.46 (Lightning card). Super GPQA 79.23 vs 78.60, HLE 18.26 vs 20.30, MMLU-Pro 83.73 vs 83.89,
  SWE-bench 60.47 (OpenHands) vs 63.08 (Verified) (Lightning card). Ultra HLE 26.7 vs 29.2, SWE-bench Verified 70.7 vs 73.9,
  Terminal-Bench 2.1 56.4 vs 54.8, IFBench 81.7 vs 82.9 (Super VL card). Lightning GPQA Diamond 75.44 vs 75.57, HLE 11.72 vs 10.47,
  Terminal-Bench 2.1 24.58 vs 23.46 (Bolt 74B card). Lightning card: Lightning has the top score on 0 of 14 rows.
HERO: Unsplash 76wMkjguUEA (photo-1760842543741-876d7837fa0b), Akshat Sharma: close-up of a circuit board. No people. Not used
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
const HF = m => `https://huggingface.co/nvidia/${m}`;
const NANO = HF("NVIDIA-Nemotron-3-Nano-30B-A3B-BF16");
const SUPER = HF("NVIDIA-Nemotron-3-Super-120B-A12B-BF16");
const NANO4 = HF("NVIDIA-Nemotron-3-Nano-4B-BF16");
const OMNI = HF("Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16");
const ULTRA = HF("NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16");
const LIGHT = HF("NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16");
const SVL = HF("NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16");
const BOLT = HF("NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16");
const BOLTE = HF("NVIDIA-Nemotron-3.5-Bolt-E4B-BF16");
const TRANS = HF("NVIDIA-Nemotron-3.5-Transcribe-30B-A4B");
const EMBED = HF("Nemotron-3.5-Embed-8B-BF16");
const RERANK = HF("Nemotron-3.5-Rerank-8B-BF16");
const RERANK1 = HF("Nemotron-3.5-Rerank-1B-BF16");
const NOML = "https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-nemotron-open-model-license/";
const MDW = "https://openmdw.ai/license/1-1/";
const OMA = "https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-agreement/";

/* ---------- Tables ---------- */
const RELEASES = table(
  ["Model", "Released", "Parameters (total / active)", "Context", "Licence", "What it does"],
  [
    [L(NANO, "Nemotron 3 Nano 30B-A3B"), "15 Dec 2025", "30B / 3.5B", "Up to 1M tokens", "Nemotron Open Model License", "Text, reasoning"],
    [L(SUPER, "Nemotron 3 Super 120B-A12B"), "11 Mar 2026", "120B / 12B", "Up to 1M", "Nemotron Open Model License", "Text, reasoning"],
    [L(NANO4, "Nemotron 3 Nano 4B"), "16 Mar 2026", "3.97B", "Up to 262K", "Nemotron Open Model License", "Small text model for edge devices"],
    [L(OMNI, "Nemotron 3 Nano Omni 30B-A3B"), "28 Apr 2026", "31B / about 3B", "Up to 256K", "NVIDIA Open Model Agreement", "Video, audio, image and text in, text out"],
    [L(ULTRA, "Nemotron 3 Ultra 550B-A55B"), "4 Jun 2026", "550B / 55B", "Up to 1M", "OpenMDW 1.1", "Text, reasoning"],
    [L(LIGHT, "Nemotron 3.5 Lightning 30B-A3B"), "11 Aug 2026", "30B / 3B", "Up to 1M", "OpenMDW 1.1", "Text, reasoning"],
    [L(SVL, "Nemotron 3.5 Super VL 120B-A12B"), "15 Oct 2026", "120B / 12B", "Up to 1M", "OpenMDW 1.1", "Vision and language"],
    [L(BOLT, "Nemotron 3.5 Bolt 74B-A9B"), "15 Oct 2026", "74B / 9B", "Up to 256K", "OpenMDW 1.1", "Compressed from Super VL, for local agents"],
    [`${L(EMBED, "Embed 8B")} and ${L(RERANK, "Rerank 8B")}`, "20 Oct 2026", "8B", "", "OpenMDW 1.1", "Search retrieval, built on Mistral's Ministral 3"],
    [L(BOLTE, "Nemotron 3.5 Bolt E4B"), "23 Oct 2026", "8B / 4B effective", "64K", "OpenMDW 1.1, plus Apache 2.0 for Gemma 4", "Post-trained from Google's Gemma 4 E4B"],
    [L(TRANS, "Nemotron 3.5 Transcribe 30B-A4B"), "28 Oct 2026", "34B / 4.3B", "65,536 tokens, up to 1 hour of audio", "OpenMDW 1.1", "Speech recognition"],
    [L(RERANK1, "Nemotron 3.5 Rerank 1B"), "Public since 13 Nov, card says 30 Nov", "1.55B", "", "OpenMDW 1.1", "Search reranking, built on Ministral 3 3B"]
  ],
  `Each row from the model's Hugging Face card, read on 28 November 2026. Release dates are the dates the cards give. Parameter counts and context lengths are Nvidia's. Quantised copies (FP8, NVFP4, GGUF) and research checkpoints under the Nemotron Labs name are left out.`
);

const LICENCES = table(
  ["Term", "NVIDIA Nemotron Open Model License", "OpenMDW 1.1"],
  [
    ["Used for", "Nano 30B, Super, Nano 4B", "Every release since Ultra in June 2026"],
    ["Commercial use", "Yes, the licence says the works are commercially usable", "Yes, the grant is to deal in the materials without restriction"],
    ["What it covers", "The model and derivative works", "Weights and architecture, plus data, documentation and software released with them"],
    ["Attribution", "A Notice file stating the model is licensed by NVIDIA under its Nemotron licence", "Keep the licence and existing copyright and origin notices"],
    ["Ends if you sue", "Yes, over patent or copyright claims about the model", "Yes, over patent or copyright claims, unless you are countersuing"],
    ["Other terms", "Delaware law, Santa Clara courts, export and sanctions compliance", "No field-of-use limits, no rules on outputs"]
  ],
  `From the ${L(NOML, "Nemotron Open Model License")} (version dated 15 December 2025) and the ${L(MDW, "OpenMDW 1.1 text")}. Komposite's summary, not legal advice.`
);

const DRIFT = table(
  ["Model", "Benchmark", "On its own card", "On a later Nvidia card", "Later card"],
  [
    ["Nemotron 3 Nano", "GPQA", "73.0", "74.05 (Diamond)", "Lightning"],
    ["Nemotron 3 Nano", "Humanity's Last Exam, no tools", "10.6", "10.89", "Lightning"],
    ["Nemotron 3 Super", "Humanity's Last Exam, no tools", "18.26", "20.30", "Lightning"],
    ["Nemotron 3 Super", "SWE-bench", "60.47 (OpenHands)", "63.08 (Verified)", "Lightning"],
    ["Nemotron 3 Ultra", "Humanity's Last Exam", "26.7", "29.2 (text only)", "Super VL"],
    ["Nemotron 3 Ultra", "SWE-bench Verified", "70.7", "73.9", "Super VL"],
    ["Nemotron 3 Ultra", "Terminal-Bench 2.1", "56.4", "54.8", "Super VL"],
    ["Nemotron 3.5 Lightning", "Humanity's Last Exam, no tools", "11.72", "10.47", "Bolt 74B"],
    ["Nemotron 3.5 Lightning", "Terminal-Bench 2.1", "24.58", "23.46", "Bolt 74B"]
  ],
  `Scores for the same model in two of Nvidia's own model cards, from the ${L(NANO, "Nano")}, ${L(SUPER, "Super")}, ${L(ULTRA, "Ultra")}, ${L(LIGHT, "Lightning")}, ${L(SVL, "Super VL")} and ${L(BOLT, "Bolt 74B")} cards. Komposite's comparison.`
);

const LEADERS = table(
  ["Model", "GPQA", "Humanity's Last Exam", "SWE-bench", "Terminal-Bench"],
  [
    [L(NANO, "Nemotron 3 Nano 30B"), "73.0", "10.6", "38.8 (OpenHands)", "8.5 (hard subset)"],
    [L(SUPER, "Nemotron 3 Super 120B"), "79.23", "18.26", "60.47 (OpenHands)", "25.78 (hard subset)"],
    [L(ULTRA, "Nemotron 3 Ultra 550B"), "87.0", "26.7", "70.7 (Verified)", "56.4 (2.1)"],
    [L(LIGHT, "Nemotron 3.5 Lightning 30B"), "75.44 (Diamond)", "11.72 (text only)", "51.56 (Verified)", "24.58 (2.1)"],
    [L(SVL, "Nemotron 3.5 Super VL 120B"), "89.52 (Diamond)", "31.79 (text only)", "71.10 (Verified)", "60.67 (2.1)"],
    [L(BOLT, "Nemotron 3.5 Bolt 74B"), "88.83 (Diamond)", "28.73", "Not reported", "53.93 (2.1)"]
  ],
  `Each model's score as reported on its own Hugging Face card, with the benchmark version in brackets where the card names one. Humanity's Last Exam is without tools. The versions differ, so read down a column with care.`
);

export default [

/* ---------- AI (STANDARD) ---------- */
AI({ slug: "nvidia-nemotron-3-and-3-5-models-parameters-licences-benchmarks", kick: "Open Models",
  headline: "Every Nvidia Nemotron 3 and 3.5 Model Since December 2025: Parameters, Context Length, Licence and the Benchmarks Nvidia Published",
  dek: "Nvidia has released 13 main Nemotron models in a year. Since June every one has shipped under the OpenMDW licence rather than Nvidia's own, and the scores it publishes for a model shift from one of its cards to the next.",
  metaDesc: "Nvidia's Nemotron 3 and 3.5 releases from Dec 2025 to Nov 2026: parameters, context, licence and benchmarks. Every release since Ultra in June uses OpenMDW 1.1.",
  author: "staff", date: "2026-11-28T21:00:00Z",
  capt: "A close-up of a circuit board, in a file photograph.",
  tags: [
    { name: "AI", slug: "ai" },
    { name: "Open Source", slug: "open-source" },
    { name: "Semiconductors", slug: "semiconductors" }
  ],
  related: [
    R("/ai/nvidias-open-models-from-server-to-laptop/", "AI"),
    R("/ai/block-trains-a-voice-model-on-sound-alone/", "AI"),
    R("/markets/the-ai-payoff-stops-at-seven-companies/", "Markets")
  ],
  body: [
    `<strong>Nvidia has released 13 main Nemotron 3 and 3.5 models since 15 December 2025, from a 1.55 billion-parameter reranker to the 550 billion-parameter Nemotron 3 Ultra, and every one since Ultra in June has shipped under the OpenMDW 1.1 licence instead of Nvidia's own Nemotron licence.</strong> The model cards also show that Nvidia's published scores for a given model change from card to card, so a reader comparing Nemotron releases should take each number from the same table.`,
    `The record below is Komposite's, from the Hugging Face card of each release, read on 28 November. Nvidia's Hugging Face account holds 235 repositories with Nemotron in the name. Most are quantised copies or research checkpoints, which are left out here.`,
    `<h2>Every Nemotron 3 and 3.5 release, with size and licence</h2>`,
    RELEASES,
    `Most of the large models are mixtures of experts, which route each token through a small share of the network. Nemotron 3 Ultra holds 550 billion parameters and uses 55 billion per token. Super holds 120 billion and uses 12 billion. The family mixes Mamba-2 layers, a design that handles long inputs cheaply, with standard attention layers. Nvidia lists a context of up to one million tokens for Nano, Super, Ultra, Lightning and Super VL.`,
    `Two releases are not Nvidia's own base models. ${L(BOLTE, "Bolt E4B")} is post-trained from Google's Gemma 4 E4B, and its card says Gemma 4 itself remains under Apache 2.0. ${L(EMBED, "Embed 8B")} and ${L(RERANK1, "Rerank 1B")} start from Mistral's Ministral 3 models. Bolt 74B, according to ${L(BOLT, "its card")}, was compressed from Super VL and has a 2-bit version that fits in 24GB of memory.`,
    `<h2>Why Nvidia switched Nemotron to the OpenMDW licence</h2>`,
    `Nvidia has not explained the switch on any of the cards. What the cards show is the timing. Nano 30B, Super and Nano 4B use the ${L(NOML, "NVIDIA Nemotron Open Model License")}. Nano Omni in April used a third text, the ${L(OMA, "NVIDIA Open Model Agreement")}. From ${L(ULTRA, "Ultra on 4 June")}, every release in the table uses ${L(MDW, "OpenMDW 1.1")}, a licence written for models rather than code.`,
    LICENCES,
    `Analysis: for a company building on these models, the practical change is small but real. Both licences allow commercial use and derivatives, and neither restricts outputs. OpenMDW drops Nvidia's required notice wording and its Delaware choice of law, and it explicitly covers the data and documentation released with the weights. That makes an OpenMDW Nemotron easier to fold into a product that already ships Apache or MIT software.`,
    `<h2>What benchmarks Nvidia published for each Nemotron model</h2>`,
    `Each card carries its own benchmark table, and the tables are not consistent. The early cards report SWE-bench through the OpenHands agent and a hard subset of Terminal-Bench. From Ultra on, the cards switch to SWE-bench Verified and Terminal-Bench 2.1. Komposite took the four benchmarks that appear most often.`,
    LEADERS,
    `On Nvidia's own numbers, the October Super VL release scores above the much larger Ultra on GPQA, Humanity's Last Exam and Terminal-Bench 2.1, with under a quarter of Ultra's active parameters per token. The same card shows Ultra ahead on SWE-bench Verified.`,
    `<h2>The same model scores differently on different Nvidia cards</h2>`,
    `When a later card lists an earlier Nemotron as a comparison, the score often differs from the one on the earlier model's own card. Some gaps come from a changed benchmark version, such as Super's SWE-bench result moving from the OpenHands harness to Verified. Others appear with the benchmark name unchanged. Lightning scores 24.58 on Terminal-Bench 2.1 on its own card and 23.46 on the Bolt 74B card two months later.`,
    DRIFT,
    `None of the gaps is large, and re-running a benchmark gives slightly different results. But some of them are bigger than the margins Nvidia uses to rank models in the same tables, which is why a comparison should take all its numbers from one card.`,
    `<h2>Where Nvidia's own tables show rivals ahead</h2>`,
    `The cards are candid about competitors. On the ${L(LIGHT, "Lightning card")}, Nvidia's model has the top score on none of the 14 benchmark rows. Alibaba's Qwen 3.6 35B leads most of them, and Google's Gemma 4 26B leads on SciCode, IFBench and one agent test. On the ${L(SVL, "Super VL card")}, Qwen3.8-Flash-Next scores 85.80 on Terminal-Bench 2.1 against Super VL's 60.67. Nvidia's case for these models rests on running speed, memory use and the licence rather than on topping every table. Licence terms are where open models now compete: Mistral released Large 4 under ${L("/ai/mistral-hands-over-a-trillion-parameters/", "a modified MIT licence that requires a deal for hosted services")}, a condition neither Nemotron licence imposes. Komposite covered the ${L("/ai/nvidias-open-models-from-server-to-laptop/", "Super VL and Bolt launch in October")}.`,
    `<h2>How to check a Nemotron model's terms before using it</h2>`,
    `<div><ol style="margin:0 0 18px 20px;padding:0"><li>Open the model's Hugging Face page and read the license field at the top of the card, not the family name. Two releases in the same month can carry different licences.</li><li>Read the governing terms line in the card. Bolt E4B adds Gemma 4's Apache 2.0 terms to OpenMDW.</li><li>Check the release date section, which can differ from the date the repository was created.</li><li>Take benchmark scores from a single table, and note the benchmark version beside each number.</li></ol></div>`,
    `<h2>Mistakes to avoid when comparing Nemotron releases</h2>`,
    `Do not read "30B-A3B" as a 30 billion-parameter dense model. The first number is total parameters and the second is active per token. Do not assume a quantised copy, such as an NVFP4 or 2-bit GGUF file, scores like the full-precision model. Bolt 74B's card shows its 24GB version below the BF16 version on most rows. And do not date a model by its repository. The Nano 30B repository was created on 4 December 2025, eleven days before the release date its card gives.`,
    `The newest entry, Rerank 1B, has been downloadable since 13 November, and its card gives a release date of 30 November, the next date on Nvidia's own Nemotron calendar.`,
    `Checked 28 November 2026 against the Hugging Face model cards linked in the first table, the NVIDIA Nemotron Open Model License (version of 15 December 2025) and the OpenMDW 1.1 licence. The licence count by release and the cross-card score comparison are Komposite's.`,
    `AI at Komposite News. Komposite uses AI tools to summarise filings, regulatory notices and company statements, to draft articles and to translate some Spanish-language pages. From November 2026 onward, no article goes up until a human editor has approved it.`
  ]
})

];
