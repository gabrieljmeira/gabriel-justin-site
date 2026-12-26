import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "../lib/site.ts";

const origin = SITE.url;
const indexable = process.env.VERCEL_ENV !== "preview" && !new URL(origin).hostname.endsWith(".vercel.app");
const routes = ["/", "/projeto/", "/privacidade/", "/demonstracoes/landing-page/", "/demonstracoes/institucional/"];
const htmlFor = (route) => readFileSync(join("out", route, "index.html"), "utf8");
for (const route of routes) {
  const html = htmlFor(route);
  assert.ok(html.includes(`rel="canonical" href="${origin}${route}"`), `canonical: ${route}`);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `one h1: ${route}`);
  assert.ok(html.includes('lang="pt-BR"'), `language: ${route}`);
  assert.ok(html.includes('property="og:url"'), `og:url: ${route}`);
  assert.ok(html.includes("/social.png"), `social image: ${route}`);
  if (route !== "/" || !indexable) assert.match(html, /name="robots" content="noindex, follow"/);
  else assert.match(html, /name="robots" content="index, follow"/);
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll("&amp;", "&"), `${origin}${route}`);
    if (url.hostname === "wa.me") {
      assert.equal(url.pathname, "/5551984402298", "WhatsApp destination approved by owner");
      assert.ok(url.searchParams.get("text"), "WhatsApp message");
    }
    if (url.origin !== origin) continue;
    const target = htmlFor(url.pathname);
    if (url.hash) assert.ok(target.includes(`id="${url.hash.slice(1)}"`), `anchor: ${url.href}`);
  }
}
const home = htmlFor("/");
const priceBlocks = [...home.matchAll(/<div class="pricing-card-price">([\s\S]*?)<\/div><\/div>/g)].map((match) => match[1].replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
assert.deepEqual(priceBlocks, ["A partir de R$ 600", "A partir de R$ 1.300", "A partir de R$ 700"], "starting prices in pricing cards");
assert.ok(!home.includes('class="pricing-range"'), "price ranges removed from pricing cards");
for (const text of ["Valor final e escopo combinados antes do início.", "300/ano", "Pagamento inicial", "Pix", "7 dias úteis", "48h", "Registrado em seu nome", "atendimento online", "pagos por Pix", "Renovação a partir do 2º ano", "Demonstrativo"])
  assert.ok(home.toLowerCase().includes(text.toLowerCase()), `business term: ${text}`);
const json = home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(json, "structured data present");
const schema = JSON.parse(json[1]);
const services = schema["@graph"].filter((item) => item["@type"] === "Service");
assert.equal(services.length, 4);
assert.deepEqual(services.filter((item) => item.offers).map((item) => item.offers.priceSpecification.minPrice).sort((a, b) => a - b), [600, 700, 1300], "landing page, dashboards and institutional carry a starting price; systems have none");
assert.ok(!home.includes("data-count"), "fixed offer is not a counter");
assert.ok(!home.includes("gj-motion-v1"), "motion follows only the system preference");
assert.ok(home.includes("<p>Principalmente pelo WhatsApp."), "FAQ answers are plain text");
const firstScreen = home.slice(home.indexOf('id="hero-title"'), home.indexOf('id="demonstracoes"')).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
for (const text of ["a partir de R$ 600", "a partir de R$ 1.300", "a partir de R$ 700", "Nos sites", "após a confirmação e o envio dos materiais", "sem você confirmar"])
  assert.ok(firstScreen.includes(text), `first screen: ${text}`);
const showcase = home.slice(home.indexOf('id="demonstracoes"'), home.indexOf('id="valores"'));
assert.ok(showcase.indexOf("Rocket TCG") < showcase.indexOf("Bella Eventos"), "real project comes before the demonstrations");
assert.match(showcase, /href="https:\/\/wa\.me\/[^"]*dashboard[^"]*"[^>]*>Quero um painel assim/, "real project has its own contact button");
const pricing = home.slice(home.indexOf('id="valores"'), home.indexOf('id="processo"'));
assert.ok(!pricing.includes('aria-roledescription="carrossel"'), "prices are not hidden in a carousel");
assert.deepEqual([...pricing.matchAll(/<h3>([^<]+)<\/h3>/g)].map((match) => match[1]), ["Landing page", "Site institucional", "Dashboard", "Sistema"], "four services listed");
assert.equal((pricing.match(/>Inclui</g) ?? []).length, 4, "each service says what it includes");
assert.ok(!pricing.includes("Ideal para"), "shorter cards");
assert.equal((pricing.match(/>Pedir orçamento em 3 etapas/g) ?? []).length, 2, "site buttons say they open the three-step form");
for (const gone of ["section-rail", "about-stack"]) assert.ok(!home.includes(gone), `removed decoration: ${gone}`);
const serviceButtons = [...home.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"[^>]*>Conversar sobre (dashboard|sistema)/g)];
assert.equal(serviceButtons.length, 2, "dashboard and system contact buttons");
for (const [, href, service] of serviceButtons) assert.ok(new URL(href.replaceAll("&amp;", "&")).searchParams.get("text").includes(`um ${service}`), `WhatsApp message asks for ${service}`);
const sitemap = readFileSync("out/sitemap.xml", "utf8");
assert.equal((sitemap.match(/<loc>/g) ?? []).length, indexable ? 1 : 0);
if (indexable) assert.ok(sitemap.includes(`<loc>${origin}/</loc>`));
assert.ok(readFileSync("out/robots.txt", "utf8").includes(`${origin}/sitemap.xml`));
assert.ok(existsSync("out/favicon.svg"));
assert.ok(existsSync("out/social.png"));
assert.ok(htmlFor("/projeto/").includes("/privacidade/"));
console.log("Export verified: 5 routes, approved commercial terms, DDD 51, social metadata, schema, internal links and indexing policy.");

