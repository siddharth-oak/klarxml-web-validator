// ============================================================================
// KlarXML Configuration — Edit ctaUrl to point to your Contact / Demo page
// ============================================================================
const KLARXML_CONFIG = {
  ctaUrl: "https://klarxml.de/#kontakt", // <-- Replace with your real WordPress contact/demo URL
  defaultLang: "de",
  maxFileSizeMB: 25
};

const I18N = {
  de: {
    appTitle: "KlarXML E-Rechnungs-Prüfer",
    appSubtitle: "XRechnung (CII / UBL 2.1) & ZUGFeRD / Factur-X PDF direkt im Browser prüfen",
    privacyBadge: "🔒 100 % lokal im Browser — kein Upload",
    dropTitle: "E-Rechnung hier ablegen oder Datei auswählen",
    dropSub: "Unterstützt XRechnung (.xml in CII / UBL 2.1) sowie ZUGFeRD / Factur-X (.pdf). Ihre Datei verlässt niemals Ihr Gerät.",
    browseBtn: "Datei auswählen",
    rulesetLoading: "Regelwerk wird geladen …",
    rulesetReady: (tag) => `Offizielles KoSIT-Regelwerk bereit: XRechnung 3.0 (${tag})`,
    rulesetMissing: "Regelwerk noch nicht kompiliert (GitHub-Actions-Build ausführen)",
    noServerNote: "Offline-fähig · keine Cookies · keine Server-Speicherung",
    validatingMsg: "Prüfe Rechnung lokal gegen EN 16931 & XRechnung-Regeln …",
    extractingPdfMsg: "Extrahiere eingebettetes XML aus ZUGFeRD / Factur-X PDF …",
    kpiErrors: "Fehler",
    kpiWarnings: "Warnungen",
    kpiAttachments: "Anhänge (BG-24)",
    summaryHeading: "Rechnungsübersicht (Sichtprüfung)",
    downloadJsonBtn: "Prüfbericht (.json)",
    resetBtn: "Weitere Datei prüfen",
    findingsHeading: "Prüfergebnisse (EN 16931 & XRechnung BR-DE)",
    thSeverity: "Stufe",
    thRule: "Regel",
    thSource: "Prüfschritt",
    thMessage: "Meldung & Position",
    noFindings: "✅ Alle geprüften EN-16931- und XRechnung-Regeln wurden ohne Beanstandungen bestanden.",
    verdictPass: "✅ GÜLTIG — Rechnung besteht alle geprüften Regeln",
    verdictPassWarn: "⚠️ GÜLTIG MIT HINWEISEN — Keine Fehler, aber Warnungen vorhanden",
    verdictFail: "❌ UNGÜLTIG — Regelverstöße gefunden",
    verdictMeta: (file, fmt, ms, spec) => `Datei: ${file} · Format: ${fmt} · Dauer: ${ms} ms${spec ? " · Kennung: " + spec : ""}`,
    zugferdInfo: (attName) => `ZUGFeRD / Factur-X PDF erkannt: Eingebettetes XML „${attName}“ wurde lokal extrahiert und geprüft. Hinweis: Die PDF/A-3-Hülle selbst wird im Browser nicht geprüft.`,
    ctaTitle: "Mehr als Einzelprüfung? Automatisieren Sie Ihren kompletten E-Rechnungs-Prozess.",
    ctaBody: "KlarXML Desktop v2.0 konvertiert ERP-PDFs offline im Stapel zu XRechnung (380/381/389), liefert verbindliche KoSIT-Prüfberichte, schützt vor IBAN-Betrug & Dubletten und archiviert GoBD-konform.",
    ctaBtn: "KlarXML Live-Demo anfragen",
    disclaimer: "Hinweis: Diese kostenlose Browser-Prüfung führt die offiziellen EN-16931- und KoSIT-XRechnung-Geschäftsregeln (Schematron) lokal auf Ihrem Gerät aus (bei ZUGFeRD-PDFs wird das eingebettete XML geprüft, nicht die PDF/A-3-Hülle). Für verbindliche Java-KoSIT-Prüfberichte, Stapelverarbeitung und GoBD-Archivierung nutzen Sie KlarXML Desktop.",
    setupBanner: "⚠️ Hinweis zur Einrichtung: Die kompilierten KoSIT-Regeldateien (rules/*.sef.json) oder SaxonJS2.rt.js fehlen noch. Sobald die GitHub-Actions-Pipeline „Deploy KlarXML Web Validator“ durchgelaufen ist, sind alle Prüfregeln automatisch aktiv.",
    errFileTooBig: (mb) => `Datei ist größer als ${mb} MB.`,
    errUnsupportedExt: "Bitte wählen Sie eine .xml-Datei (XRechnung CII / UBL) oder ein ZUGFeRD / Factur-X .pdf aus.",
    errNoEmbeddedXml: "In dieser PDF-Datei wurde kein eingebettetes E-Rechnungs-XML (z. B. factur-x.xml) gefunden. Es handelt sich um ein normales PDF, nicht um eine ZUGFeRD-/Factur-X-Rechnung.",
    errMalformedXml: (msg) => `Die XML-Datei ist syntaktisch beschädigt (kein wohlgeformtes XML): ${msg}`,
    errUnknownSyntax: (root) => `Unbekanntes XML-Stammelement <${root}>. Erwartet wird UN/CEFACT CrossIndustryInvoice (CII) oder UBL 2.1 Invoice / CreditNote.`,
    errRuntimeMissing: "Das lokale Prüfmodul (SaxonJS2.rt.js oder rules/*.sef.json) ist noch nicht gebaut. Bitte führen Sie zuerst den GitHub-Pages-Build aus.",
    sevError: "FEHLER",
    sevWarning: "WARNUNG",
    sevInfo: "INFO",
    fields: {
      invoiceNo: "Rechnungsnummer (BT-1)",
      typeCode: "Dokumenttyp (BT-3)",
      issueDate: "Rechnungsdatum (BT-2)",
      dueDate: "Fälligkeitsdatum (BT-9)",
      seller: "Lieferant (BG-4)",
      sellerVat: "Lieferanten-USt-IdNr.",
      buyer: "Empfänger (BG-7)",
      buyerRef: "Leitweg-ID / Käuferref. (BT-10)",
      poRef: "Bestellnummer (BT-13)",
      netTotal: "Nettobetrag",
      taxTotal: "Umsatzsteuer",
      grossTotal: "Bruttobetrag",
      iban: "Zahlungs-IBAN (BT-84)",
      attachments: "Eingebettete Anhänge (BG-24)"
    }
  },
  en: {
    appTitle: "KlarXML E-Invoice Validator",
    appSubtitle: "Validate XRechnung (CII / UBL 2.1) & ZUGFeRD / Factur-X PDFs directly in your browser",
    privacyBadge: "🔒 100% Local in Browser — Zero Upload",
    dropTitle: "Drop an e-invoice here or choose a file",
    dropSub: "Supports XRechnung (.xml in CII / UBL 2.1) and ZUGFeRD / Factur-X (.pdf). Your file never leaves your device.",
    browseBtn: "Select File",
    rulesetLoading: "Loading official ruleset …",
    rulesetReady: (tag) => `Official KoSIT ruleset ready: XRechnung 3.0 (${tag})`,
    rulesetMissing: "Ruleset not yet compiled (run GitHub Actions build)",
    noServerNote: "Works offline · no cookies · zero server storage",
    validatingMsg: "Validating invoice locally against EN 16931 & XRechnung rules …",
    extractingPdfMsg: "Extracting embedded XML from ZUGFeRD / Factur-X PDF …",
    kpiErrors: "Errors",
    kpiWarnings: "Warnings",
    kpiAttachments: "Attachments (BG-24)",
    summaryHeading: "Invoice Summary (Visual Check)",
    downloadJsonBtn: "Report (.json)",
    resetBtn: "Check Another File",
    findingsHeading: "Validation Findings (EN 16931 & XRechnung BR-DE)",
    thSeverity: "Severity",
    thRule: "Rule",
    thSource: "Stage",
    thMessage: "Message & Location",
    noFindings: "✅ All evaluated EN 16931 and XRechnung business rules passed with zero findings.",
    verdictPass: "✅ VALID — Invoice passed all evaluated rules",
    verdictPassWarn: "⚠️ VALID WITH WARNINGS — No errors, but warnings were raised",
    verdictFail: "❌ INVALID — Rule violations detected",
    verdictMeta: (file, fmt, ms, spec) => `File: ${file} · Format: ${fmt} · Time: ${ms} ms${spec ? " · Spec ID: " + spec : ""}`,
    zugferdInfo: (attName) => `ZUGFeRD / Factur-X PDF detected: Embedded XML "${attName}" was extracted and validated locally. Note: PDF/A-3 container compliance is not checked in the browser.`,
    ctaTitle: "Need more than single-file checks? Automate your entire e-invoicing workflow.",
    ctaBody: "KlarXML Desktop v2.0 converts legacy ERP PDFs offline in batches to XRechnung (380/381/389), produces official KoSIT compliance reports, blocks IBAN fraud & duplicates, and archives for GoBD.",
    ctaBtn: "Request a KlarXML Live Demo",
    disclaimer: "Note: This free browser validator executes the official EN 16931 and KoSIT XRechnung Schematron rules locally on your device (for ZUGFeRD PDFs, the embedded XML payload is validated, not the PDF/A-3 wrapper). For official Java KoSIT reports, batch processing, and GoBD archiving, use KlarXML Desktop.",
    setupBanner: "⚠️ Setup notice: Compiled KoSIT rules (rules/*.sef.json) or SaxonJS2.rt.js are not built yet. Once the GitHub Actions workflow 'Deploy KlarXML Web Validator' finishes, all rules activate automatically.",
    errFileTooBig: (mb) => `File exceeds the ${mb} MB limit.`,
    errUnsupportedExt: "Please select an .xml file (XRechnung CII / UBL) or a ZUGFeRD / Factur-X .pdf file.",
    errNoEmbeddedXml: "No embedded e-invoice XML (e.g. factur-x.xml) was found inside this PDF. This appears to be a plain PDF, not a ZUGFeRD / Factur-X hybrid invoice.",
    errMalformedXml: (msg) => `Malformed XML — could not parse document: ${msg}`,
    errUnknownSyntax: (root) => `Unsupported XML root element <${root}>. Expected UN/CEFACT CrossIndustryInvoice (CII) or UBL 2.1 Invoice / CreditNote.`,
    errRuntimeMissing: "Local validation engine (SaxonJS2.rt.js or rules/*.sef.json) is not built yet. Run the GitHub Pages build first.",
    sevError: "ERROR",
    sevWarning: "WARNING",
    sevInfo: "INFO",
    fields: {
      invoiceNo: "Invoice Number (BT-1)",
      typeCode: "Document Type (BT-3)",
      issueDate: "Issue Date (BT-2)",
      dueDate: "Due Date (BT-9)",
      seller: "Supplier (BG-4)",
      sellerVat: "Supplier VAT ID",
      buyer: "Buyer (BG-7)",
      buyerRef: "Buyer Reference / Leitweg-ID (BT-10)",
      poRef: "Purchase Order (BT-13)",
      netTotal: "Net Total",
      taxTotal: "VAT Total",
      grossTotal: "Gross Total",
      iban: "Payment IBAN (BT-84)",
      attachments: "Embedded Attachments (BG-24)"
    }
  }
};

let currentLang = KLARXML_CONFIG.defaultLang;
let manifest = null;
let lastReport = null;
let pdfjsModulePromise = null;

// DOM refs
const $ = (id) => document.getElementById(id);
const dropzone = $("dropzone");
const fileInput = $("fileInput");
const browseBtn = $("browseBtn");
const setupNotice = $("setupNotice");
const rulesetBadge = $("rulesetBadge");
const loadingCard = $("loadingCard");
const loadingText = $("loadingText");
const resultsArea = $("resultsArea");
const verdictCard = $("verdictCard");
const verdictTitle = $("verdictTitle");
const verdictMeta = $("verdictMeta");
const zugferdHint = $("zugferdHint");
const summaryGrid = $("summaryGrid");
const noFindingsMsg = $("noFindingsMsg");
const findingsWrap = $("findingsWrap");
const findingsBody = $("findingsBody");
const ctaLink = $("ctaLink");

function t() {
  return I18N[currentLang];
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "de";
  document.documentElement.lang = currentLang;
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === currentLang);
  });
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = t()[key];
    if (typeof val === "string") el.textContent = val;
  });
  ctaLink.href = KLARXML_CONFIG.ctaUrl;
  updateRulesetStatusUI();
  if (lastReport) renderReport(lastReport);
}

function updateRulesetStatusUI() {
  const hasSaxon = typeof window.SaxonJS !== "undefined";
  if (manifest && hasSaxon) {
    rulesetBadge.textContent = t().rulesetReady(manifest.kosit_release || "2026-08-31");
    setupNotice.classList.add("hidden");
  } else {
    rulesetBadge.textContent = t().rulesetMissing;
    setupNotice.textContent = t().setupBanner;
    setupNotice.classList.remove("hidden");
  }
}

async function initManifest() {
  try {
    const resp = await fetch("./rules/manifest.json", { cache: "no-store" });
    if (resp.ok) manifest = await resp.json();
  } catch {
    manifest = null;
  }
  updateRulesetStatusUI();
}

// ---------- Namespace-agnostic XML helpers ----------
function childByLocal(node, localName) {
  if (!node) return null;
  for (let i = 0; i < node.children.length; i++) {
    if (node.children[i].localName === localName) return node.children[i];
  }
  return null;
}

function childrenByLocal(node, localName) {
  if (!node) return [];
  const res = [];
  for (let i = 0; i < node.children.length; i++) {
    if (node.children[i].localName === localName) res.push(node.children[i]);
  }
  return res;
}

function pathText(root, pathParts) {
  let cur = root;
  for (const part of pathParts) {
    cur = childByLocal(cur, part);
    if (!cur) return "";
  }
  return (cur.textContent || "").trim();
}

function formatCiiDate(raw) {
  if (!raw) return "";
  if (/^\d{8}$/.test(raw)) return `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`;
  return raw;
}

function fmtAmount(val, currency) {
  if (!val) return "—";
  const num = Number(val);
  if (Number.isNaN(num)) return `${val} ${currency || ""}`.trim();
  const formatted = num.toLocaleString(currentLang === "de" ? "de-DE" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return currency ? `${formatted} ${currency}` : formatted;
}

function extractSummary(doc, syntax) {
  const root = doc.documentElement;
  const info = {
    invoiceNo: "",
    typeCode: "",
    issueDate: "",
    dueDate: "",
    seller: "",
    sellerVat: "",
    buyer: "",
    buyerRef: "",
    poRef: "",
    currency: "",
    netTotal: "",
    taxTotal: "",
    grossTotal: "",
    iban: "",
    specId: "",
    attachments: []
  };

  if (syntax === "CII") {
    const ctx = childByLocal(root, "ExchangedDocumentContext");
    const docNode = childByLocal(root, "ExchangedDocument");
    const txn = childByLocal(root, "SupplyChainTradeTransaction");
    const agr = childByLocal(txn, "ApplicableHeaderTradeAgreement");
    const set = childByLocal(txn, "ApplicableHeaderTradeSettlement");
    const sum = childByLocal(set, "SpecifiedTradeSettlementHeaderMonetarySummation");

    info.specId = pathText(ctx, ["GuidelineSpecifiedDocumentContextParameter", "ID"]);
    info.invoiceNo = pathText(docNode, ["ID"]);
    info.typeCode = pathText(docNode, ["TypeCode"]);
    info.issueDate = formatCiiDate(pathText(docNode, ["IssueDateTime", "DateTimeString"]));

    info.buyerRef = pathText(agr, ["BuyerReference"]);
    info.poRef = pathText(agr, ["BuyerOrderReferencedDocument", "IssuerAssignedID"]);
    info.seller = pathText(agr, ["SellerTradeParty", "Name"]);
    info.buyer = pathText(agr, ["BuyerTradeParty", "Name"]);

    const sellerParty = childByLocal(agr, "SellerTradeParty");
    for (const taxReg of childrenByLocal(sellerParty, "SpecifiedTaxRegistration")) {
      const idEl = childByLocal(taxReg, "ID");
      if (idEl && idEl.textContent.trim()) {
        if ((idEl.getAttribute("schemeID") || "").toUpperCase() === "VA" || !info.sellerVat) {
          info.sellerVat = idEl.textContent.trim();
        }
      }
    }

    info.currency = pathText(set, ["InvoiceCurrencyCode"]);
    info.netTotal = pathText(sum, ["TaxBasisTotalAmount"]);
    info.taxTotal = pathText(sum, ["TaxTotalAmount"]);
    info.grossTotal = pathText(sum, ["GrandTotalAmount"]);
    info.dueDate = formatCiiDate(
      pathText(set, ["SpecifiedTradePaymentTerms", "DueDateDateTime", "DateTimeString"])
    );
    info.iban = pathText(set, ["SpecifiedTradeSettlementPaymentMeans", "PayeePartyCreditorFinancialAccount", "IBANID"]);

    for (const refDoc of childrenByLocal(agr, "AdditionalReferencedDocument")) {
      const bin = childByLocal(refDoc, "AttachmentBinaryObject");
      if (bin) {
        info.attachments.push(bin.getAttribute("filename") || pathText(refDoc, ["IssuerAssignedID"]) || "attachment");
      }
    }
  } else {
    // UBL Invoice or CreditNote
    info.specId = pathText(root, ["CustomizationID"]);
    info.invoiceNo = pathText(root, ["ID"]);
    info.typeCode = pathText(root, ["InvoiceTypeCode"]) || pathText(root, ["CreditNoteTypeCode"]);
    info.issueDate = pathText(root, ["IssueDate"]);
    info.dueDate = pathText(root, ["DueDate"]);
    info.buyerRef = pathText(root, ["BuyerReference"]);
    info.poRef = pathText(root, ["OrderReference", "ID"]);
    info.currency = pathText(root, ["DocumentCurrencyCode"]);

    const supplier = childByLocal(childByLocal(root, "AccountingSupplierParty"), "Party");
    info.seller =
      pathText(supplier, ["PartyLegalEntity", "RegistrationName"]) ||
      pathText(supplier, ["PartyName", "Name"]);
    info.sellerVat = pathText(supplier, ["PartyTaxScheme", "CompanyID"]);

    const customer = childByLocal(childByLocal(root, "AccountingCustomerParty"), "Party");
    info.buyer =
      pathText(customer, ["PartyLegalEntity", "RegistrationName"]) ||
      pathText(customer, ["PartyName", "Name"]);

    const mon = childByLocal(root, "LegalMonetaryTotal");
    info.netTotal = pathText(mon, ["TaxExclusiveAmount"]);
    info.taxTotal = pathText(root, ["TaxTotal", "TaxAmount"]);
    info.grossTotal = pathText(mon, ["TaxInclusiveAmount"]);
    info.iban = pathText(root, ["PaymentMeans", "PayeeFinancialAccount", "ID"]);

    for (const refDoc of childrenByLocal(root, "AdditionalDocumentReference")) {
      const att = childByLocal(refDoc, "Attachment");
      const bin = childByLocal(att, "EmbeddedDocumentBinaryObject");
      if (bin) {
        info.attachments.push(bin.getAttribute("filename") || pathText(refDoc, ["ID"]) || "attachment");
      }
    }
  }
  return info;
}

// ---------- ZUGFeRD / Factur-X PDF Attachment Extraction ----------
async function loadPdfJs() {
  if (!pdfjsModulePromise) {
    pdfjsModulePromise = import("./lib/pdf.min.mjs").then((mod) => {
      mod.GlobalWorkerOptions.workerSrc = "./lib/pdf.worker.min.mjs";
      return mod;
    });
  }
  return pdfjsModulePromise;
}

async function extractXmlFromZugferdPdf(arrayBuffer) {
  const pdfjs = await loadPdfJs();
  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) });
  const pdf = await loadingTask.promise;
  const attachments = await pdf.getAttachments();
  if (!attachments) return null;

  const preferred = ["factur-x.xml", "zugferd-invoice.xml", "xrechnung.xml", "order-x.xml"];
  const keys = Object.keys(attachments);
  let chosenKey = null;

  for (const pref of preferred) {
    chosenKey = keys.find((k) => k.toLowerCase() === pref || k.toLowerCase().endsWith("/" + pref));
    if (chosenKey) break;
  }
  if (!chosenKey) {
    chosenKey = keys.find((k) => k.toLowerCase().endsWith(".xml"));
  }
  if (!chosenKey) return null;

  const rawBytes = attachments[chosenKey].content;
  const xmlText = new TextDecoder("utf-8").decode(rawBytes);
  return { filename: chosenKey, xmlText };
}

// ---------- SaxonJS 2.7 Schematron Execution ----------
// ---------- Friendly Rule Translations & Clean XML Paths ----------
const BR_DE_MESSAGES = {
  "BR-DE-1": {
    en: "Missing Leitweg-ID / Buyer Reference (BT-10): German public-sector invoices require a valid buyer reference.",
    de: "Fehlende Leitweg-ID / Käuferreferenz (BT-10): Bei Rechnungen an öffentliche Auftraggeber ist eine gültige Leitweg-ID erforderlich."
  },
  "BR-DE-2": {
    en: "Missing supplier contact info (BG-6): Name, phone number, and email address are required for the seller contact.",
    de: "Fehlende Kontaktangaben des Lieferanten (BG-6): Name, Telefonnummer und E-Mail-Adresse sind Pflicht."
  },
  "BR-DE-3": {
    en: "Invalid supplier country code (BT-40): Must be a valid ISO 3166-1 alpha-2 country code (e.g. DE).",
    de: "Ungültiger Ländercode des Lieferanten (BT-40): Erforderlich ist ein gültiger ISO-Code (z. B. DE)."
  },
  "BR-DE-4": {
    en: "Invalid buyer country code (BT-55): Must be a valid ISO 3166-1 alpha-2 country code (e.g. DE).",
    de: "Ungültiger Ländercode des Empfängers (BT-55): Erforderlich ist ein gültiger ISO-Code (z. B. DE)."
  },
  "BR-DE-5": {
    en: "Missing supplier electronic address (BT-34): An EAS endpoint identifier (e.g. email or Peppol ID) is required.",
    de: "Fehlende elektronische Adresse des Lieferanten (BT-34): Eine EAS-Kennung (z. B. E-Mail oder Peppol-ID) ist erforderlich."
  },
  "BR-DE-6": {
    en: "Missing buyer electronic address (BT-49): An EAS endpoint identifier is required for the buyer.",
    de: "Fehlende elektronische Adresse des Empfängers (BT-49): Eine EAS-Kennung ist erforderlich."
  },
  "BR-DE-7": {
    en: "Missing supplier VAT ID or tax number (BT-31 / BT-32): At least one valid tax identifier is required.",
    de: "Fehlende USt-IdNr. oder Steuernummer des Lieferanten (BT-31 / BT-32)."
  },
  "BR-DE-15": {
    en: "Missing payment terms (BT-20): Human-readable payment terms or due-date text are required.",
    de: "Fehlende Zahlungsbedingungen (BT-20): Textliche Zahlungsbedingungen sind erforderlich."
  },
  "BR-DE-16": {
    en: "Missing invoice line item (BG-25): At least one invoice line is required.",
    de: "Fehlende Rechnungsposition (BG-25): Es muss mindestens eine Position vorhanden sein."
  },
  "BR-DE-17": {
    en: "Invalid invoice type code (BT-3): Must be an allowed XRechnung document type code (e.g. 380, 381, 384, 389).",
    de: "Ungültige Dokumentart (BT-3): Es wird ein zulässiger XRechnung-Code (z. B. 380, 381, 384, 389) erwartet."
  },
  "BR-DE-18": {
    en: "Missing or invalid remittance information (BT-83): Check the payment reference / Verwendungszweck.",
    de: "Fehlender oder ungültiger Verwendungszweck (BT-83)."
  },
  "BR-DE-19": {
    en: "Invalid or missing IBAN (BT-84): When SEPA credit transfer (Code 58) is used (BT-81), a valid IBAN is required.",
    de: "Ungültige oder fehlende IBAN (BT-84): Bei Zahlungsart SEPA (Code 58, BT-81) ist eine gültige IBAN erforderlich."
  },
  "BR-DE-20": {
    en: "Invalid BIC (BT-86): Check the Bank Identifier Code format.",
    de: "Ungültiger BIC (BT-86): Bitte das Format des Bank-Identifiers prüfen."
  },
  "BR-DE-21": {
    en: "Missing seller tax registration scheme (BT-31-1): Specify VA (VAT) or FC (tax number).",
    de: "Fehlendes Schema bei der Steuerregistrierung des Lieferanten (BT-31-1): VA oder FC angeben."
  },
  "BR-DE-23": {
    en: "Invalid VAT category code (BT-151): Check the tax category code on line items or VAT breakdown.",
    de: "Ungültiger Umsatzsteuer-Code (BT-151) bei Positionen oder Steueraufschlüsselung."
  },
  "BR-DE-26": {
    en: "Invalid invoice currency (BT-5): Check the currency code against XRechnung rules.",
    de: "Ungültige Rechnungswährung (BT-5): Währungscode gegen XRechnung prüfen."
  }
};

function cleanXPath(rawLoc) {
  if (!rawLoc) return "";
  const cleaned = rawLoc
    .replace(/\/?Q\{[^}]+\}/g, " → ")
    .replace(/^ → /, "")
    .replace(/\[\d+\]/g, "")
    .replace(/\/+/g, " → ");
  return cleaned.length > 140 ? "…" + cleaned.slice(-137) : cleaned;
}

function formatFindingMessage(item) {
  const ruleId = (item.id || "").toUpperCase();
  const mapped = BR_DE_MESSAGES[ruleId];
  if (mapped && mapped[currentLang]) {
    return mapped[currentLang];
  }
  const raw = (item.message || "").replace(/^\[[^\]]+\]\s*/, "").trim();
  if (currentLang === "en" && ruleId.startsWith("BR-DE-")) {
    return `German XRechnung rule ${ruleId} (official text is German-only): ${raw}`;
  }
  return raw;
}

function parseSvrl(svrlText, stageLabel) {
  const parser = new DOMParser();
  const svrlDoc = parser.parseFromString(svrlText, "application/xml");
  const findings = [];
  const asserts = svrlDoc.getElementsByTagNameNS("*", "failed-assert");
  for (let i = 0; i < asserts.length; i++) {
    const node = asserts[i];
    const flag = (node.getAttribute("flag") || "fatal").toLowerCase();
    const severity = flag === "warning" ? "warning" : flag === "information" ? "info" : "error";
    const id = node.getAttribute("id") || "RULE";
    const location = node.getAttribute("location") || "";
    const textNode = childByLocal(node, "text");
    const message = (textNode ? textNode.textContent : node.textContent || "").replace(/\s+/g, " ").trim();
    findings.push({ id, severity, stage: stageLabel, message, location });
  }
  return findings;
}

async function runSef(sefUrl, xmlString, stageLabel) {
  const result = await window.SaxonJS.transform(
    {
      stylesheetLocation: sefUrl,
      sourceText: xmlString,
      destination: "serialized"
    },
    "async"
  );
  return parseSvrl(result.principalResult || "", stageLabel);
}

// ---------- Main Validation Pipeline ----------
async function handleFile(file) {
  if (!file) return;
  if (file.size > KLARXML_CONFIG.maxFileSizeMB * 1024 * 1024) {
    alert(t().errFileTooBig(KLARXML_CONFIG.maxFileSizeMB));
    return;
  }

  const lowerName = file.name.toLowerCase();
  const isPdf = lowerName.endsWith(".pdf") || file.type === "application/pdf";
  const isXml = lowerName.endsWith(".xml") || file.type.includes("xml");
  if (!isPdf && !isXml) {
    alert(t().errUnsupportedExt);
    return;
  }

  if (!manifest || typeof window.SaxonJS === "undefined") {
    alert(t().errRuntimeMissing);
    return;
  }

  resultsArea.classList.add("hidden");
  loadingCard.classList.remove("hidden");
  loadingText.textContent = isPdf ? t().extractingPdfMsg : t().validatingMsg;

  // Yield briefly so the spinner paints smoothly before validation starts
  await new Promise((r) => setTimeout(r, 40));

  const t0 = performance.now();
  try {
    let xmlText = "";
    let zugferdAttachmentName = null;

    if (isPdf) {
      const buf = await file.arrayBuffer();
      const extracted = await extractXmlFromZugferdPdf(buf);
      if (!extracted) {
        loadingCard.classList.add("hidden");
        alert(t().errNoEmbeddedXml);
        return;
      }
      xmlText = extracted.xmlText;
      zugferdAttachmentName = extracted.filename;
      loadingText.textContent = t().validatingMsg;
      await new Promise((r) => setTimeout(r, 20));
    } else {
      xmlText = await file.text();
    }

    // Parse XML well-formedness
    const xmlDoc = new DOMParser().parseFromString(xmlText, "application/xml");
    const parseErr = xmlDoc.getElementsByTagName("parsererror")[0];
    if (parseErr) {
      loadingCard.classList.add("hidden");
      alert(t().errMalformedXml((parseErr.textContent || "").trim().slice(0, 240)));
      return;
    }

    const rootLocal = xmlDoc.documentElement ? xmlDoc.documentElement.localName : "";
    let syntax = null;
    let displayFormat = "";
    let sefSteps = [];

    if (rootLocal === "CrossIndustryInvoice") {
      syntax = "CII";
      displayFormat = zugferdAttachmentName ? "ZUGFeRD / Factur-X (CII)" : "XRechnung CII";
      sefSteps = [
        { url: "./rules/en16931-cii.sef.json", label: "EN 16931 (CII)" },
        { url: "./rules/xrechnung-cii.sef.json", label: "XRechnung 3.0 (CII)" }
      ];
    } else if (rootLocal === "Invoice" || rootLocal === "CreditNote") {
      syntax = "UBL";
      displayFormat = rootLocal === "CreditNote" ? "XRechnung UBL 2.1 (CreditNote)" : "XRechnung UBL 2.1 (Invoice)";
      sefSteps = [
        { url: "./rules/en16931-ubl.sef.json", label: "EN 16931 (UBL)" },
        { url: "./rules/xrechnung-ubl.sef.json", label: "XRechnung 3.0 (UBL)" }
      ];
    } else {
      loadingCard.classList.add("hidden");
      alert(t().errUnknownSyntax(rootLocal || "empty"));
      return;
    }

    const summary = extractSummary(xmlDoc, syntax);
    const findings = [];

    for (const step of sefSteps) {
      const stepFindings = await runSef(step.url, xmlText, step.label);
      findings.push(...stepFindings);
    }

    const elapsedMs = Math.round(performance.now() - t0);
    const errorCount = findings.filter((f) => f.severity === "error").length;
    const warningCount = findings.filter((f) => f.severity === "warning").length;

    lastReport = {
      filename: file.name,
      format: displayFormat,
      syntax,
      zugferdAttachmentName,
      ruleset: manifest.kosit_release,
      validatedAt: new Date().toISOString(),
      elapsedMs,
      valid: errorCount === 0,
      errorCount,
      warningCount,
      summary,
      findings
    };

    renderReport(lastReport);
  } catch (err) {
    console.error(err);
    alert(`Validation error: ${err && err.message ? err.message : String(err)}`);
  } finally {
    loadingCard.classList.add("hidden");
  }
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderReport(rep) {
  resultsArea.classList.remove("hidden");

  verdictCard.className = "verdict-card " + (rep.valid ? (rep.warningCount > 0 ? "warn" : "pass") : "fail");
  verdictTitle.textContent = rep.valid
    ? rep.warningCount > 0
      ? t().verdictPassWarn
      : t().verdictPass
    : t().verdictFail;
  verdictMeta.textContent = t().verdictMeta(rep.filename, rep.format, rep.elapsedMs, rep.summary.specId);

  $("kpiErrors").textContent = String(rep.errorCount);
  $("kpiWarnings").textContent = String(rep.warningCount);
  $("kpiAttachments").textContent = String(rep.summary.attachments.length);

  if (rep.zugferdAttachmentName) {
    zugferdHint.textContent = t().zugferdInfo(rep.zugferdAttachmentName);
    zugferdHint.classList.remove("hidden");
  } else {
    zugferdHint.classList.add("hidden");
  }

  const f = t().fields;
  const s = rep.summary;
  const cells = [
    [f.invoiceNo, s.invoiceNo || "—"],
    [f.typeCode, s.typeCode || "—"],
    [f.issueDate, s.issueDate || "—"],
    [f.dueDate, s.dueDate || "—"],
    [f.seller, s.seller || "—"],
    [f.sellerVat, s.sellerVat || "—"],
    [f.buyer, s.buyer || "—"],
    [f.buyerRef, s.buyerRef || "—"],
    [f.poRef, s.poRef || "—"],
    [f.netTotal, fmtAmount(s.netTotal, s.currency)],
    [f.taxTotal, fmtAmount(s.taxTotal, s.currency)],
    [f.grossTotal, fmtAmount(s.grossTotal, s.currency)],
    [f.iban, s.iban || "—"],
    [f.attachments, s.attachments.length ? s.attachments.join(", ") : "0"]
  ];

  summaryGrid.innerHTML = cells
    .map(
      ([lbl, val]) =>
        `<div class="field"><div class="field-label">${escapeHtml(lbl)}</div><div class="field-value">${escapeHtml(val)}</div></div>`
    )
    .join("");

  if (rep.findings.length === 0) {
    noFindingsMsg.textContent = t().noFindings;
    noFindingsMsg.classList.remove("hidden");
    findingsWrap.classList.add("hidden");
  } else {
    noFindingsMsg.classList.add("hidden");
    findingsWrap.classList.remove("hidden");
    findingsBody.innerHTML = rep.findings
      .map((item) => {
        const cls =
          item.severity === "error"
            ? "badge-error"
            : item.severity === "warning"
            ? "badge-warning"
            : "badge-info";
        const sevLabel =
          item.severity === "error"
            ? t().sevError
            : item.severity === "warning"
            ? t().sevWarning
            : t().sevInfo;
        const friendlyMsg = formatFindingMessage(item);
        const cleanLoc = cleanXPath(item.location);
        return `<tr>
          <td><span class="badge ${cls}">${escapeHtml(sevLabel)}</span></td>
          <td><strong>${escapeHtml(item.id)}</strong></td>
          <td>${escapeHtml(item.stage)}</td>
          <td>${escapeHtml(friendlyMsg)}${
          cleanLoc ? `<code class="loc-code" title="${escapeHtml(item.location)}">${escapeHtml(cleanLoc)}</code>` : ""
        }</td>
        </tr>`;
      })
      .join("");
  }
}

// ---------- Wire UI events ----------
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

browseBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  fileInput.click();
});

dropzone.addEventListener("click", () => fileInput.click());
dropzone.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fileInput.click();
  }
});

dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropzone.classList.add("dragover");
});

dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));

dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropzone.classList.remove("dragover");
  if (e.dataTransfer.files && e.dataTransfer.files[0]) {
    handleFile(e.dataTransfer.files[0]);
  }
});

fileInput.addEventListener("change", () => {
  if (fileInput.files && fileInput.files[0]) {
    handleFile(fileInput.files[0]);
    fileInput.value = "";
  }
});

$("resetBtn").addEventListener("click", () => {
  lastReport = null;
  resultsArea.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

$("downloadJsonBtn").addEventListener("click", () => {
  if (!lastReport) return;
  const blob = new Blob([JSON.stringify(lastReport, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${lastReport.filename.replace(/\.[^.]+$/, "")}_klarxml_report.json`;
  a.click();
  URL.revokeObjectURL(a.href);
});

applyLanguage(KLARXML_CONFIG.defaultLang);
initManifest();
