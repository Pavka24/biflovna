// Sestaví VŠE k rozeslání:  Instalace/PC/Biflovna-Setup.exe  +  Instalace/Android/Biflovna.apk  +  Instalace/Linux/Biflovna.deb  +  Instalace/iOS/Biflovna.mobileconfig,
// commitne a pushne zdrojáky (main), nahraje instalátory na GitHub Releases a web na GitHub Pages.
// Spuštění:  node scripts/release.mjs        (verze se bere z package.json)
// Volby:     --pc  jen PC  |  --android  jen Android  |  --linux  jen Linux  |  --ios  jen iOS + nasazení webu  |  --publish  jen commit + Release
// Nástroje bere z _nastroje/ (scripts/tools.mjs), GitHub jen pod účtem majitele repozitáře (node scripts/gh-login.mjs).
import { execFileSync, execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { ROOT, T, UV, ISCC, ENV, gh, gitGh, isSecret, assertLogin } from "./tools.mjs";

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const [maj, min, pat] = pkg.version.split(".").map(Number);
const versionCode = maj * 10000 + min * 100 + pat;
const only = process.argv.slice(2);
const want = k => !only.length || only.includes("--" + k);
const publish = !only.length || only.includes("--publish");
const run = (file, args, cwd = ROOT) => {
  console.log("› " + [path.basename(file), ...args].join(" "));
  const o = { cwd, stdio: "inherit", env: ENV };
  if (/\.(bat|cmd)$/i.test(file)) execSync(`"${file}" ${args.join(" ")}`, o);   // .bat/.cmd jen přes shell (argumenty jsou tu pevné, bez mezer)
  else execFileSync(file, args, o);
};
const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: ENV }).trim();
const step = t => console.log(`\n=== ${t} ===`);
const newer = (a, b) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
if (!pkg.webUrl) throw new Error("V package.json chybí webUrl (https://pavka24.github.io/biflovna/)");

// ---- pojistky ještě před sestavením (ať se nečeká na build, když se stejně nevydá) ----
let full = null;
if (publish || want("ios")) {
  step("Kontrola před vydáním");
  ({ full } = assertLogin());
  if (!git("config", "--local", "--get", "user.email")) throw new Error("Repozitář nemá vlastní user.email (git config --local) – commit by šel pod cizím jménem.");
  if (publish && git("rev-parse", "--abbrev-ref", "HEAD") !== "main") throw new Error("Vydává se jen z větve main.");
  let latest = null;
  try { latest = gh("release", "view", "--repo", full, "--json", "tagName", "-q", ".tagName").replace(/^v/, ""); } catch { /* zatím žádný release */ }
  if (latest && newer(latest, pkg.version)) throw new Error(`Na Releases je novější verze ${latest} než ${pkg.version}. Zvyš verzi v package.json.`);
  console.log(`účet ${full.split("/")[0]}, repozitář ${full}, poslední vydaná verze ${latest || "–"} → ${pkg.version}`);
}

const OUT_PC = path.join(ROOT, "Instalace", "PC"), OUT_AND = path.join(ROOT, "Instalace", "Android");

step("Ikony");
run(UV, ["run", "--no-project", "--python", "3.13", "--with", "pywebview", "--with", "pillow", "python", "scripts/render_icons.py"]);
fs.cpSync(path.join(ROOT, "build/icons/android"), path.join(ROOT, "android/app/src/main/res"), { recursive: true });   // stejná ikona i v APK

step(`Web ${pkg.version}`);
run(process.execPath, ["scripts/build-web.mjs"]);

if (want("ios")) { step("iOS (profil + instalační stránka)"); run(process.execPath, ["scripts/build-ios.mjs"]); }

if (want("pc")) {
  step("PC aplikace (PyInstaller)");
  fs.rmSync(path.join(ROOT, "dist/desktop"), { recursive: true, force: true });
  run(UV, ["run", "--no-project", "--python", "3.13", "--with", "pywebview", "--with", "pyinstaller", "python", "-m", "PyInstaller", "--noconfirm", "--onedir", "--windowed",
    "--name", "Biflovna", "--icon", path.join(ROOT, "build/icons/icon.ico"), "--add-data", path.join(ROOT, "dist/www") + ";www",
    "--workpath", "build/pyi", "--specpath", "build/pyi", "--distpath", "dist/desktop", "--exclude-module", "tkinter", "--exclude-module", "unittest", "--exclude-module", "pydoc", "desktop/app.py"]);
  step("PC instalátor (Inno Setup)");
  fs.rmSync(OUT_PC, { recursive: true, force: true }); fs.mkdirSync(OUT_PC, { recursive: true });
  run(ISCC, ["/Q", `/DAppVersion=${pkg.version}`, "Biflovna.iss"], path.join(ROOT, "installer"));
}

if (want("linux")) { step("Linux balíček (.deb)"); run(process.execPath, ["scripts/build-linux.mjs"]); }

if (want("android")) {
  step("Android APK (Capacitor)");
  if (!fs.existsSync(path.join(ROOT, "signing", "keystore.properties"))) throw new Error("Chybí signing/keystore.properties – bez původního klíče se APK přes starou verzi nenainstaluje.");
  fs.writeFileSync(path.join(ROOT, "android/local.properties"), `sdk.dir=${path.join(T, "android-sdk").split(path.sep).join("/")}\n`);
  const g = path.join(ROOT, "android/app/build.gradle");
  fs.writeFileSync(g, fs.readFileSync(g, "utf8")
    .replace(/versionCode [0-9]+/, `versionCode ${versionCode}`)
    .replace(/versionName "[^"]*"/, `versionName "${pkg.version}"`));
  fs.rmSync(OUT_AND, { recursive: true, force: true }); fs.mkdirSync(OUT_AND, { recursive: true });
  run(process.execPath, [path.join(ROOT, "node_modules", "@capacitor", "cli", "bin", "capacitor"), "sync", "android"]);   // bez npx.cmd (v uvozovkách špatně najde svou složku)
  run(path.join(ROOT, "android", "gradlew.bat"), ["assembleRelease", "--no-daemon", "-q"], path.join(ROOT, "android"));
  fs.copyFileSync(path.join(ROOT, "android/app/build/outputs/apk/release/app-release.apk"), path.join(OUT_AND, "Biflovna.apk"));
}

if (publish) {                                             // zdrojáky do gitu (main) – bez klíče, nástrojů a výstupů
  step("Git commit + push");
  git("add", "-A");
  const bad = git("diff", "--cached", "--name-only").split("\n").filter(Boolean).filter(isSecret);
  if (bad.length) { git("reset", "-q"); throw new Error("Do commitu se dostalo, co nesmí do veřejného repozitáře:\n  " + bad.join("\n  ")); }
  try { git("commit", "-q", "-m", `Biflovna ${pkg.version}`, "-m", "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"); console.log("commit Biflovna " + pkg.version); }
  catch { console.log("beze změn – nic k commitu"); }
  gitGh(ROOT, "push", "-q", `https://github.com/${full}.git`, "main");
  console.log(`push → https://github.com/${full}`);
  step("GitHub Release"); run(process.execPath, ["scripts/publish-release.mjs"]);   // instalátory, pak web (version.json)
}
if (want("ios")) { step("Nasazení webu (GitHub Pages)"); run(process.execPath, ["scripts/deploy-web.mjs"]); }

step("Hotovo");
for (const d of [OUT_PC, OUT_AND, path.join(ROOT, "Instalace", "Linux"), path.join(ROOT, "Instalace", "iOS")]) if (fs.existsSync(d)) for (const f of fs.readdirSync(d))
  console.log(`  ${path.relative(ROOT, path.join(d, f))}  (${(fs.statSync(path.join(d, f)).size / 1048576).toFixed(1)} MB)`);
