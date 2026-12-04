// Nahraje instalátory z Instalace/ jako GitHub Release v<verze> do repozitáře z webUrl (Pavka24/biflovna).
// Stálé odkazy: https://github.com/<účet>/biflovna/releases/latest/download/Biflovna-Setup.exe | Biflovna.apk | Biflovna.deb
// Pouští ho release.mjs; vydává jen pod účtem majitele repozitáře (assertLogin).
import fs from "node:fs";
import path from "node:path";
import { ROOT, gh, assertLogin } from "./tools.mjs";

const { full } = assertLogin();
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const tag = "v" + pkg.version;
const files = ["PC/Biflovna-Setup.exe", "Android/Biflovna.apk", "Linux/Biflovna.deb", "iOS/Biflovna.mobileconfig"]
  .map(f => path.join(ROOT, "Instalace", f)).filter(f => fs.existsSync(f));
if (!files.length) throw new Error("V Instalace/ nejsou žádné instalátory – nejdřív node scripts/release.mjs");

const notes = `Biflovna ${pkg.version}

- **Windows:** Biflovna-Setup.exe
- **Android:** Biflovna.apk
- **Linux (Mint, Ubuntu):** Biflovna.deb
- **iPhone:** ${pkg.webUrl}ios/`;
let exists = true;
try { gh("release", "view", tag, "--repo", full); } catch { exists = false; }
if (exists) gh("release", "upload", tag, ...files, "--repo", full, "--clobber");
else gh("release", "create", tag, ...files, "--repo", full, "--title", `Biflovna ${pkg.version}`, "--notes", notes, "--latest");
console.log(`Release ${tag} → https://github.com/${full}/releases/tag/${tag} (${files.length} souborů)`);
