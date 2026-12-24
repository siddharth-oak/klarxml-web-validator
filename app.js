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
    revalidatingMsg: "Repariere XML lokal & prüfe erneut …",
    extractingPdfMsg: "Extrahiere eingebettetes XML aus ZUGFeRD / Factur-X PDF …",
    kpiErrors: "Fehler",
    kpiWarnings: "Warnungen",
    kpiAttachments: "Anhänge (BG-24)",
    summaryHeading: "Rechnungsübersicht (Sichtprüfung)",
    downloadJsonBtn: "Prüfbericht (.json)",
    downloadRepairedBtn: "Repariertes XML herunterladen",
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
    qfHeading: "🛠️ Schnellkorrektur — Fehlende Felder direkt ergänzen",
    gobdNotice: "⚠️ Nur für eigene Rechnungsentwürfe vor dem Versand: Empfangene E-Rechnungen dürfen nach GoBD nicht verändert werden — fordern Sie bei Fehlern bitte eine korrigierte E-Rechnung beim Lieferanten an.",
    qfZugferdNote: "Hinweis zu ZUGFeRD-PDFs: Die Schnellkorrektur erzeugt eine reparierte XRechnung (.xml). Das ursprüngliche PDF wird aus PDF/A-3-Gründen nicht verändert.",
    qfApplyBtn: "XML reparieren & erneut prüfen",
    qfStripEmptyLabel: "Leere XML-Elemente automatisch entfernen (behebt PEPPOL-EN16931-R008)",
    qfNoInputMsg: "Bitte mindestens einen Wert eintragen oder eine Option auswählen.",
    qfIbanInvalid: "Hinweis: IBAN-Prüfziffer scheint ungültig (bitte Schreibweise prüfen).",
    repairedOkTitle: "✅ Repariertes XML erstellt & erfolgreich geprüft!",
    repairedOkSub: (name) => `Die korrigierte Datei „${name}“ hat alle geprüften Regeln bestanden und ist bereit zum Download.`,
    repairedPartialTitle: "🛠️ XML aktualisiert — weitere Hinweise verbleiben",
    repairedPartialSub: (name, errs) => `Ihre Änderungen wurden in „${name}“ übernommen (${errs} Fehler verbleibend). Sie können weiter korrigieren oder den aktuellen Stand herunterladen.`,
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
    },
    qfLabels: {
      buyerRef: "Käuferreferenz / Leitweg-ID (BT-10)",
      buyerRefHint: "Bei Behörden die Leitweg-ID (z. B. 04011000-12345-03), im B2B z. B. Bestell- oder Kundennummer.",
      sellerContactName: "Ansprechpartner Lieferant — Name (BT-41)",
      sellerContactPhone: "Ansprechpartner Lieferant — Telefon (BT-42)",
      sellerContactEmail: "Ansprechpartner Lieferant — E-Mail (BT-43)",
      sellerCity: "Ort des Lieferanten (BT-37)",
      sellerPostcode: "PLZ des Lieferanten (BT-38)",
      buyerCity: "Ort des Empfängers (BT-52)",
      buyerPostcode: "PLZ des Empfängers (BT-53)",
      sellerEndpoint: "Elektronische Adresse Lieferant (BT-34)",
      sellerEndpointHint: "Meist E-Mail-Adresse (Schema EM) oder Peppol-ID.",
      buyerEndpoint: "Elektronische Adresse Empfänger (BT-49)",
      buyerEndpointHint: "Meist Rechnungs-E-Mail (Schema EM) oder Leitweg-ID (Schema 0204).",
      iban: "Zahlungs-IBAN für SEPA-Überweisung (BT-84)",
      ibanHint: "Setzt bei Bedarf Zahlungsart 58 (SEPA-Überweisung) und prüft die IBAN-Prüfziffer.",
      sellerVat: "USt-IdNr. des Lieferanten (BT-31)",
      sellerVatHint: "Mit Länderkürzel, z. B. DE123456789.",
      businessProcess: "Geschäftsprozess-Kennung (BT-23)",
      businessProcessHint: "Standard für XRechnung 3.0 / Peppol.",
      specId: "XRechnung Spezifikationskennung (BT-24)",
      specIdHint: "Offizielle XRechnung-3.0-Kennung."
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
    revalidatingMsg: "Repairing XML locally & re-validating …",
    extractingPdfMsg: "Extracting embedded XML from ZUGFeRD / Factur-X PDF …",
    kpiErrors: "Errors",
    kpiWarnings: "Warnings",
    kpiAttachments: "Attachments (BG-24)",
    summaryHeading: "Invoice Summary (Visual Check)",
    downloadJsonBtn: "Report (.json)",
    downloadRepairedBtn: "Download Repaired XML",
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
    qfHeading: "🛠️ Quick Fix — Fill Missing Fields & Repair XML",
    gobdNotice: "⚠️ For your own invoice drafts before sending only: Under German GoBD rules, received e-invoices must be archived unchanged — please request a corrected e-invoice from the supplier.",
    qfZugferdNote: "Note on ZUGFeRD PDFs: Quick Fix generates a repaired standalone XRechnung (.xml). The original PDF/A-3 wrapper is not modified.",
    qfApplyBtn: "Repair XML & Re-Validate",
    qfStripEmptyLabel: "Automatically remove empty XML tags (fixes PEPPOL-EN16931-R008)",
    qfNoInputMsg: "Please enter at least one value or select an option to repair.",
    qfIbanInvalid: "Warning: IBAN check digits look invalid (please verify the number).",
    repairedOkTitle: "✅ Repaired XML created & passed validation!",
    repairedOkSub: (name) => `The repaired file "${name}" passed all evaluated rules and is ready to download.`,
    repairedPartialTitle: "🛠️ XML updated — additional findings remain",
    repairedPartialSub: (name, errs) => `Your edits were applied to "${name}" (${errs} error(s) remaining). You can keep fixing or download the current XML.`,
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
    },
    qfLabels: {
      buyerRef: "Buyer Reference / Leitweg-ID (BT-10)",
      buyerRefHint: "For German public sector use Leitweg-ID (e.g. 04011000-12345-03); for B2B use PO or customer ref.",
      sellerContactName: "Seller Contact — Name (BT-41)",
      sellerContactPhone: "Seller Contact — Phone (BT-42)",
      sellerContactEmail: "Seller Contact — Email (BT-43)",
      sellerCity: "Seller City (BT-37)",
      sellerPostcode: "Seller Postal Code (BT-38)",
      buyerCity: "Buyer City (BT-52)",
      buyerPostcode: "Buyer Postal Code (BT-53)",
      sellerEndpoint: "Seller Electronic Address (BT-34)",
      sellerEndpointHint: "Usually billing email (scheme EM) or Peppol ID.",
      buyerEndpoint: "Buyer Electronic Address (BT-49)",
      buyerEndpointHint: "Usually buyer AP email (scheme EM) or Leitweg-ID (scheme 0204).",
      iban: "Payment IBAN for SEPA Credit Transfer (BT-84)",
      ibanHint: "Adds payment means code 58 (SEPA) if missing and checks IBAN digits.",
      sellerVat: "Seller VAT ID (BT-31)",
      sellerVatHint: "Include country prefix, e.g. DE123456789.",
      businessProcess: "Business Process Identifier (BT-23)",
      businessProcessHint: "Standard XRechnung 3.0 / Peppol value.",
      specId: "XRechnung Specification Identifier (BT-24)",
      specIdHint: "Official XRechnung 3.0 specification URI."
    }
  }
};

// Official XRechnung 3.0.2 BR-DE & PEPPOL rule translations (verified against KoSIT spec)
const RULE_MESSAGES = {
  "BR-DE-1": {
    en: "Missing payment instructions (BG-16): At least a payment means type code (e.g. 58 for SEPA credit transfer) is required.",
    de: "Fehlende Zahlungsanweisungen (BG-16): Mindestens eine Zahlungsart (z. B. Code 58 für SEPA-Überweisung) ist Pflicht."
  },
  "BR-DE-2": {
    en: "Missing Seller Contact group (BG-6): Contact name (BT-41), phone number (BT-42), and email (BT-43) are required.",
    de: "Fehlender Verkäuferkontakt (BG-6): Name (BT-41), Telefonnummer (BT-42) und E-Mail-Adresse (BT-43) sind erforderlich."
  },
  "BR-DE-3": {
    en: "Missing seller city (BT-37): The seller's postal address must include a city.",
    de: "Fehlender Ort des Lieferanten (BT-37): Die Anschrift des Verkäufers muss einen Ort enthalten."
  },
  "BR-DE-4": {
    en: "Missing seller postal code (BT-38): The seller's postal address must include a postcode.",
    de: "Fehlende Postleitzahl des Lieferanten (BT-38): Die Anschrift des Verkäufers muss eine PLZ enthalten."
  },
  "BR-DE-5": {
    en: "Missing seller contact name (BT-41): Specify a contact person or department for the seller.",
    de: "Fehlender Name des Verkäuferkontakts (BT-41): Ansprechpartner oder Abteilung angeben."
  },
  "BR-DE-6": {
    en: "Missing seller contact telephone number (BT-42): Specify a phone number for the seller contact.",
    de: "Fehlende Telefonnummer des Verkäuferkontakts (BT-42)."
  },
  "BR-DE-7": {
    en: "Missing seller contact email address (BT-43): Specify an email address for the seller contact.",
    de: "Fehlende E-Mail-Adresse des Verkäuferkontakts (BT-43)."
  },
  "BR-DE-8": {
    en: "Missing buyer city (BT-52): The buyer's postal address must include a city.",
    de: "Fehlender Ort des Empfängers (BT-52)."
  },
  "BR-DE-9": {
    en: "Missing buyer postal code (BT-53): The buyer's postal address must include a postcode.",
    de: "Fehlende Postleitzahl des Empfängers (BT-53)."
  },
  "BR-DE-10": {
    en: "Missing deliver-to city (BT-77): Required when a separate delivery address (BG-15) is provided.",
    de: "Fehlender Ort der Lieferanschrift (BT-77), da eine Lieferadresse (BG-15) angegeben ist."
  },
  "BR-DE-11": {
    en: "Missing deliver-to postal code (BT-78): Required when a separate delivery address (BG-15) is provided.",
    de: "Fehlende PLZ der Lieferanschrift (BT-78), da eine Lieferadresse (BG-15) angegeben ist."
  },
  "BR-DE-14": {
    en: "Missing VAT category rate (BT-119) in VAT breakdown (BG-23).",
    de: "Fehlender Umsatzsteuersatz (BT-119) in der Steueraufschlüsselung (BG-23)."
  },
  "BR-DE-15": {
    en: "Missing Buyer Reference / Leitweg-ID (BT-10): Required for all XRechnung invoices.",
    de: "Fehlende Käuferreferenz / Leitweg-ID (BT-10): Pflichtfeld in jeder XRechnung."
  },
  "BR-DE-16": {
    en: "Missing seller VAT ID (BT-31) or tax number (BT-32): Required for VAT categories S, Z, E, AE, K, G, L, or M.",
    de: "Fehlende USt-IdNr. (BT-31) oder Steuernummer (BT-32) des Lieferanten."
  },
  "BR-DE-17": {
    en: "Unusual invoice type code (BT-3): XRechnung recommends standard codes such as 380 (Invoice), 381 (Credit Note), 384 (Corrected), or 389 (Self-billed).",
    de: "Unübliche Dokumentart (BT-3): XRechnung empfiehlt Codes wie 380, 381, 384 oder 389."
  },
  "BR-DE-18": {
    en: "Invalid Skonto (early payment discount) syntax in Payment Terms (BT-20): Must follow #SKONTO#TAGE=...#PROZENT=...# format.",
    de: "Ungültiges Skonto-Format in den Zahlungsbedingungen (BT-20): Erwartet wird #SKONTO#TAGE=...#PROZENT=...#."
  },
  "BR-DE-19": {
    en: "Invalid or missing IBAN (BT-84): When SEPA credit transfer (Code 58) is selected (BT-81), a valid IBAN is required.",
    de: "Ungültige oder fehlende IBAN (BT-84): Bei SEPA-Überweisung (Code 58, BT-81) ist eine gültige IBAN erforderlich."
  },
  "BR-DE-20": {
    en: "Invalid debited IBAN (BT-91): When SEPA direct debit (Code 59) is selected (BT-81), a valid IBAN is required.",
    de: "Ungültige Lastschrift-IBAN (BT-91) bei Zahlungsart SEPA-Lastschrift (Code 59)."
  },
  "BR-DE-21": {
    en: "Specification identifier (BT-24) should match the official XRechnung 3.0 identifier.",
    de: "Spezifikationskennung (BT-24) entspricht nicht der offiziellen XRechnung-3.0-Kennung."
  },
  "BR-DE-22": {
    en: "Duplicate attachment filename (BG-24): Embedded attachments must have unique filenames.",
    de: "Doppelter Dateiname bei eingebetteten Anhängen (BG-24)."
  },
  "BR-DE-23-a": {
    en: "Credit transfer selected (Code 30/58) without bank account details (BG-17 / IBAN BT-84).",
    de: "Überweisung (Code 30/58) gewählt, aber Bankverbindung (BG-17 / IBAN BT-84) fehlt."
  },
  "BR-DE-23-b": {
    en: "Credit transfer (Code 30/58) must not be combined with payment card or direct debit details.",
    de: "Bei Überweisung (Code 30/58) dürfen keine Karten- oder Lastschriftdaten angegeben werden."
  },
  "BR-DE-26": {
    en: "Correction invoice / credit note should reference the preceding invoice (BG-3).",
    de: "Korrekturrechnung / Gutschrift sollte auf die ursprüngliche Rechnung verweisen (BG-3)."
  },
  "BR-DE-27": {
    en: "Seller contact phone number (BT-42) should contain at least 3 digits.",
    de: "Telefonnummer des Verkäuferkontakts (BT-42) sollte mindestens 3 Ziffern enthalten."
  },
  "BR-DE-28": {
    en: "Seller contact email address (BT-43) should contain one '@' with at least 2 characters on each side.",
    de: "E-Mail-Adresse des Verkäuferkontakts (BT-43) sollte gültig sein (ein '@' mit je mind. 2 Zeichen links und rechts)."
  },
  "PEPPOL-EN16931-R001": {
    en: "Missing Business Process Type (BT-23): Required since XRechnung 3.0 (standard: urn:fdc:peppol.eu:2017:poacc:billing:01:1.0).",
    de: "Fehlende Geschäftsprozess-Kennung (BT-23): Seit XRechnung 3.0 Pflicht (Standard: urn:fdc:peppol.eu:2017:poacc:billing:01:1.0)."
  },
  "PEPPOL-EN16931-R008": {
    en: "Document contains empty XML elements: Remove empty tags with no text value.",
    de: "Das Dokument enthält leere XML-Elemente ohne Inhalt — diese sind seit XRechnung 3.0 unzulässig."
  },
  "PEPPOL-EN16931-R010": {
    en: "Missing Buyer Electronic Address (BT-49): Provide buyer email (scheme EM) or Leitweg-ID / Peppol ID.",
    de: "Fehlende elektronische Adresse des Empfängers (BT-49): Z. B. E-Mail (Schema EM) oder Leitweg-ID (Schema 0204)."
  },
  "PEPPOL-EN16931-R020": {
    en: "Missing Seller Electronic Address (BT-34): Provide seller email (scheme EM) or Peppol ID.",
    de: "Fehlende elektronische Adresse des Lieferanten (BT-34): Z. B. E-Mail (Schema EM) oder Peppol-ID."
  }
};

let currentLang = KLARXML_CONFIG.defaultLang;
let manifest = null;
let lastReport = null;
let currentXmlText = "";
let currentFileMeta = null; // { filename, zugferdAttachmentName, isRepaired }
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
const repairedBanner = $("repairedBanner");
const repairedBannerTitle = $("repairedBannerTitle");
const repairedBannerSub = $("repairedBannerSub");
const downloadRepairedBtn = $("downloadRepairedBtn");
const zugferdHint = $("zugferdHint");
const quickFixCard = $("quickFixCard");
const qfZugferdNote = $("qfZugferdNote");
const quickFixForm = $("quickFixForm");
const qfFieldsGrid = $("qfFieldsGrid");
const qfEmptyTagsRow = $("qfEmptyTagsRow");
const qfStripEmpty = $("qfStripEmpty");
const qfStatusMsg = $("qfStatusMsg");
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

// Standard ISO 13616 Mod-97 IBAN validation
function isValidIban(raw) {
  const cleaned = String(raw || "").replace(/\s+/g, "").toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(cleaned)) return false;
  const rearranged = cleaned.slice(4) + cleaned.slice(0, 4);
  let remainder = 0;
  for (let i = 0; i < rearranged.length; i++) {
    const ch = rearranged.charCodeAt(i);
    const digits = ch >= 65 && ch <= 90 ? String(ch - 55) : rearranged[i];
    for (let j = 0; j < digits.length; j++) {
      remainder = (remainder * 10 + Number(digits[j])) % 97;
    }
  }
  return remainder === 1;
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
    sellerCity: "",
    sellerPostcode: "",
    sellerContactName: "",
    sellerContactPhone: "",
    sellerContactEmail: "",
    sellerEndpoint: "",
    sellerEndpointScheme: "EM",
    buyer: "",
    buyerCity: "",
    buyerPostcode: "",
    buyerRef: "",
    buyerEndpoint: "",
    buyerEndpointScheme: "EM",
    poRef: "",
    currency: "",
    netTotal: "",
    taxTotal: "",
    grossTotal: "",
    iban: "",
    specId: "",
    businessProcess: "",
    attachments: []
  };

  if (syntax === "CII") {
    const ctx = childByLocal(root, "ExchangedDocumentContext");
    const docNode = childByLocal(root, "ExchangedDocument");
    const txn = childByLocal(root, "SupplyChainTradeTransaction");
    const agr = childByLocal(txn, "ApplicableHeaderTradeAgreement");
    const set = childByLocal(txn, "ApplicableHeaderTradeSettlement");
    const sum = childByLocal(set, "SpecifiedTradeSettlementHeaderMonetarySummation");

    info.businessProcess = pathText(ctx, ["BusinessProcessSpecifiedDocumentContextParameter", "ID"]);
    info.specId = pathText(ctx, ["GuidelineSpecifiedDocumentContextParameter", "ID"]);
    info.invoiceNo = pathText(docNode, ["ID"]);
    info.typeCode = pathText(docNode, ["TypeCode"]);
    info.issueDate = formatCiiDate(pathText(docNode, ["IssueDateTime", "DateTimeString"]));

    info.buyerRef = pathText(agr, ["BuyerReference"]);
    info.poRef = pathText(agr, ["BuyerOrderReferencedDocument", "IssuerAssignedID"]);

    const sellerParty = childByLocal(agr, "SellerTradeParty");
    info.seller = pathText(sellerParty, ["Name"]);
    info.sellerCity = pathText(sellerParty, ["PostalTradeAddress", "CityName"]);
    info.sellerPostcode = pathText(sellerParty, ["PostalTradeAddress", "PostcodeCode"]);
    info.sellerContactName =
      pathText(sellerParty, ["DefinedTradeContact", "PersonName"]) ||
      pathText(sellerParty, ["DefinedTradeContact", "DepartmentName"]);
    info.sellerContactPhone = pathText(sellerParty, ["DefinedTradeContact", "TelephoneUniversalCommunication", "CompleteNumber"]);
    info.sellerContactEmail = pathText(sellerParty, ["DefinedTradeContact", "EmailURIUniversalCommunication", "URIID"]);
    const sellerUriEl = childByLocal(childByLocal(sellerParty, "URIUniversalCommunication"), "URIID");
    if (sellerUriEl) {
      info.sellerEndpoint = (sellerUriEl.textContent || "").trim();
      info.sellerEndpointScheme = sellerUriEl.getAttribute("schemeID") || "EM";
    }

    for (const taxReg of childrenByLocal(sellerParty, "SpecifiedTaxRegistration")) {
      const idEl = childByLocal(taxReg, "ID");
      if (idEl && idEl.textContent.trim()) {
        if ((idEl.getAttribute("schemeID") || "").toUpperCase() === "VA" || !info.sellerVat) {
          info.sellerVat = idEl.textContent.trim();
        }
      }
    }

    const buyerParty = childByLocal(agr, "BuyerTradeParty");
    info.buyer = pathText(buyerParty, ["Name"]);
    info.buyerCity = pathText(buyerParty, ["PostalTradeAddress", "CityName"]);
    info.buyerPostcode = pathText(buyerParty, ["PostalTradeAddress", "PostcodeCode"]);
    const buyerUriEl = childByLocal(childByLocal(buyerParty, "URIUniversalCommunication"), "URIID");
    if (buyerUriEl) {
      info.buyerEndpoint = (buyerUriEl.textContent || "").trim();
      info.buyerEndpointScheme = buyerUriEl.getAttribute("schemeID") || "EM";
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
    info.businessProcess = pathText(root, ["ProfileID"]);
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
    info.sellerCity = pathText(supplier, ["PostalAddress", "CityName"]);
    info.sellerPostcode = pathText(supplier, ["PostalAddress", "PostalZone"]);
    info.sellerContactName = pathText(supplier, ["Contact", "Name"]);
    info.sellerContactPhone = pathText(supplier, ["Contact", "Telephone"]);
    info.sellerContactEmail = pathText(supplier, ["Contact", "ElectronicMail"]);
    const supEp = childByLocal(supplier, "EndpointID");
    if (supEp) {
      info.sellerEndpoint = (supEp.textContent || "").trim();
      info.sellerEndpointScheme = supEp.getAttribute("schemeID") || "EM";
    }

    const customer = childByLocal(childByLocal(root, "AccountingCustomerParty"), "Party");
    info.buyer =
      pathText(customer, ["PartyLegalEntity", "RegistrationName"]) ||
      pathText(customer, ["PartyName", "Name"]);
    info.buyerCity = pathText(customer, ["PostalAddress", "CityName"]);
    info.buyerPostcode = pathText(customer, ["PostalAddress", "PostalZone"]);
    const cusEp = childByLocal(customer, "EndpointID");
    if (cusEp) {
      info.buyerEndpoint = (cusEp.textContent || "").trim();
      info.buyerEndpointScheme = cusEp.getAttribute("schemeID") || "EM";
    }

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

// ---------- Friendly Rule Translations & Clean XML Paths ----------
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
  const mapped = RULE_MESSAGES[ruleId];
  if (mapped && mapped[currentLang]) {
    return mapped[currentLang];
  }
  const raw = (item.message || "").replace(/^\[[^\]]+\]\s*/, "").trim();
  if (currentLang === "en" && ruleId.startsWith("BR-DE-")) {
    return `German XRechnung rule ${ruleId} (official text is German-only): ${raw}`;
  }
  return raw;
}

// ---------- SaxonJS 2.7 Schematron Execution ----------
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

// ---------- XSD-Order-Compliant XML Repair Engine (CII D16B & UBL 2.1) ----------
const NS_CII_RAM = "urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100";
const NS_UBL_CBC = "urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2";
const NS_UBL_CAC = "urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2";

function detectNsPrefix(root, targetUri, fallbackPrefix) {
  for (let i = 0; i < root.attributes.length; i++) {
    const attr = root.attributes[i];
    if (attr.value === targetUri) {
      if (attr.name === "xmlns") return "";
      if (attr.name.startsWith("xmlns:")) return attr.name.slice(6);
    }
  }
  // Also scan first few descendants for any element using targetUri
  const els = root.getElementsByTagNameNS(targetUri, "*");
  if (els.length > 0 && els[0].prefix) return els[0].prefix;
  return fallbackPrefix;
}

function makeEl(doc, nsUri, prefix, localName, textValue) {
  const qName = prefix ? `${prefix}:${localName}` : localName;
  const el = doc.createElementNS(nsUri, qName);
  if (textValue !== undefined && textValue !== null) {
    el.textContent = textValue;
  }
  return el;
}

// Insert child in strict XSD sequence before the first existing sibling listed in `beforeLocals`
function insertOrdered(parent, newEl, beforeLocals) {
  for (let i = 0; i < parent.children.length; i++) {
    const ch = parent.children[i];
    if (beforeLocals.includes(ch.localName)) {
      parent.insertBefore(newEl, ch);
      return newEl;
    }
  }
  parent.appendChild(newEl);
  return newEl;
}

function getOrCreateOrdered(doc, parent, nsUri, prefix, localName, beforeLocals) {
  const existing = childByLocal(parent, localName);
  if (existing) return existing;
  return insertOrdered(parent, makeEl(doc, nsUri, prefix, localName), beforeLocals);
}

function setTextOrdered(doc, parent, nsUri, prefix, localName, value, beforeLocals) {
  const el = getOrCreateOrdered(doc, parent, nsUri, prefix, localName, beforeLocals);
  el.textContent = value;
  return el;
}

function stripEmptyElements(node) {
  let removed = 0;
  for (let i = node.children.length - 1; i >= 0; i--) {
    const child = node.children[i];
    removed += stripEmptyElements(child);
    if (
      child.children.length === 0 &&
      child.attributes.length === 0 &&
      !(child.textContent || "").trim()
    ) {
      node.removeChild(child);
      removed++;
    }
  }
  return removed;
}

function applyRepairsToXml(xmlString, syntax, patch) {
  const doc = new DOMParser().parseFromString(xmlString, "application/xml");
  const parseErr = doc.getElementsByTagName("parsererror")[0];
  if (parseErr) throw new Error("Cannot parse XML for repair.");

  const root = doc.documentElement;

  if (syntax === "CII") {
    const ram = detectNsPrefix(root, NS_CII_RAM, "ram");
    const ctx = childByLocal(root, "ExchangedDocumentContext");
    const txn = childByLocal(root, "SupplyChainTradeTransaction");
    const agr = childByLocal(txn, "ApplicableHeaderTradeAgreement");
    const set = childByLocal(txn, "ApplicableHeaderTradeSettlement");
    const seller = childByLocal(agr, "SellerTradeParty");
    const buyer = childByLocal(agr, "BuyerTradeParty");

    // BT-23 Business Process (PEPPOL-EN16931-R001)
    if (patch.businessProcess && ctx) {
      const bp = getOrCreateOrdered(doc, ctx, NS_CII_RAM, ram, "BusinessProcessSpecifiedDocumentContextParameter", [
        "GuidelineSpecifiedDocumentContextParameter"
      ]);
      setTextOrdered(doc, bp, NS_CII_RAM, ram, "ID", patch.businessProcess, []);
    }

    // BT-24 Specification Identifier (BR-DE-21)
    if (patch.specId && ctx) {
      const gl = getOrCreateOrdered(doc, ctx, NS_CII_RAM, ram, "GuidelineSpecifiedDocumentContextParameter", []);
      setTextOrdered(doc, gl, NS_CII_RAM, ram, "ID", patch.specId, []);
    }

    // BT-10 Buyer Reference / Leitweg-ID (BR-DE-15) — FIRST child of ApplicableHeaderTradeAgreement
    if (patch.buyerRef && agr) {
      setTextOrdered(doc, agr, NS_CII_RAM, ram, "BuyerReference", patch.buyerRef, [
        "SellerTradeParty",
        "BuyerTradeParty",
        "SellerTaxRepresentativeTradeParty",
        "SellerOrderReferencedDocument",
        "BuyerOrderReferencedDocument",
        "ContractReferencedDocument",
        "AdditionalReferencedDocument",
        "BuyerAgentTradeParty",
        "SpecifiedProcuringProject"
      ]);
    }

    // BG-6 Seller Contact (BR-DE-2 / 5 / 6 / 7 / 27 / 28)
    if ((patch.sellerContactName || patch.sellerContactPhone || patch.sellerContactEmail) && seller) {
      const contact = getOrCreateOrdered(doc, seller, NS_CII_RAM, ram, "DefinedTradeContact", [
        "PostalTradeAddress",
        "URIUniversalCommunication",
        "SpecifiedTaxRegistration"
      ]);
      if (patch.sellerContactName) {
        setTextOrdered(doc, contact, NS_CII_RAM, ram, "PersonName", patch.sellerContactName, [
          "DepartmentName",
          "TelephoneUniversalCommunication",
          "EmailURIUniversalCommunication"
        ]);
      }
      if (patch.sellerContactPhone) {
        const tel = getOrCreateOrdered(doc, contact, NS_CII_RAM, ram, "TelephoneUniversalCommunication", [
          "EmailURIUniversalCommunication"
        ]);
        setTextOrdered(doc, tel, NS_CII_RAM, ram, "CompleteNumber", patch.sellerContactPhone, []);
      }
      if (patch.sellerContactEmail) {
        const em = getOrCreateOrdered(doc, contact, NS_CII_RAM, ram, "EmailURIUniversalCommunication", []);
        setTextOrdered(doc, em, NS_CII_RAM, ram, "URIID", patch.sellerContactEmail, []);
      }
    }

    // Seller Address City / Postcode (BR-DE-3 / 4)
    if ((patch.sellerCity || patch.sellerPostcode) && seller) {
      const addr = getOrCreateOrdered(doc, seller, NS_CII_RAM, ram, "PostalTradeAddress", [
        "URIUniversalCommunication",
        "SpecifiedTaxRegistration"
      ]);
      if (patch.sellerPostcode) {
        setTextOrdered(doc, addr, NS_CII_RAM, ram, "PostcodeCode", patch.sellerPostcode, [
          "LineOne",
          "LineTwo",
          "LineThree",
          "CityName",
          "CountryID",
          "CountrySubDivisionName"
        ]);
      }
      if (patch.sellerCity) {
        setTextOrdered(doc, addr, NS_CII_RAM, ram, "CityName", patch.sellerCity, [
          "CountryID",
          "CountrySubDivisionName"
        ]);
      }
    }

    // Buyer Address City / Postcode (BR-DE-8 / 9)
    if ((patch.buyerCity || patch.buyerPostcode) && buyer) {
      const addr = getOrCreateOrdered(doc, buyer, NS_CII_RAM, ram, "PostalTradeAddress", [
        "URIUniversalCommunication",
        "SpecifiedTaxRegistration"
      ]);
      if (patch.buyerPostcode) {
        setTextOrdered(doc, addr, NS_CII_RAM, ram, "PostcodeCode", patch.buyerPostcode, [
          "LineOne",
          "LineTwo",
          "LineThree",
          "CityName",
          "CountryID",
          "CountrySubDivisionName"
        ]);
      }
      if (patch.buyerCity) {
        setTextOrdered(doc, addr, NS_CII_RAM, ram, "CityName", patch.buyerCity, [
          "CountryID",
          "CountrySubDivisionName"
        ]);
      }
    }

    // Seller Electronic Address BT-34 (PEPPOL-EN16931-R020)
    if (patch.sellerEndpoint && seller) {
      const uriWrap = getOrCreateOrdered(doc, seller, NS_CII_RAM, ram, "URIUniversalCommunication", [
        "SpecifiedTaxRegistration"
      ]);
      const uriId = setTextOrdered(doc, uriWrap, NS_CII_RAM, ram, "URIID", patch.sellerEndpoint, []);
      uriId.setAttribute("schemeID", patch.sellerEndpointScheme || "EM");
    }

    // Buyer Electronic Address BT-49 (PEPPOL-EN16931-R010)
    if (patch.buyerEndpoint && buyer) {
      const uriWrap = getOrCreateOrdered(doc, buyer, NS_CII_RAM, ram, "URIUniversalCommunication", [
        "SpecifiedTaxRegistration"
      ]);
      const uriId = setTextOrdered(doc, uriWrap, NS_CII_RAM, ram, "URIID", patch.buyerEndpoint, []);
      uriId.setAttribute("schemeID", patch.buyerEndpointScheme || "EM");
    }

    // Seller VAT ID BT-31 (BR-DE-16)
    if (patch.sellerVat && seller) {
      let vaReg = null;
      for (const reg of childrenByLocal(seller, "SpecifiedTaxRegistration")) {
        const idEl = childByLocal(reg, "ID");
        if (idEl && (idEl.getAttribute("schemeID") || "").toUpperCase() === "VA") {
          vaReg = reg;
          break;
        }
      }
      if (!vaReg) {
        vaReg = insertOrdered(seller, makeEl(doc, NS_CII_RAM, ram, "SpecifiedTaxRegistration"), []);
      }
      const idEl = setTextOrdered(doc, vaReg, NS_CII_RAM, ram, "ID", patch.sellerVat.replace(/\s+/g, "").toUpperCase(), []);
      idEl.setAttribute("schemeID", "VA");
    }

    // Payment Instructions BG-16 & IBAN BT-84 (BR-DE-1 / BR-DE-19 / BR-DE-23-a)
    if (patch.iban && set) {
      const cleanIban = patch.iban.replace(/\s+/g, "").toUpperCase();
      const pm = getOrCreateOrdered(doc, set, NS_CII_RAM, ram, "SpecifiedTradeSettlementPaymentMeans", [
        "ApplicableTradeTax",
        "BillingSpecifiedPeriod",
        "SpecifiedTradeAllowanceCharge",
        "SpecifiedLogisticsServiceCharge",
        "SpecifiedTradePaymentTerms",
        "SpecifiedTradeSettlementHeaderMonetarySummation",
        "InvoiceReferencedDocument",
        "ReceivableSpecifiedTradeAccountingAccount"
      ]);
      const tc = childByLocal(pm, "TypeCode");
      if (!tc || !(tc.textContent || "").trim()) {
        setTextOrdered(doc, pm, NS_CII_RAM, ram, "TypeCode", "58", [
          "Information",
          "ApplicableTradeSettlementFinancialCard",
          "PayerPartyDebtorFinancialAccount",
          "PayeePartyCreditorFinancialAccount",
          "PayeeSpecifiedCreditorFinancialInstitution"
        ]);
      }
      const acc = getOrCreateOrdered(doc, pm, NS_CII_RAM, ram, "PayeePartyCreditorFinancialAccount", [
        "PayeeSpecifiedCreditorFinancialInstitution"
      ]);
      setTextOrdered(doc, acc, NS_CII_RAM, ram, "IBANID", cleanIban, ["AccountName", "ProprietaryID"]);
    }
  } else {
    // UBL 2.1 Invoice / CreditNote
    const cbc = detectNsPrefix(root, NS_UBL_CBC, "cbc");
    const cac = detectNsPrefix(root, NS_UBL_CAC, "cac");

    // Ensure xmlns:cbc and xmlns:cac exist on root if somehow absent
    if (cbc && !root.getAttribute(`xmlns:${cbc}`)) root.setAttribute(`xmlns:${cbc}`, NS_UBL_CBC);
    if (cac && !root.getAttribute(`xmlns:${cac}`)) root.setAttribute(`xmlns:${cac}`, NS_UBL_CAC);

    const supplier = childByLocal(childByLocal(root, "AccountingSupplierParty"), "Party");
    const customer = childByLocal(childByLocal(root, "AccountingCustomerParty"), "Party");

    // BT-24 Specification Identifier (BR-DE-21)
    if (patch.specId) {
      setTextOrdered(doc, root, NS_UBL_CBC, cbc, "CustomizationID", patch.specId, [
        "ProfileID",
        "ProfileExecutionID",
        "ID",
        "IssueDate"
      ]);
    }

    // BT-23 Business Process (PEPPOL-EN16931-R001)
    if (patch.businessProcess) {
      setTextOrdered(doc, root, NS_UBL_CBC, cbc, "ProfileID", patch.businessProcess, [
        "ProfileExecutionID",
        "ID",
        "CopyIndicator",
        "UUID",
        "IssueDate"
      ]);
    }

    // BT-10 Buyer Reference (BR-DE-15)
    if (patch.buyerRef) {
      setTextOrdered(doc, root, NS_UBL_CBC, cbc, "BuyerReference", patch.buyerRef, [
        "InvoicePeriod",
        "OrderReference",
        "BillingReference",
        "DespatchDocumentReference",
        "ReceiptDocumentReference",
        "OriginatorDocumentReference",
        "ContractDocumentReference",
        "AdditionalDocumentReference",
        "ProjectReference",
        "Signature",
        "AccountingSupplierParty"
      ]);
    }

    // Seller Electronic Address BT-34 (PEPPOL-EN16931-R020) — FIRST child of cac:Party
    if (patch.sellerEndpoint && supplier) {
      const ep = setTextOrdered(doc, supplier, NS_UBL_CBC, cbc, "EndpointID", patch.sellerEndpoint, [
        "PartyIdentification",
        "PartyName",
        "PostalAddress",
        "PartyTaxScheme",
        "PartyLegalEntity",
        "Contact"
      ]);
      ep.setAttribute("schemeID", patch.sellerEndpointScheme || "EM");
    }

    // Buyer Electronic Address BT-49 (PEPPOL-EN16931-R010) — FIRST child of cac:Party
    if (patch.buyerEndpoint && customer) {
      const ep = setTextOrdered(doc, customer, NS_UBL_CBC, cbc, "EndpointID", patch.buyerEndpoint, [
        "PartyIdentification",
        "PartyName",
        "PostalAddress",
        "PartyTaxScheme",
        "PartyLegalEntity",
        "Contact"
      ]);
      ep.setAttribute("schemeID", patch.buyerEndpointScheme || "EM");
    }

    // Seller Address City / Postcode (BR-DE-3 / 4)
    if ((patch.sellerCity || patch.sellerPostcode) && supplier) {
      const addr = getOrCreateOrdered(doc, supplier, NS_UBL_CAC, cac, "PostalAddress", [
        "PartyTaxScheme",
        "PartyLegalEntity",
        "Contact"
      ]);
      if (patch.sellerCity) {
        setTextOrdered(doc, addr, NS_UBL_CBC, cbc, "CityName", patch.sellerCity, [
          "PostalZone",
          "CountrySubentity",
          "AddressLine",
          "Country"
        ]);
      }
      if (patch.sellerPostcode) {
        setTextOrdered(doc, addr, NS_UBL_CBC, cbc, "PostalZone", patch.sellerPostcode, [
          "CountrySubentity",
          "AddressLine",
          "Country"
        ]);
      }
    }

    // Buyer Address City / Postcode (BR-DE-8 / 9)
    if ((patch.buyerCity || patch.buyerPostcode) && customer) {
      const addr = getOrCreateOrdered(doc, customer, NS_UBL_CAC, cac, "PostalAddress", [
        "PartyTaxScheme",
        "PartyLegalEntity",
        "Contact"
      ]);
      if (patch.buyerCity) {
        setTextOrdered(doc, addr, NS_UBL_CBC, cbc, "CityName", patch.buyerCity, [
          "PostalZone",
          "CountrySubentity",
          "AddressLine",
          "Country"
        ]);
      }
      if (patch.buyerPostcode) {
        setTextOrdered(doc, addr, NS_UBL_CBC, cbc, "PostalZone", patch.buyerPostcode, [
          "CountrySubentity",
          "AddressLine",
          "Country"
        ]);
      }
    }

    // Seller VAT ID BT-31 (BR-DE-16)
    if (patch.sellerVat && supplier) {
      const pts = getOrCreateOrdered(doc, supplier, NS_UBL_CAC, cac, "PartyTaxScheme", [
        "PartyLegalEntity",
        "Contact"
      ]);
      setTextOrdered(doc, pts, NS_UBL_CBC, cbc, "CompanyID", patch.sellerVat.replace(/\s+/g, "").toUpperCase(), [
        "TaxScheme"
      ]);
      const ts = getOrCreateOrdered(doc, pts, NS_UBL_CAC, cac, "TaxScheme", []);
      setTextOrdered(doc, ts, NS_UBL_CBC, cbc, "ID", "VAT", []);
    }

    // BG-6 Seller Contact (BR-DE-2 / 5 / 6 / 7 / 27 / 28)
    if ((patch.sellerContactName || patch.sellerContactPhone || patch.sellerContactEmail) && supplier) {
      const contact = getOrCreateOrdered(doc, supplier, NS_UBL_CAC, cac, "Contact", []);
      if (patch.sellerContactName) {
        setTextOrdered(doc, contact, NS_UBL_CBC, cbc, "Name", patch.sellerContactName, [
          "Telephone",
          "Telefax",
          "ElectronicMail"
        ]);
      }
      if (patch.sellerContactPhone) {
        setTextOrdered(doc, contact, NS_UBL_CBC, cbc, "Telephone", patch.sellerContactPhone, [
          "Telefax",
          "ElectronicMail"
        ]);
      }
      if (patch.sellerContactEmail) {
        setTextOrdered(doc, contact, NS_UBL_CBC, cbc, "ElectronicMail", patch.sellerContactEmail, []);
      }
    }

    // Payment Instructions BG-16 & IBAN BT-84 (BR-DE-1 / BR-DE-19 / BR-DE-23-a)
    if (patch.iban) {
      const cleanIban = patch.iban.replace(/\s+/g, "").toUpperCase();
      const pm = getOrCreateOrdered(doc, root, NS_UBL_CAC, cac, "PaymentMeans", [
        "PaymentTerms",
        "PrepaidPayment",
        "AllowanceCharge",
        "TaxExchangeRate",
        "TaxTotal",
        "WithholdingTaxTotal",
        "LegalMonetaryTotal",
        "InvoiceLine",
        "CreditNoteLine"
      ]);
      const pmc = childByLocal(pm, "PaymentMeansCode");
      if (!pmc || !(pmc.textContent || "").trim()) {
        setTextOrdered(doc, pm, NS_UBL_CBC, cbc, "PaymentMeansCode", "58", [
          "PaymentDueDate",
          "PaymentChannelCode",
          "InstructionID",
          "InstructionNote",
          "PaymentID",
          "CardAccount",
          "PayerFinancialAccount",
          "PayeeFinancialAccount",
          "CreditAccount",
          "PaymentMandate"
        ]);
      }
      const pfa = getOrCreateOrdered(doc, pm, NS_UBL_CAC, cac, "PayeeFinancialAccount", [
        "CreditAccount",
        "PaymentMandate"
      ]);
      setTextOrdered(doc, pfa, NS_UBL_CBC, cbc, "ID", cleanIban, ["Name", "FinancialInstitutionBranch"]);
    }
  }

  // Optional PEPPOL-EN16931-R008 cleanup
  if (patch.stripEmpty) {
    stripEmptyElements(root);
  }

  let out = new XMLSerializer().serializeToString(doc);
  if (!out.startsWith("<?xml")) {
    out = '<?xml version="1.0" encoding="UTF-8"?>\n' + out;
  }
  return out;
}

// ---------- Build Quick Fix Form Dynamically for Detected Fixable Rules ----------
function detectFixableFields(rep) {
  const ruleIds = new Set(rep.findings.map((f) => (f.id || "").toUpperCase()));
  const s = rep.summary;
  const L = t().qfLabels;
  const fields = [];

  if (ruleIds.has("BR-DE-15")) {
    fields.push({
      key: "buyerRef",
      ruleTag: "BR-DE-15",
      label: L.buyerRef,
      hint: L.buyerRefHint,
      type: "text",
      placeholder: "04011000-12345-03",
      value: s.buyerRef || ""
    });
  }

  if (
    ruleIds.has("BR-DE-1") ||
    ruleIds.has("BR-DE-19") ||
    ruleIds.has("BR-DE-23") ||
    ruleIds.has("BR-DE-23-A")
  ) {
    const tag = ["BR-DE-1", "BR-DE-19", "BR-DE-23-A", "BR-DE-23"].find((r) => ruleIds.has(r));
    fields.push({
      key: "iban",
      ruleTag: tag,
      label: L.iban,
      hint: L.ibanHint,
      type: "text",
      placeholder: "DE89 3704 0044 0532 0130 00",
      value: s.iban || ""
    });
  }

  if (ruleIds.has("BR-DE-2") || ruleIds.has("BR-DE-5")) {
    fields.push({
      key: "sellerContactName",
      ruleTag: ruleIds.has("BR-DE-5") ? "BR-DE-5" : "BR-DE-2",
      label: L.sellerContactName,
      type: "text",
      placeholder: "Max Mustermann / Buchhaltung",
      value: s.sellerContactName || ""
    });
  }

  if (ruleIds.has("BR-DE-2") || ruleIds.has("BR-DE-6") || ruleIds.has("BR-DE-27")) {
    fields.push({
      key: "sellerContactPhone",
      ruleTag: ruleIds.has("BR-DE-27") ? "BR-DE-27" : ruleIds.has("BR-DE-6") ? "BR-DE-6" : "BR-DE-2",
      label: L.sellerContactPhone,
      type: "text",
      placeholder: "+49 911 123456",
      value: s.sellerContactPhone || ""
    });
  }

  if (ruleIds.has("BR-DE-2") || ruleIds.has("BR-DE-7") || ruleIds.has("BR-DE-28")) {
    fields.push({
      key: "sellerContactEmail",
      ruleTag: ruleIds.has("BR-DE-28") ? "BR-DE-28" : ruleIds.has("BR-DE-7") ? "BR-DE-7" : "BR-DE-2",
      label: L.sellerContactEmail,
      type: "email",
      placeholder: "billing@example.de",
      value: s.sellerContactEmail || ""
    });
  }

  if (ruleIds.has("PEPPOL-EN16931-R020")) {
    fields.push({
      key: "sellerEndpoint",
      ruleTag: "R020",
      label: L.sellerEndpoint,
      hint: L.sellerEndpointHint,
      type: "endpoint",
      schemeKey: "sellerEndpointScheme",
      schemeValue: s.sellerEndpointScheme || "EM",
      placeholder: "rechnungen@lieferant.de",
      value: s.sellerEndpoint || s.sellerContactEmail || ""
    });
  }

  if (ruleIds.has("PEPPOL-EN16931-R010")) {
    fields.push({
      key: "buyerEndpoint",
      ruleTag: "R010",
      label: L.buyerEndpoint,
      hint: L.buyerEndpointHint,
      type: "endpoint",
      schemeKey: "buyerEndpointScheme",
      schemeValue: s.buyerEndpointScheme || "EM",
      placeholder: "rechnungseingang@kunde.de",
      value: s.buyerEndpoint || ""
    });
  }

  if (ruleIds.has("BR-DE-3")) {
    fields.push({
      key: "sellerCity",
      ruleTag: "BR-DE-3",
      label: L.sellerCity,
      type: "text",
      placeholder: "Nürnberg",
      value: s.sellerCity || ""
    });
  }

  if (ruleIds.has("BR-DE-4")) {
    fields.push({
      key: "sellerPostcode",
      ruleTag: "BR-DE-4",
      label: L.sellerPostcode,
      type: "text",
      placeholder: "90402",
      value: s.sellerPostcode || ""
    });
  }

  if (ruleIds.has("BR-DE-8")) {
    fields.push({
      key: "buyerCity",
      ruleTag: "BR-DE-8",
      label: L.buyerCity,
      type: "text",
      placeholder: "München",
      value: s.buyerCity || ""
    });
  }

  if (ruleIds.has("BR-DE-9")) {
    fields.push({
      key: "buyerPostcode",
      ruleTag: "BR-DE-9",
      label: L.buyerPostcode,
      type: "text",
      placeholder: "80331",
      value: s.buyerPostcode || ""
    });
  }

  if (ruleIds.has("BR-DE-16")) {
    fields.push({
      key: "sellerVat",
      ruleTag: "BR-DE-16",
      label: L.sellerVat,
      hint: L.sellerVatHint,
      type: "text",
      placeholder: "DE123456789",
      value: s.sellerVat || ""
    });
  }

  if (ruleIds.has("PEPPOL-EN16931-R001")) {
    fields.push({
      key: "businessProcess",
      ruleTag: "R001",
      label: L.businessProcess,
      hint: L.businessProcessHint,
      type: "text",
      placeholder: "urn:fdc:peppol.eu:2017:poacc:billing:01:1.0",
      value: s.businessProcess || "urn:fdc:peppol.eu:2017:poacc:billing:01:1.0"
    });
  }

  if (ruleIds.has("BR-DE-21")) {
    fields.push({
      key: "specId",
      ruleTag: "BR-DE-21",
      label: L.specId,
      hint: L.specIdHint,
      type: "text",
      placeholder: "urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0",
      value: "urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0"
    });
  }

  const hasEmptyTagIssue = ruleIds.has("PEPPOL-EN16931-R008");
  return { fields, hasEmptyTagIssue };
}

function renderQuickFixPanel(rep) {
  const { fields, hasEmptyTagIssue } = detectFixableFields(rep);
  qfStatusMsg.textContent = "";
  qfStatusMsg.className = "qf-hint";

  if (fields.length === 0 && !hasEmptyTagIssue) {
    quickFixCard.classList.add("hidden");
    return;
  }

  quickFixCard.classList.remove("hidden");

  if (rep.zugferdAttachmentName) {
    qfZugferdNote.classList.remove("hidden");
  } else {
    qfZugferdNote.classList.add("hidden");
  }

  qfFieldsGrid.innerHTML = fields
    .map((f) => {
      if (f.type === "endpoint") {
        const schemes = [
          ["EM", "EM (E-Mail)"],
          ["0204", "0204 (Leitweg-ID)"],
          ["9930", "9930 (DE USt-IdNr.)"],
          ["0088", "0088 (GLN)"]
        ];
        const opts = schemes
          .map(
            ([val, lbl]) =>
              `<option value="${val}"${f.schemeValue === val ? " selected" : ""}>${escapeHtml(lbl)}</option>`
          )
          .join("");
        return `<div class="qf-field">
          <label for="qf_${f.key}">${escapeHtml(f.label)}<span class="qf-rule-tag">${escapeHtml(f.ruleTag)}</span></label>
          <div class="qf-inline-pair">
            <select name="${f.schemeKey}" aria-label="Scheme ID">${opts}</select>
            <input type="text" id="qf_${f.key}" name="${f.key}" value="${escapeHtml(f.value)}" placeholder="${escapeHtml(f.placeholder || "")}" />
          </div>
          ${f.hint ? `<span class="qf-hint">${escapeHtml(f.hint)}</span>` : ""}
        </div>`;
      }
      return `<div class="qf-field">
        <label for="qf_${f.key}">${escapeHtml(f.label)}<span class="qf-rule-tag">${escapeHtml(f.ruleTag)}</span></label>
        <input type="${f.type}" id="qf_${f.key}" name="${f.key}" value="${escapeHtml(f.value)}" placeholder="${escapeHtml(f.placeholder || "")}" />
        ${f.hint ? `<span class="qf-hint" id="qf_hint_${f.key}">${escapeHtml(f.hint)}</span>` : ""}
      </div>`;
    })
    .join("");

  if (hasEmptyTagIssue) {
    qfEmptyTagsRow.classList.remove("hidden");
    qfStripEmpty.checked = true;
  } else {
    qfEmptyTagsRow.classList.add("hidden");
    qfStripEmpty.checked = false;
  }

  // Live IBAN check feedback
  const ibanInput = $("qf_iban");
  if (ibanInput) {
    const checkIbanHint = () => {
      const hintEl = $("qf_hint_iban");
      if (!hintEl) return;
      const val = ibanInput.value.trim();
      if (val && !isValidIban(val)) {
        hintEl.textContent = t().qfIbanInvalid;
        hintEl.className = "qf-hint err";
      } else {
        hintEl.textContent = t().qfLabels.ibanHint;
        hintEl.className = "qf-hint";
      }
    };
    ibanInput.addEventListener("input", checkIbanHint);
    checkIbanHint();
  }
}

// ---------- Core Validation Runner (used for initial drop & post-repair re-check) ----------
async function validateXmlString(xmlText, meta) {
  const t0 = performance.now();
  const xmlDoc = new DOMParser().parseFromString(xmlText, "application/xml");
  const parseErr = xmlDoc.getElementsByTagName("parsererror")[0];
  if (parseErr) {
    throw new Error(t().errMalformedXml((parseErr.textContent || "").trim().slice(0, 240)));
  }

  const rootLocal = xmlDoc.documentElement ? xmlDoc.documentElement.localName : "";
  let syntax = null;
  let displayFormat = "";
  let sefSteps = [];

  if (rootLocal === "CrossIndustryInvoice") {
    syntax = "CII";
    displayFormat = meta.zugferdAttachmentName && !meta.isRepaired
      ? "ZUGFeRD / Factur-X (CII)"
      : "XRechnung CII";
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
    throw new Error(t().errUnknownSyntax(rootLocal || "empty"));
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

  currentXmlText = xmlText;
  currentFileMeta = meta;

  lastReport = {
    filename: meta.filename,
    format: displayFormat,
    syntax,
    zugferdAttachmentName: meta.zugferdAttachmentName,
    isRepaired: Boolean(meta.isRepaired),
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
}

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

  await new Promise((r) => setTimeout(r, 40));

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

    await validateXmlString(xmlText, {
      filename: file.name,
      zugferdAttachmentName,
      isRepaired: false
    });
  } catch (err) {
    console.error(err);
    alert(err && err.message ? err.message : String(err));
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

function getRepairedFilename() {
  const base = (currentFileMeta && currentFileMeta.filename ? currentFileMeta.filename : "invoice")
    .replace(/(_repaired)?\.[^.]+$/i, "");
  return `${base}_repaired.xml`;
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

  if (rep.isRepaired) {
    repairedBanner.classList.remove("hidden");
    const dlName = getRepairedFilename();
    if (rep.valid && rep.warningCount === 0) {
      repairedBannerTitle.textContent = t().repairedOkTitle;
      repairedBannerSub.textContent = t().repairedOkSub(dlName);
    } else if (rep.valid) {
      repairedBannerTitle.textContent = t().repairedOkTitle;
      repairedBannerSub.textContent = t().repairedOkSub(dlName);
    } else {
      repairedBannerTitle.textContent = t().repairedPartialTitle;
      repairedBannerSub.textContent = t().repairedPartialSub(dlName, rep.errorCount);
    }
  } else {
    repairedBanner.classList.add("hidden");
  }

  if (rep.zugferdAttachmentName && !rep.isRepaired) {
    zugferdHint.textContent = t().zugferdInfo(rep.zugferdAttachmentName);
    zugferdHint.classList.remove("hidden");
  } else {
    zugferdHint.classList.add("hidden");
  }

  renderQuickFixPanel(rep);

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

quickFixForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!lastReport || !currentXmlText) return;

  const formData = new FormData(quickFixForm);
  const patch = {};
  let hasChange = false;

  for (const [k, v] of formData.entries()) {
    const val = String(v || "").trim();
    if (val) {
      patch[k] = val;
      if (!k.endsWith("Scheme")) hasChange = true;
    }
  }

  if (!qfEmptyTagsRow.classList.contains("hidden") && qfStripEmpty.checked) {
    patch.stripEmpty = true;
    hasChange = true;
  }

  if (!hasChange) {
    qfStatusMsg.textContent = t().qfNoInputMsg;
    qfStatusMsg.className = "qf-hint err";
    return;
  }

  loadingCard.classList.remove("hidden");
  loadingText.textContent = t().revalidatingMsg;
  await new Promise((r) => setTimeout(r, 30));

  try {
    const repairedXml = applyRepairsToXml(currentXmlText, lastReport.syntax, patch);
    await validateXmlString(repairedXml, {
      filename: getRepairedFilename(),
      zugferdAttachmentName: currentFileMeta ? currentFileMeta.zugferdAttachmentName : null,
      isRepaired: true
    });
    verdictCard.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (err) {
    console.error(err);
    alert(`Repair error: ${err && err.message ? err.message : String(err)}`);
  } finally {
    loadingCard.classList.add("hidden");
  }
});

downloadRepairedBtn.addEventListener("click", () => {
  if (!currentXmlText) return;
  const blob = new Blob([currentXmlText], { type: "application/xml;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = getRepairedFilename();
  a.click();
  URL.revokeObjectURL(a.href);
});

$("resetBtn").addEventListener("click", () => {
  lastReport = null;
  currentXmlText = "";
  currentFileMeta = null;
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
