/**
 * Builds the 100% static, zero-CDN KlarXML Browser Validator bundle into ./dist/
 *  1. Downloads latest official KoSIT validator-configuration-xrechnung ZIP (or uses --kosit-dir)
 *  2. Compiles official EN 16931 + XRechnung CII/UBL Schematron XSLs into browser SEF JSON via xslt3
 *  3. Downloads official Saxonica SaxonJS 2.7 browser runtime (SaxonJS2.rt.js)
 *  4. Copies local pdfjs-dist browser modules (for ZUGFeRD PDF XML extraction)
 *  5. Emits dist/rules/manifest.json and copies index.html, styles.css, app.js
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const RULES_OUT = path.join(DIST, "rules");
const LIB_OUT = path.join(DIST, "lib");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "klarxml-web-build-"));

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function walkFiles(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, acc);
    else acc.push(full);
  }
  return acc;
}

async function downloadFile(url, destPath) {
  console.log(`Downloading ${url} ...`);
  const resp = await fetch(url, {
    headers: { "User-Agent": "KlarXML-Web-Validator-Build/1.0" },
    redirect: "follow"
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status} while downloading ${url}`);
  const buf = Buffer.from(await resp.arrayBuffer());
  fs.writeFileSync(destPath, buf);
}

function unzipFile(zipPath, outDir) {
  ensureDir(outDir);
  if (process.platform === "win32") {
    execFileSync("powershell", [
      "-NoProfile",
      "-Command",
      `Expand-Archive -Path '${zipPath}' -DestinationPath '${outDir}' -Force`
    ], { stdio: "inherit" });
  } else {
    execFileSync("unzip", ["-oq", zipPath, "-d", outDir], { stdio: "inherit" });
  }
}

async function fetchKositRules(localDirArg) {
  if (localDirArg) {
    console.log(`Using local KoSIT directory: ${localDirArg}`);
    return { dir: path.resolve(localDirArg), releaseTag: "local-custom" };
  }

  const headers = {
    "User-Agent": "KlarXML-Web-Validator-Build/1.0",
    Accept: "application/vnd.github+json"
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const apiResp = await fetch(
    "https://api.github.com/repos/itplr-kosit/validator-configuration-xrechnung/releases/latest",
    { headers }
  );
  let tag = "2026-08-31";
  let zipName = "xrechnung-3.0.2-validator-configuration-2026-08-31.zip";
  let zipUrl = `https://github.com/itplr-kosit/validator-configuration-xrechnung/releases/download/v${tag}/${zipName}`;

  if (apiResp.ok) {
    const rel = await apiResp.json();
    tag = rel.tag_name || rel.name || tag;
    const zipAsset = (rel.assets || []).find(
      (a) => a.name.toLowerCase().endsWith(".zip") && a.name.toLowerCase().includes("validator-configuration")
    ) || (rel.assets || []).find((a) => a.name.toLowerCase().endsWith(".zip"));
    if (zipAsset) {
      zipName = zipAsset.name;
      zipUrl = zipAsset.browser_download_url;
    }
  } else {
    console.warn(`GitHub API returned HTTP ${apiResp.status}; using direct KoSIT release URL (${tag}).`);
  }

  const zipPath = path.join(TMP, zipName);
  const extractDir = path.join(TMP, "kosit");
  await downloadFile(zipUrl, zipPath);
  unzipFile(zipPath, extractDir);
  return { dir: extractDir, releaseTag: tag.replace(/^v|^release-/, "") };
}

function compileXslToSef(xslPath, sefPath) {
  console.log(`Compiling ${path.basename(xslPath)} -> ${path.basename(sefPath)}`);
  const xslt3Bin = path.join(
    ROOT,
    "node_modules",
    ".bin",
    process.platform === "win32" ? "xslt3.cmd" : "xslt3"
  );
  execFileSync(
    xslt3Bin,
    [`-xsl:${xslPath}`, `-export:${sefPath}`, "-relocate:on", "-nogo"],
    { stdio: "inherit" }
  );
  // Verify SEF JSON is valid
  JSON.parse(fs.readFileSync(sefPath, "utf-8"));
}

async function main() {
  const kositIdx = process.argv.indexOf("--kosit-dir");
  const localKositDir = kositIdx !== -1 ? process.argv[kositIdx + 1] : null;

  fs.rmSync(DIST, { recursive: true, force: true });
  ensureDir(RULES_OUT);
  ensureDir(LIB_OUT);

  // 1. Copy static app files
  for (const fn of ["index.html", "styles.css", "app.js"]) {
    fs.copyFileSync(path.join(ROOT, fn), path.join(DIST, fn));
  }

  // 2. Copy local pdfjs-dist runtime (zero CDN)
  const pdfBuild = path.join(ROOT, "node_modules", "pdfjs-dist", "build");
  for (const fn of ["pdf.min.mjs", "pdf.worker.min.mjs"]) {
    const src = path.join(pdfBuild, fn);
    if (!fs.existsSync(src)) throw new Error(`Missing ${src} — run npm install first`);
    fs.copyFileSync(src, path.join(LIB_OUT, fn));
  }

  // 3. Download official Saxonica SaxonJS 2.7 browser runtime
  const saxonZip = path.join(TMP, "SaxonJS-2.7.zip");
  const saxonDir = path.join(TMP, "saxonjs");
  await downloadFile("https://downloads.saxonica.com/SaxonJS/2/SaxonJS-2.7.zip", saxonZip);
  unzipFile(saxonZip, saxonDir);
  const saxonFiles = walkFiles(saxonDir);
  const rtFile = saxonFiles.find((f) => path.basename(f) === "SaxonJS2.rt.js");
  if (!rtFile) throw new Error("SaxonJS2.rt.js not found inside SaxonJS-2.7.zip");
  fs.copyFileSync(rtFile, path.join(LIB_OUT, "SaxonJS2.rt.js"));
  const licFile = saxonFiles.find((f) => path.basename(f).toLowerCase().includes("license"));
  if (licFile) fs.copyFileSync(licFile, path.join(LIB_OUT, "SAXONJS_LICENSE.txt"));

  // 4. Fetch & compile official KoSIT XRechnung 3.0 Schematron stylesheets
  const { dir: kositDir, releaseTag } = await fetchKositRules(localKositDir);
  const allKositFiles = walkFiles(kositDir);

  const targets = [
    { match: "EN16931-CII-validation.xsl", out: "en16931-cii.sef.json" },
    { match: "XRechnung-CII-validation.xsl", out: "xrechnung-cii.sef.json" },
    { match: "EN16931-UBL-validation.xsl", out: "en16931-ubl.sef.json" },
    { match: "XRechnung-UBL-validation.xsl", out: "xrechnung-ubl.sef.json" }
  ];

  for (const item of targets) {
    // Prefer XRechnung 3.x path if multiple versions exist in archive
    const matches = allKositFiles.filter((f) => path.basename(f) === item.match);
    if (matches.length === 0) {
      throw new Error(`Could not locate ${item.match} inside KoSIT archive`);
    }
    const chosen = matches.find((f) => f.includes("3.0")) || matches.sort().reverse()[0];
    compileXslToSef(chosen, path.join(RULES_OUT, item.out));
  }

  // 5. Emit rules/manifest.json
  const manifest = {
    product: "KlarXML Browser Validator",
    kosit_release: releaseTag,
    built_at_utc: new Date().toISOString(),
    rules: targets.map((t) => t.out)
  };
  fs.writeFileSync(path.join(RULES_OUT, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", "utf-8");

  // Required by GitHub Pages so files/folders are served cleanly without Jekyll
  fs.writeFileSync(path.join(DIST, ".nojekyll"), "", "utf-8");

  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(`\n✅ Build complete! Static site ready in ./dist (KoSIT ${releaseTag})`);
}

main().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
