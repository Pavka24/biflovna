// Nahraje dist/www na GitHub Pages (repozitář z webUrl, větev gh-pages). Web je veřejný: jde tam JEN sestavený web
// (otázky, výpisky, obrázky seminářů), žádné zdrojáky ani podpisový klíč.
// Vydává jen pod účtem majitele repozitáře (assertLogin); repozitář nezakládá (nový veřejný repozitář na cizím účtu nechceme).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { ROOT, gh, gitGh, repo, assertLogin } from "./tools.mjs";

const { full } = assertLogin();
const { owner, name } = repo();
try { gh("repo", "view", full, "--json", "name"); }
catch { throw new Error(`Repozitář ${full} neexistuje nebo k němu přihlášený účet nemá přístup. Nasazení zastaveno.`); }

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const www = path.join(ROOT, "dist", "www");
if (!fs.existsSync(path.join(www, "version.json"))) throw new Error("Chybí dist/www – nejdřív node scripts/build-web.mjs");
const tmp = path.join(ROOT, "build", "pages");
const git = (...a) => execFileSync("git", ["-c", "user.name=Biflovna", "-c", "user.email=biflovna@users.noreply.github.com", ...a], { cwd: tmp, stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" });
fs.rmSync(tmp, { recursive: true, force: true });
fs.cpSync(www, tmp, { recursive: true });
fs.writeFileSync(path.join(tmp, ".nojekyll"), "");
try {
  git("init", "-q", "-b", "gh-pages");
  git("add", "-A");
  git("commit", "-q", "-m", `Biflovna ${pkg.version}`);
  gitGh(tmp, "push", "-q", "--force", `https://github.com/${full}.git`, "gh-pages");
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }

try { gh("api", "-X", "POST", `repos/${full}/pages`, "-f", "source[branch]=gh-pages", "-f", "source[path]=/"); console.log("GitHub Pages zapnuté."); }
catch { /* už zapnuté */ }
console.log(`Nasazeno: https://${owner.toLowerCase()}.github.io/${name}/  (iPhone: …/${name}/ios/) – změna se projeví do ~1 min`);
