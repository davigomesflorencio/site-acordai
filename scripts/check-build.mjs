// Verifica se o build de produção está íntegro. Rode após `npm run build`.
// Uso: node scripts/check-build.mjs
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const MAIN_JS_BUDGET_KB = 150;

const errors = [];
const fail = (msg) => errors.push(msg);
const ok = (msg) => console.log(`  ✓ ${msg}`);
const section = (title) => console.log(`\n${title}`);

const read = (filePath) => readFileSync(filePath, "utf8");
const walk = (dir, filter, out = []) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, filter, out);
    else if (filter(full)) out.push(full);
  }
  return out;
};

section("Arquivos do build");
for (const file of [
  "dist/index.html",
  "dist/privacy-policy/index.html",
  "dist/404.html",
  "dist/icon.webp",
  "dist/screenshots/banner.webp",
]) {
  if (existsSync(file)) ok(file);
  else fail(`${file} não foi gerado`);
}

if (errors.length) report();

const html = read("dist/index.html");

section("SEO do index.html");
const seoChecks = [
  ["<title>", /<title>[^<]{10,}<\/title>/],
  ['<meta name="description">', /<meta name="description"[\s\S]*?content="[^"]{40,}"/],
  ['<meta property="og:title">', /<meta property="og:title" content="[^"]+"/],
  ["dados estruturados (JSON-LD)", /<script type="application\/ld\+json">/],
];
for (const [name, re] of seoChecks) {
  if (re.test(html)) ok(name);
  else fail(`index.html sem ${name}`);
}

section("Assets referenciados pelo index.html");
for (const [, ref] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
  if (existsSync(path.join("dist", ref))) ok(ref);
  else fail(`index.html aponta para ${ref}, que não existe em dist/`);
}

section("Tamanho do JS principal");
const entry = html.match(
  /<script type="module" crossorigin src="(\/assets\/[^"]+\.js)"/
)?.[1];
if (!entry) {
  fail("script principal não encontrado em dist/index.html");
} else {
  const kb = gzipSync(readFileSync(path.join("dist", entry))).length / 1024;
  const msg = `${entry}: ${kb.toFixed(1)} KB gzip (limite ${MAIN_JS_BUDGET_KB} KB)`;
  if (kb <= MAIN_JS_BUDGET_KB) ok(msg);
  else fail(`JS principal acima do limite — ${msg}`);
}

section("Imagens locais em public/");
const sources = [
  ...walk("src", (f) => /\.(tsx?|css)$/.test(f)),
  "index.html",
];
let checkedImages = 0;
for (const file of sources) {
  for (const [, ref] of read(file).matchAll(
    /["'(](\/[\w\-./]+\.(?:png|jpe?g|webp|avif|svg|gif|ico))["')]/g
  )) {
    const local = path.join("public", ref.slice(1));
    if (existsSync(local) && statSync(local).isFile()) checkedImages++;
    else fail(`${file} cita ${ref}, que não existe em public/`);
  }
}
ok(`${checkedImages} referências de imagem validadas em public/`);

report();

function report() {
  if (errors.length) {
    console.error(`\n✗ ${errors.length} problema(s):`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }
  console.log("\n✓ Todas as checagens do build passaram");
  process.exit(0);
}
