// Run from your project root:  node split.mjs
import fs from "fs";
import path from "path";

const SRC = "src/App.jsx", BACKUP = "src/App.original.jsx";
if (!fs.existsSync(BACKUP)) fs.copyFileSync(SRC, BACKUP);
const code = fs.readFileSync(BACKUP, "utf8").replace(/\r\n/g, "\n")
  // two small bug fixes
  .replace('href={"/projects/" + c.slug}', "href={c.href}")
  .replace("aq-phf-orb", "aq-ph-orb");

const layout = {
  "styles.js": "styles",
  "data/agency.js": "AGENCY",
  "data/content.jsx": "heroHeadlines heroRoles allSkills processSteps skillGroups heroStats industries homeServices homeNumbers engageModels whyUs industryCards techStack whoWeServe",
  "data/services.js": "servicePages",
  "data/projects.js": "siteProjects projectCategories stepTitles",
  "data/about.js": "aboutValues aboutPurpose aboutReasons aboutRoles teamPoints aboutSteps teamFlow",
  "hooks/index.js": "useSpotlight useMagnetic useCountUp useTypewriter useRoute",
  "utils/router.js": "parseRoute navigate readRoute",
  "components/common.jsx": "Reveal ScrollProgress SectionHead Crumbs CtaBand TagCard ProcessCard",
  "components/icons.jsx": "CopyIcon CheckIcon ArrowIcon WhatsAppIcon MailIcon LogoMark LogoWord",
  "components/layout/Background.jsx": "SPARKS CinematicBackground",
  "components/layout/Footer.jsx": "SiteFooter",
  "components/cards.jsx": "hostOf SiteShot ProjectCard ServiceCard AboutCard",
  "components/hero/Hero.jsx": "HeroStat SkillsMarquee HeroVideo HeroParticles RotatingHeadline",
  "components/hero/HeroStage.jsx": "SCREEN_LINES STAGE_MS og BAR_H HeroStage",
  "components/hero/SceneDeveloper.jsx": "SceneDeveloper",
  "components/hero/SceneWriter.jsx": "STARS SKYLINE SceneWriter",
  "components/home/HomeSections.jsx": "HomeServiceCard LoopNumber NumbersLoop ProcessTimeline HomeProcess HomeStack",
  "components/about/AboutParts.jsx": "AboutBlock AboutCards purposeArt PurposeSection TeamFlow Capabilities",
  "pages/AboutPage.jsx": "AboutPage",
  "pages/ServicePage.jsx": "ServicePage",
  "pages/ProjectsPage.jsx": "ProjectsPage",
  "pages/ProjectPage.jsx": "CaseHead ProjectPage",
  "pages/HomePage.jsx": "",
  "App.jsx": "AgencyPortfolio",
};

// cut the file at every top-level declaration
const re = /^(export default )?(const|function) ([A-Za-z_]\w*)/gm;
const found = [...code.matchAll(re)];
const blocks = {};
found.forEach((m, i) => {
  const lines = code.slice(m.index, found[i + 1]?.index).split("\n");
  while (lines.length && /^\s*(\/\/.*)?$/.test(lines.at(-1))) lines.pop();
  blocks[m[3]] = lines.join("\n");
});

const home = {};
for (const [file, names] of Object.entries(layout))
  for (const n of names.split(" ").filter(Boolean)) if (blocks[n]) home[n] = file;
for (const n in blocks) if (!home[n]) home[n] = "components/other.jsx";

// move the home page markup out of App into its own page
const app = blocks.AgencyPortfolio;
const a = app.indexOf('{route.name === "home" && (');
const b = app.indexOf('{(route.name === "home" || route.name === "contact")');
if (a > -1 && b > a) {
  const part = app.slice(a, b);
  const jsx = part.slice(part.indexOf("<>"), part.lastIndexOf("</>") + 3);
  blocks.HomePage = `function HomePage({ openContact }) {\n  const quoteMagnetic = useMagnetic(0.15);\n  const typedRole = useTypewriter(heroRoles);\n  return (\n    ${jsx}\n  );\n}`;
  home.HomePage = "pages/HomePage.jsx";
  blocks.AgencyPortfolio = (app.slice(0, a) + '{route.name === "home" && <HomePage openContact={openContact} />}\n\n        ' + app.slice(b))
    .replace(/^.*const (typedRole|quoteMagnetic) = .*\n/gm, "");
}

const has = (text, n) => new RegExp(`(?<![\\w.-])${n}(?![\\w-])`).test(text);
const files = {};
for (const n in blocks) (files[home[n]] ||= []).push(n);

for (const [file, names] of Object.entries(files)) {
  const body = names.map((n) => (blocks[n].startsWith("export") ? "" : "export ") + blocks[n]).join("\n\n");
  const scan = file === "styles.js" ? "" : body;
  const imports = [];
  const hooks = ["useEffect", "useRef", "useState"].filter((h) => has(scan, h));
  if (hooks.length) imports.push(`import { ${hooks.join(", ")} } from "react";`);
  const from = {};
  for (const n in blocks)
    if (home[n] !== file && n !== "AgencyPortfolio" && has(scan, n)) (from[home[n]] ||= []).push(n);
  for (const [f, list] of Object.entries(from)) {
    let rel = path.posix.relative(path.posix.dirname(file), f);
    if (!rel.startsWith(".")) rel = "./" + rel;
    imports.push(`import { ${list.join(", ")} } from "${rel}";`);
  }
  const out = path.join("src", file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, (imports.length ? imports.join("\n") + "\n\n" : "") + body + "\n");
  console.log("created", out);
}