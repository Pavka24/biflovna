// Cesty k nástrojům pro sestavení a vydání. Všechno je ve složce _nastroje/ uvnitř projektu (v gitu není,
// stáhne ji  node scripts/setup-tools.mjs). Cache (Gradle, uv, Python) i přihlášení ke GitHubu jsou taky tam,
// takže nic nemíchá s jinými projekty na počítači.
//
// GitHub: gh má vlastní konfiguraci v _nastroje/gh-config. Přihlásit se musí účet, kterému patří repozitář
// z package.json (webUrl → Pavka24/biflovna). Přihlášení:  node scripts/gh-login.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const T = path.join(ROOT, "_nastroje");
export const UV = path.join(T, "uv", "uv.exe");
export const GH = path.join(T, "gh", "bin", "gh.exe");
export const ISCC = path.join(T, "inno", "ISCC.exe");
export const ENV = {
  ...process.env,
  JAVA_HOME: path.join(T, "jdk"),
  ANDROID_HOME: path.join(T, "android-sdk"),
  ANDROID_SDK_ROOT: path.join(T, "android-sdk"),
  ANDROID_USER_HOME: path.join(T, "android-home"),
  GRADLE_USER_HOME: path.join(T, "gradle"),
  UV_CACHE_DIR: path.join(T, "uv-cache"),
  UV_PYTHON_INSTALL_DIR: path.join(T, "python"),
  UV_TOOL_DIR: path.join(T, "uv-tools"),
  GH_CONFIG_DIR: path.join(T, "gh-config"),
  GH_NO_UPDATE_NOTIFIER: "1",
  GH_PROMPT_DISABLED: "1",
  PYTHONIOENCODING: "utf-8",
  PATH: path.join(T, "jdk", "bin") + path.delimiter + process.env.PATH,
};
delete ENV.GH_TOKEN; delete ENV.GITHUB_TOKEN;            // jen přihlášení z _nastroje/gh-config, nic zvenku

// repozitář, kam se vydává: z webUrl v package.json (https://pavka24.github.io/biflovna/ → Pavka24/biflovna)
export function repo() {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const u = new URL(pkg.webUrl);
  return { owner: u.hostname.split(".")[0], name: u.pathname.split("/").filter(Boolean)[0] };
}
export const gh = (...a) => execFileSync(GH, a, { encoding: "utf8", env: ENV, stdio: ["ignore", "pipe", "pipe"] }).trim();

// Pojistka: vydávat jde jen pod účtem, kterému repozitář patří. Jinak by se web nasadil jinam
// (nebo by se založil nový veřejný repozitář na cizím účtu).
export function assertLogin() {
  if (!fs.existsSync(GH)) throw new Error("Chybí gh – spusť node scripts/setup-tools.mjs");
  let login;
  try { login = gh("api", "user", "-q", ".login"); }
  catch { throw new Error("GitHub není přihlášený – spusť node scripts/gh-login.mjs (přihlásí se majitel repozitáře)."); }
  const { owner, name } = repo();
  if (login.toLowerCase() !== owner.toLowerCase())
    throw new Error(`Přihlášený účet „${login}“ nepatří k repozitáři ${owner}/${name}. Vydání zastaveno.`);
  return { login, full: `${owner}/${name}` };
}

// git s GitHubem jen s tokenem účtu, který ověřil assertLogin (gh auth token z _nastroje/gh-config). Token jde gitu přes proměnnou
// prostředí, ne příkazovou řádkou. Nepoužije se správce pověření Windows ani „gh auth git-credential“: ten na tomhle PC vracel
// token, i když gh hlásil „nepřihlášeno“ (2026-12-04, původ neznámý – mohl by to být jiný GitHub účet).
export function gitGh(cwd, ...args) {
  const token = gh("auth", "token");
  const helper = "!f() { echo username=x-access-token; echo password=$BIFLOVNA_GH_TOKEN; }; f";
  return execFileSync("git", ["-c", "credential.helper=", "-c", "credential.helper=" + helper, ...args],
    { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: { ...ENV, BIFLOVNA_GH_TOKEN: token, GIT_TERMINAL_PROMPT: "0", GCM_INTERACTIVE: "never" } });
}
// Co nesmí do veřejného repozitáře (kontrola před každým commitem při vydání)
export const isSecret = f => ["signing/", "_nastroje/", "_pomocne/", ".impeccable/"].some(p => f.startsWith(p))
  || [".jks", ".keystore", "keystore.properties", ".env"].some(e => f.toLowerCase().endsWith(e));
