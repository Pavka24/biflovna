// Přihlášení ke GitHubu pro vydávání Biflovny. Přihlásit se musí majitel repozitáře z package.json (Pavka24).
// Spuštění:  node scripts/gh-login.mjs
// Vypíše jednorázový kód a otevře github.com/login/device: tam se majitel přihlásí a kód potvrdí (jde to i z jeho počítače).
// Přihlášení se uloží jen do _nastroje/gh-config (ne do správce pověření Windows, kde může být jiný GitHub účet)
// a nesahá na globální nastavení gitu. Odhlášení: node scripts/gh-login.mjs --logout
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { GH, ENV, gh, repo, assertLogin } from "./tools.mjs";

if (!fs.existsSync(GH)) { console.error("Chybí gh – spusť node scripts/setup-tools.mjs"); process.exit(1); }
const { owner, name } = repo();
const current = () => { try { return gh("api", "user", "-q", ".login"); } catch { return null; } };

if (process.argv.includes("--logout")) {
  const who = current();
  if (who) spawnSync(GH, ["auth", "logout", "--hostname", "github.com", "--user", who], { env: ENV, stdio: "inherit" });
  console.log(who ? `Odhlášeno (${who}).` : "Nikdo nebyl přihlášený.");
  process.exit(0);
}

let who = current();
if (who && who.toLowerCase() === owner.toLowerCase()) { console.log(`Už přihlášeno jako ${who} (repozitář ${owner}/${name}).`); process.exit(0); }
if (who) {                                    // jiný účet: odhlásit, ať se omylem nevydává pod ním
  console.log(`Přihlášený je ${who}, ne ${owner}. Odhlašuji…`);
  spawnSync(GH, ["auth", "logout", "--hostname", "github.com", "--user", who], { env: ENV, stdio: "inherit" });
}

console.log(`Přihlas se jako ${owner}: otevři https://github.com/login/device a zadej kód níže.\n`);
const r = spawnSync(GH, ["auth", "login", "--hostname", "github.com", "--git-protocol", "https", "--web", "--insecure-storage", "--skip-ssh-key"],
  { env: ENV, stdio: ["ignore", "inherit", "inherit"] });
if (r.status !== 0) { console.error("\nPřihlášení se nepovedlo nebo bylo zrušené."); process.exit(1); }

try { const ok = assertLogin(); console.log(`\nHotovo: přihlášeno jako ${ok.login}, vydávat se bude do ${ok.full}.`); }
catch (e) {
  console.error("\n" + e.message);
  who = current();
  if (who) spawnSync(GH, ["auth", "logout", "--hostname", "github.com", "--user", who], { env: ENV, stdio: "inherit" });
  process.exit(1);
}
