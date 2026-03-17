const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const { FaRobot, FaSearch, FaSync, FaChartBar, FaFileAlt, FaTerminal, FaBrain } = require("react-icons/fa");

function renderIconSvg(IconComponent, color, size = 256) {
  return ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color, size: String(size) })
  );
}

async function iconToBase64Png(IconComponent, color, size = 256) {
  const svg = renderIconSvg(IconComponent, color, size);
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + pngBuffer.toString("base64");
}

// Helper to create fresh shadow objects (PptxGenJS mutates them)
const makeShadow = () => ({ type: "outer", blur: 6, offset: 2, angle: 135, color: "000000", opacity: 0.12 });

async function main() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.author = "Julien Laugel";
  pres.title = "Commerce Agentique — Autoresearch Loop";

  // Color palette — Ocean/Teal
  const DARK = "0B1D2E";
  const PRIMARY = "0D9488";
  const ACCENT = "14B8A6";
  const LIGHT_BG = "F0FDFA";
  const WHITE = "FFFFFF";
  const TEXT_DARK = "1E293B";
  const TEXT_MUTED = "64748B";

  // Pre-render icons
  const iconRobot = await iconToBase64Png(FaRobot, "#14B8A6", 256);
  const iconSearch = await iconToBase64Png(FaSearch, "#FFFFFF", 256);
  const iconSync = await iconToBase64Png(FaSync, "#FFFFFF", 256);
  const iconChart = await iconToBase64Png(FaChartBar, "#FFFFFF", 256);
  const iconFile = await iconToBase64Png(FaFileAlt, "#FFFFFF", 256);
  const iconTerminal = await iconToBase64Png(FaTerminal, "#14B8A6", 256);
  const iconBrain = await iconToBase64Png(FaBrain, "#14B8A6", 256);

  // =========================================
  // SLIDE 1 — Title
  // =========================================
  let s1 = pres.addSlide();
  s1.background = { color: DARK };

  // Decorative top bar
  s1.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: PRIMARY } });

  // Robot icon
  s1.addImage({ data: iconRobot, x: 4.5, y: 0.8, w: 1, h: 1 });

  // Title
  s1.addText("Commerce Agentique", {
    x: 0.5, y: 2.0, w: 9, h: 1.0,
    fontSize: 44, fontFace: "Georgia", bold: true,
    color: WHITE, align: "center", margin: 0
  });

  // Subtitle
  s1.addText("Autoresearch Loop", {
    x: 0.5, y: 2.9, w: 9, h: 0.6,
    fontSize: 28, fontFace: "Georgia", italic: true,
    color: ACCENT, align: "center", margin: 0
  });

  // Description
  s1.addText("Rapport iteratif sur la transformation du commerce par les agents IA", {
    x: 1.5, y: 3.7, w: 7, h: 0.5,
    fontSize: 14, fontFace: "Calibri",
    color: TEXT_MUTED, align: "center", margin: 0
  });

  // Date
  s1.addText("Mars 2026", {
    x: 0.5, y: 4.8, w: 9, h: 0.4,
    fontSize: 12, fontFace: "Calibri",
    color: TEXT_MUTED, align: "center", margin: 0
  });

  // Bottom bar
  s1.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.565, w: 10, h: 0.06, fill: { color: PRIMARY } });

  // =========================================
  // SLIDE 2 — Le probleme
  // =========================================
  let s2 = pres.addSlide();
  s2.background = { color: LIGHT_BG };

  s2.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: PRIMARY } });

  s2.addText("Le Probleme", {
    x: 0.6, y: 0.3, w: 8.8, h: 0.7,
    fontSize: 32, fontFace: "Georgia", bold: true,
    color: TEXT_DARK, margin: 0
  });

  // Big stat callout
  s2.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 1.2, w: 4.2, h: 2.8,
    fill: { color: DARK }, shadow: makeShadow()
  });
  s2.addText("5-7K", {
    x: 0.6, y: 1.4, w: 4.2, h: 1.2,
    fontSize: 60, fontFace: "Georgia", bold: true,
    color: ACCENT, align: "center", margin: 0
  });
  s2.addText("mots de rapport approfondi", {
    x: 0.6, y: 2.5, w: 4.2, h: 0.4,
    fontSize: 14, fontFace: "Calibri",
    color: WHITE, align: "center", margin: 0
  });
  s2.addText([
    { text: "Analyse multi-dimensionnelle", options: { bullet: true, breakLine: true, color: TEXT_MUTED } },
    { text: "Cas d'usage chiffres (CA, ROI, taux)", options: { bullet: true, breakLine: true, color: TEXT_MUTED } },
    { text: "Prospective 2025-2030", options: { bullet: true, color: TEXT_MUTED } }
  ], {
    x: 1.0, y: 3.0, w: 3.5, h: 0.9,
    fontSize: 11, fontFace: "Calibri", margin: 0
  });

  // Right column — requirements
  s2.addShape(pres.shapes.RECTANGLE, {
    x: 5.2, y: 1.2, w: 4.2, h: 2.8,
    fill: { color: WHITE }, shadow: makeShadow()
  });
  s2.addText("Exigences", {
    x: 5.5, y: 1.4, w: 3.6, h: 0.5,
    fontSize: 20, fontFace: "Georgia", bold: true,
    color: TEXT_DARK, margin: 0
  });
  s2.addText([
    { text: "Profondeur d'analyse, pas de surface", options: { bullet: true, breakLine: true } },
    { text: "Chiffres concrets et sourced", options: { bullet: true, breakLine: true } },
    { text: "6 axes thematiques couverts", options: { bullet: true, breakLine: true } },
    { text: "Ton professionnel business/tech", options: { bullet: true, breakLine: true } },
    { text: "Recherche web a chaque iteration", options: { bullet: true } }
  ], {
    x: 5.5, y: 2.0, w: 3.6, h: 1.8,
    fontSize: 12, fontFace: "Calibri", color: TEXT_DARK, margin: 0,
    paraSpaceAfter: 4
  });

  // Bottom note
  s2.addText("Un rapport sans chiffres concrets ne depasse pas 5/10 sur l'ancrage factuel.", {
    x: 0.6, y: 4.4, w: 8.8, h: 0.4,
    fontSize: 12, fontFace: "Calibri", italic: true,
    color: PRIMARY, margin: 0
  });

  // =========================================
  // SLIDE 3 — Pourquoi autoresearch?
  // =========================================
  let s3 = pres.addSlide();
  s3.background = { color: DARK };

  s3.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: PRIMARY } });

  s3.addText("Pourquoi Autoresearch ?", {
    x: 0.6, y: 0.3, w: 8.8, h: 0.7,
    fontSize: 32, fontFace: "Georgia", bold: true,
    color: WHITE, margin: 0
  });

  // Left — the problem
  s3.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 1.3, w: 4.2, h: 1.5,
    fill: { color: "1A2F44" }, shadow: makeShadow()
  });
  s3.addText("Reflechir + longtemps", {
    x: 0.9, y: 1.4, w: 3.6, h: 0.4,
    fontSize: 16, fontFace: "Georgia", bold: true,
    color: "EF4444", margin: 0
  });
  s3.addText("= rumination", {
    x: 0.9, y: 1.8, w: 3.6, h: 0.3,
    fontSize: 14, fontFace: "Calibri",
    color: "EF4444", margin: 0
  });
  s3.addText("Sans mesure, on ne sait pas si l'output s'ameliore.", {
    x: 0.9, y: 2.2, w: 3.6, h: 0.4,
    fontSize: 12, fontFace: "Calibri",
    color: TEXT_MUTED, margin: 0
  });

  // Right — the solution
  s3.addShape(pres.shapes.RECTANGLE, {
    x: 5.2, y: 1.3, w: 4.2, h: 1.5,
    fill: { color: "1A2F44" }, shadow: makeShadow()
  });
  s3.addText("Reflechir + mesurer", {
    x: 5.5, y: 1.4, w: 3.6, h: 0.4,
    fontSize: 16, fontFace: "Georgia", bold: true,
    color: ACCENT, margin: 0
  });
  s3.addText("= recherche", {
    x: 5.5, y: 1.8, w: 3.6, h: 0.3,
    fontSize: 14, fontFace: "Calibri",
    color: ACCENT, margin: 0
  });
  s3.addText("Le KPI transforme la reflexion en boucle d'amelioration.", {
    x: 5.5, y: 2.2, w: 3.6, h: 0.4,
    fontSize: 12, fontFace: "Calibri",
    color: TEXT_MUTED, margin: 0
  });

  // Arrow between
  s3.addText("→", {
    x: 4.4, y: 1.5, w: 1.2, h: 1.0,
    fontSize: 40, fontFace: "Calibri", bold: true,
    color: PRIMARY, align: "center", valign: "middle", margin: 0
  });

  // Bottom insight
  s3.addImage({ data: iconBrain, x: 0.6, y: 3.3, w: 0.4, h: 0.4 });
  s3.addText("Chaque iteration produit un artefact ET mesure sa qualite. Si le score baisse, on repart du meilleur.", {
    x: 1.2, y: 3.3, w: 8.2, h: 0.5,
    fontSize: 14, fontFace: "Calibri",
    color: WHITE, margin: 0
  });

  // Key numbers
  s3.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 4.1, w: 2.8, h: 1.0,
    fill: { color: "1A2F44" }
  });
  s3.addText("8", {
    x: 0.6, y: 4.1, w: 2.8, h: 0.6,
    fontSize: 36, fontFace: "Georgia", bold: true,
    color: ACCENT, align: "center", margin: 0
  });
  s3.addText("iterations", {
    x: 0.6, y: 4.65, w: 2.8, h: 0.3,
    fontSize: 11, fontFace: "Calibri",
    color: TEXT_MUTED, align: "center", margin: 0
  });

  s3.addShape(pres.shapes.RECTANGLE, {
    x: 3.6, y: 4.1, w: 2.8, h: 1.0,
    fill: { color: "1A2F44" }
  });
  s3.addText("5", {
    x: 3.6, y: 4.1, w: 2.8, h: 0.6,
    fontSize: 36, fontFace: "Georgia", bold: true,
    color: ACCENT, align: "center", margin: 0
  });
  s3.addText("criteres KPI", {
    x: 3.6, y: 4.65, w: 2.8, h: 0.3,
    fontSize: 11, fontFace: "Calibri",
    color: TEXT_MUTED, align: "center", margin: 0
  });

  s3.addShape(pres.shapes.RECTANGLE, {
    x: 6.6, y: 4.1, w: 2.8, h: 1.0,
    fill: { color: "1A2F44" }
  });
  s3.addText("3+", {
    x: 6.6, y: 4.1, w: 2.8, h: 0.6,
    fontSize: 36, fontFace: "Georgia", bold: true,
    color: ACCENT, align: "center", margin: 0
  });
  s3.addText("recherches web / iteration", {
    x: 6.6, y: 4.65, w: 2.8, h: 0.3,
    fontSize: 11, fontFace: "Calibri",
    color: TEXT_MUTED, align: "center", margin: 0
  });

  // =========================================
  // SLIDE 4 — La boucle
  // =========================================
  let s4 = pres.addSlide();
  s4.background = { color: LIGHT_BG };

  s4.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: PRIMARY } });

  s4.addText("La Boucle", {
    x: 0.6, y: 0.3, w: 8.8, h: 0.7,
    fontSize: 32, fontFace: "Georgia", bold: true,
    color: TEXT_DARK, margin: 0
  });

  // Process steps as cards
  const steps = [
    { label: "Think", desc: "Recherche web\nobligatoire\n(min. 3 queries)", icon: iconSearch, num: "1" },
    { label: "Produce", desc: "Rapport MD\n5-7k mots\ncomplet", icon: iconFile, num: "2" },
    { label: "Evaluate", desc: "Rubrique\n5 criteres\ndouble scoring", icon: iconChart, num: "3" },
    { label: "Commit", desc: "Git commit\nsystematique\nmeme si < best", icon: iconSync, num: "4" },
  ];

  const cardW = 2.0;
  const gap = 0.3;
  const totalW = steps.length * cardW + (steps.length - 1) * gap;
  const startX = (10 - totalW) / 2;

  steps.forEach((step, i) => {
    const x = startX + i * (cardW + gap);
    const y = 1.2;

    // Card background
    s4.addShape(pres.shapes.RECTANGLE, {
      x: x, y: y, w: cardW, h: 2.8,
      fill: { color: DARK }, shadow: makeShadow()
    });

    // Step number circle
    s4.addShape(pres.shapes.OVAL, {
      x: x + 0.75, y: y + 0.2, w: 0.5, h: 0.5,
      fill: { color: PRIMARY }
    });
    s4.addText(step.num, {
      x: x + 0.75, y: y + 0.2, w: 0.5, h: 0.5,
      fontSize: 16, fontFace: "Georgia", bold: true,
      color: WHITE, align: "center", valign: "middle", margin: 0
    });

    // Icon
    s4.addImage({ data: step.icon, x: x + 0.7, y: y + 0.9, w: 0.6, h: 0.6 });

    // Label
    s4.addText(step.label, {
      x: x + 0.1, y: y + 1.6, w: cardW - 0.2, h: 0.4,
      fontSize: 16, fontFace: "Georgia", bold: true,
      color: ACCENT, align: "center", margin: 0
    });

    // Description
    s4.addText(step.desc, {
      x: x + 0.1, y: y + 2.0, w: cardW - 0.2, h: 0.7,
      fontSize: 10, fontFace: "Calibri",
      color: TEXT_MUTED, align: "center", margin: 0
    });

    // Arrow between cards
    if (i < steps.length - 1) {
      s4.addText("→", {
        x: x + cardW, y: y + 1.0, w: gap, h: 0.6,
        fontSize: 20, fontFace: "Calibri", bold: true,
        color: PRIMARY, align: "center", valign: "middle", margin: 0
      });
    }
  });

  // Feedback loop note
  s4.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 4.3, w: 8.8, h: 0.8,
    fill: { color: WHITE }, shadow: makeShadow()
  });
  s4.addText([
    { text: "Boucle de feedback : ", options: { bold: true, color: TEXT_DARK } },
    { text: "si le score baisse, l'iteration suivante repart du meilleur artefact precedent. Reflection synthetique toutes les 5 iterations.", options: { color: TEXT_MUTED } }
  ], {
    x: 0.9, y: 4.3, w: 8.2, h: 0.8,
    fontSize: 13, fontFace: "Calibri", valign: "middle", margin: 0
  });

  // =========================================
  // SLIDE 5 — Le KPI
  // =========================================
  let s5 = pres.addSlide();
  s5.background = { color: DARK };

  s5.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: PRIMARY } });

  s5.addText("Le KPI : report_quality", {
    x: 0.6, y: 0.3, w: 8.8, h: 0.7,
    fontSize: 32, fontFace: "Georgia", bold: true,
    color: WHITE, margin: 0
  });

  s5.addText("Track B — Self-eval (double scoring independant)", {
    x: 0.6, y: 0.9, w: 8.8, h: 0.4,
    fontSize: 14, fontFace: "Calibri", italic: true,
    color: TEXT_MUTED, margin: 0
  });

  // Criteria table
  const criteria = [
    { name: "Couverture thematique", desc: "6 axes traites avec equilibre" },
    { name: "Profondeur d'analyse", desc: "Au-dela des evidences, mecanismes, nuances" },
    { name: "Ancrage factuel & chiffre", desc: "CA, ROI, taux, users, funding — concrets ET quantifies" },
    { name: "Coherence argumentative", desc: "Fil narratif clair, sections qui se renforcent" },
    { name: "Qualite redactionnelle", desc: "Clarte, fluidite, ton business/tech" },
  ];

  criteria.forEach((c, i) => {
    const y = 1.5 + i * 0.72;

    s5.addShape(pres.shapes.RECTANGLE, {
      x: 0.6, y: y, w: 8.8, h: 0.62,
      fill: { color: i % 2 === 0 ? "1A2F44" : "152538" }
    });

    // Left accent
    s5.addShape(pres.shapes.RECTANGLE, {
      x: 0.6, y: y, w: 0.06, h: 0.62,
      fill: { color: PRIMARY }
    });

    s5.addText(c.name, {
      x: 0.9, y: y, w: 3.2, h: 0.62,
      fontSize: 14, fontFace: "Georgia", bold: true,
      color: WHITE, valign: "middle", margin: 0
    });

    s5.addText(c.desc, {
      x: 4.2, y: y, w: 5.0, h: 0.62,
      fontSize: 12, fontFace: "Calibri",
      color: TEXT_MUTED, valign: "middle", margin: 0
    });
  });

  // Calibration
  s5.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 5.1 - 0.75, w: 8.8, h: 0.55,
    fill: { color: "0F1A27" }
  });
  s5.addText([
    { text: "Calibration : ", options: { bold: true, color: ACCENT } },
    { text: "10 = think tank    ", options: { color: WHITE } },
    { text: "7-8 = rapport pro solide    ", options: { color: TEXT_MUTED } },
    { text: "5 = blog generique    ", options: { color: TEXT_MUTED } },
    { text: "0 = hors-sujet", options: { color: "EF4444" } }
  ], {
    x: 0.9, y: 5.1 - 0.75, w: 8.2, h: 0.55,
    fontSize: 12, fontFace: "Calibri", valign: "middle", margin: 0
  });

  // =========================================
  // SLIDE 6 — L'artefact
  // =========================================
  let s6 = pres.addSlide();
  s6.background = { color: LIGHT_BG };

  s6.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: PRIMARY } });

  s6.addText("L'Artefact", {
    x: 0.6, y: 0.3, w: 8.8, h: 0.7,
    fontSize: 32, fontFace: "Georgia", bold: true,
    color: TEXT_DARK, margin: 0
  });

  // Left — format
  s6.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 1.2, w: 4.2, h: 3.8,
    fill: { color: WHITE }, shadow: makeShadow()
  });

  s6.addText("Rapport Markdown", {
    x: 0.9, y: 1.3, w: 3.6, h: 0.5,
    fontSize: 18, fontFace: "Georgia", bold: true,
    color: TEXT_DARK, margin: 0
  });

  const sections = [
    "1. Etat des lieux — agents dans le commerce",
    "2. Parcours client — recherche, achat, SAV",
    "3. Modeles economiques — agent-to-agent",
    "4. Impact marques — SEO agentique, pricing",
    "5. Ethique — biais, transparence, regulation",
    "6. Prospective 2025-2030 — scenarios"
  ];

  s6.addText(sections.map((s, i) => ({
    text: s,
    options: { bullet: true, breakLine: i < sections.length - 1, color: TEXT_DARK }
  })), {
    x: 0.9, y: 1.9, w: 3.6, h: 2.8,
    fontSize: 12, fontFace: "Calibri", margin: 0,
    paraSpaceAfter: 6
  });

  // Right — improvement visualization
  s6.addShape(pres.shapes.RECTANGLE, {
    x: 5.2, y: 1.2, w: 4.2, h: 3.8,
    fill: { color: DARK }, shadow: makeShadow()
  });

  s6.addText("Amelioration iterative", {
    x: 5.5, y: 1.3, w: 3.6, h: 0.5,
    fontSize: 18, fontFace: "Georgia", bold: true,
    color: WHITE, margin: 0
  });

  // Score progression bars
  const scores = [
    { label: "Baseline", score: 0.30, color: "EF4444" },
    { label: "Iteration 2", score: 0.50, color: "F59E0B" },
    { label: "Iteration 4", score: 0.65, color: "F59E0B" },
    { label: "Iteration 6", score: 0.75, color: ACCENT },
    { label: "Iteration 8", score: 0.85, color: PRIMARY },
  ];

  scores.forEach((s, i) => {
    const y = 2.0 + i * 0.55;
    const barMaxW = 2.8;

    s6.addText(s.label, {
      x: 5.5, y: y, w: 1.5, h: 0.35,
      fontSize: 10, fontFace: "Calibri",
      color: TEXT_MUTED, valign: "middle", margin: 0
    });

    // Bar background
    s6.addShape(pres.shapes.RECTANGLE, {
      x: 7.0, y: y + 0.05, w: barMaxW, h: 0.25,
      fill: { color: "1A2F44" }
    });

    // Bar fill
    s6.addShape(pres.shapes.RECTANGLE, {
      x: 7.0, y: y + 0.05, w: barMaxW * s.score, h: 0.25,
      fill: { color: s.color }
    });

    // Score text
    s6.addText((s.score * 10).toFixed(1), {
      x: 7.0 + barMaxW * s.score + 0.1, y: y, w: 0.5, h: 0.35,
      fontSize: 10, fontFace: "Calibri", bold: true,
      color: s.color, valign: "middle", margin: 0
    });
  });

  s6.addText("Objectif illustratif — scores reels determines par la boucle", {
    x: 5.5, y: 4.6, w: 3.6, h: 0.3,
    fontSize: 9, fontFace: "Calibri", italic: true,
    color: TEXT_MUTED, margin: 0
  });

  // =========================================
  // SLIDE 7 — Comment lancer
  // =========================================
  let s7 = pres.addSlide();
  s7.background = { color: DARK };

  s7.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: PRIMARY } });

  s7.addText("Comment Lancer", {
    x: 0.6, y: 0.3, w: 8.8, h: 0.7,
    fontSize: 32, fontFace: "Georgia", bold: true,
    color: WHITE, margin: 0
  });

  s7.addImage({ data: iconTerminal, x: 0.6, y: 1.3, w: 0.5, h: 0.5 });
  s7.addText("3 etapes", {
    x: 1.3, y: 1.3, w: 4, h: 0.5,
    fontSize: 18, fontFace: "Georgia", bold: true,
    color: ACCENT, valign: "middle", margin: 0
  });

  // Steps
  const launchSteps = [
    { num: "1", title: "Ouvrir Claude Code", desc: "dans le dossier commerce-agentique/" },
    { num: "2", title: "Lancer la commande", desc: '"Lis LOOP_INSTRUCTIONS.md et lance la boucle pour 8 iterations"' },
    { num: "3", title: "Attendre ~40 min", desc: "L'agent recherche, redige, evalue et commite en autonomie" },
  ];

  launchSteps.forEach((step, i) => {
    const y = 2.1 + i * 1.0;

    s7.addShape(pres.shapes.RECTANGLE, {
      x: 0.6, y: y, w: 8.8, h: 0.8,
      fill: { color: "1A2F44" }, shadow: makeShadow()
    });

    // Number circle
    s7.addShape(pres.shapes.OVAL, {
      x: 0.9, y: y + 0.15, w: 0.5, h: 0.5,
      fill: { color: PRIMARY }
    });
    s7.addText(step.num, {
      x: 0.9, y: y + 0.15, w: 0.5, h: 0.5,
      fontSize: 18, fontFace: "Georgia", bold: true,
      color: WHITE, align: "center", valign: "middle", margin: 0
    });

    s7.addText(step.title, {
      x: 1.7, y: y + 0.05, w: 7.4, h: 0.4,
      fontSize: 16, fontFace: "Georgia", bold: true,
      color: WHITE, margin: 0
    });

    s7.addText(step.desc, {
      x: 1.7, y: y + 0.4, w: 7.4, h: 0.35,
      fontSize: 12, fontFace: "Calibri",
      color: TEXT_MUTED, margin: 0
    });
  });

  // Bottom
  s7.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.565, w: 10, h: 0.06, fill: { color: PRIMARY } });

  // Write file
  await pres.writeFile({ fileName: "/Users/julien.laugel/Dropbox/code/commerce-agentique/commerce-agentique-deck.pptx" });
  console.log("PPTX generated successfully!");
}

main().catch(err => { console.error(err); process.exit(1); });
