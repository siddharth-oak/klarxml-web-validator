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
    kpiAttachments: "Anhänge",
    summaryHeading: "Rechnungsübersicht (Sichtprüfung)",
    downloadJsonBtn: "Prüfbericht (.json)",
    downloadRepairedBtn: "Repariertes XML herunterladen",
    resetBtn: "Weitere Datei prüfen",
    findingsHeading: "Prüfergebnisse — Verständlich erklärt",
    thSeverity: "Stufe",
    thRule: "Regel",
    thSource: "Prüfschritt",
    thMessage: "Problem & Lösung",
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
    howToFixLabel: "So beheben Sie es:",
    techDetailsToggle: "Technische XML-Details anzeigen",
    officialRuleLabel: "Offizielle Regel:",
    xmlPathLabel: "XML-Pfad:",
    fallbackFixDe: "Prüfen Sie den betroffenen Bereich in Ihrer Rechnungssoftware oder passen Sie die Angabe im Entwurf an.",
    fields: {
      invoiceNo: "Rechnungsnummer",
      typeCode: "Dokumentart",
      issueDate: "Rechnungsdatum",
      dueDate: "Fälligkeitsdatum",
      seller: "Lieferant / Rechnungssteller",
      sellerVat: "USt-IdNr. des Lieferanten",
      buyer: "Kunde / Rechnungsempfänger",
      buyerRef: "Käuferreferenz / Leitweg-ID",
      poRef: "Bestellnummer",
      netTotal: "Nettobetrag",
      taxTotal: "Umsatzsteuer",
      grossTotal: "Bruttobetrag",
      iban: "IBAN des Lieferanten (Empfängerkonto)",
      attachments: "Eingebettete Anhänge"
    },
    qfLabels: {
      buyerRef: "Käuferreferenz / Leitweg-ID (Kundenvorgabe)",
      buyerRefHint: "Bei Behörden die Leitweg-ID (z. B. 04011000-12345-03); bei Firmen z. B. Bestell- oder Kundennummer.",
      sellerContactName: "Ansprechpartner des Lieferanten — Name",
      sellerContactPhone: "Ansprechpartner des Lieferanten — Telefon",
      sellerContactEmail: "Ansprechpartner des Lieferanten — E-Mail",
      sellerCity: "Stadt / Ort des Lieferanten",
      sellerPostcode: "Postleitzahl des Lieferanten",
      buyerCity: "Stadt / Ort des Kunden",
      buyerPostcode: "Postleitzahl des Kunden",
      sellerEndpoint: "E-Rechnungs-Adresse des Lieferanten",
      sellerEndpointHint: "Meist die Rechnungs-E-Mail des Lieferanten (Schema EM) oder Peppol-ID.",
      buyerEndpoint: "E-Rechnungs-Adresse des Kunden",
      buyerEndpointHint: "Meist die Rechnungseingangs-E-Mail des Kunden (Schema EM) oder Leitweg-ID (Schema 0204).",
      iban: "IBAN des Lieferanten (Empfängerkonto für Überweisung)",
      ibanHint: "Bankkonto des Rechnungsstellers für SEPA-Überweisung — nicht das Kundenkonto.",
      sellerVat: "USt-IdNr. des Lieferanten",
      sellerVatHint: "Mit Länderkürzel, z. B. DE123456789.",
      businessProcess: "XRechnung Geschäftsprozess-Kennung",
      businessProcessHint: "Standardwert für XRechnung 3.0 / Peppol (normalerweise unverändert übernehmen).",
      specId: "XRechnung 3.0 Versionskennung",
      specIdHint: "Offizielle Kennung für XRechnung 3.0 (normalerweise unverändert übernehmen)."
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
    kpiAttachments: "Attachments",
    summaryHeading: "Invoice Summary (Visual Check)",
    downloadJsonBtn: "Report (.json)",
    downloadRepairedBtn: "Download Repaired XML",
    resetBtn: "Check Another File",
    findingsHeading: "Validation Findings — Plain-Language Summary",
    thSeverity: "Severity",
    thRule: "Rule",
    thSource: "Stage",
    thMessage: "Issue & How to Fix",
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
    howToFixLabel: "How to fix:",
    techDetailsToggle: "Show technical XML details",
    officialRuleLabel: "Official rule:",
    xmlPathLabel: "XML path:",
    fallbackFixEn: "Check the highlighted invoice section in your billing software and update the draft.",
    fields: {
      invoiceNo: "Invoice Number",
      typeCode: "Document Type",
      issueDate: "Issue Date",
      dueDate: "Due Date",
      seller: "Seller / Supplier",
      sellerVat: "Seller VAT ID",
      buyer: "Buyer / Customer",
      buyerRef: "Customer Reference / Leitweg-ID",
      poRef: "Purchase Order",
      netTotal: "Net Total",
      taxTotal: "VAT Total",
      grossTotal: "Gross Total",
      iban: "Seller IBAN (Receiving Account)",
      attachments: "Embedded Attachments"
    },
    qfLabels: {
      buyerRef: "Customer Reference / Leitweg-ID",
      buyerRefHint: "For German government buyers use their Leitweg-ID (e.g. 04011000-12345-03); for B2B use PO or customer number.",
      sellerContactName: "Seller (Supplier) Contact — Name",
      sellerContactPhone: "Seller (Supplier) Contact — Phone",
      sellerContactEmail: "Seller (Supplier) Contact — Email",
      sellerCity: "Seller (Supplier) City",
      sellerPostcode: "Seller (Supplier) Postal Code",
      buyerCity: "Buyer (Customer) City",
      buyerPostcode: "Buyer (Customer) Postal Code",
      sellerEndpoint: "Seller (Supplier) E-Invoice Address",
      sellerEndpointHint: "Usually the supplier's billing email (scheme EM) or Peppol ID.",
      buyerEndpoint: "Buyer (Customer) E-Invoice Address",
      buyerEndpointHint: "Usually the customer's accounts-payable email (scheme EM) or Leitweg-ID (scheme 0204).",
      iban: "Seller / Merchant IBAN (Receiving Bank Account)",
      ibanHint: "The supplier's bank account receiving payment (SEPA transfer) — not the customer's IBAN.",
      sellerVat: "Seller (Supplier) VAT ID",
      sellerVatHint: "Include country prefix, e.g. DE123456789.",
      businessProcess: "XRechnung Business Process ID",
      businessProcessHint: "Standard XRechnung 3.0 / Peppol value (usually keep the prefilled default).",
      specId: "XRechnung 3.0 Version Identifier",
      specIdHint: "Official XRechnung 3.0 identifier (usually keep the prefilled default)."
    }
  }
};

// Plain-language EN & DE catalog for XRechnung 3.0.2 (BR-DE), Peppol, and EN 16931 rules
// Every key is UPPERCASE and clearly specifies Seller (Supplier) vs. Buyer (Customer)
const RULE_MESSAGES = {
  // ---- German XRechnung Rules (BR-DE-1 to BR-DE-31) ----
  "BR-DE-1": {
    en: { title: "Payment instructions are missing.", fix: "Specify how the customer should pay (for example, SEPA bank transfer with the seller's IBAN)." },
    de: { title: "Es fehlen Angaben dazu, wie die Rechnung bezahlt werden soll.", fix: "Hinterlegen Sie mindestens eine Zahlungsart (z. B. SEPA-Überweisung mit der IBAN des Lieferanten)." }
  },
  "BR-DE-2": {
    en: { title: "Seller (supplier) contact details are missing.", fix: "Add a contact person or department, phone number, and email address for the seller." },
    de: { title: "Kontaktdaten des Lieferanten (Rechnungsstellers) fehlen.", fix: "Ergänzen Sie Ansprechpartner oder Abteilung, Telefonnummer und E-Mail-Adresse des Lieferanten." }
  },
  "BR-DE-3": {
    en: { title: "The seller's (supplier's) city is missing.", fix: "Enter the city in the seller's postal address." },
    de: { title: "In der Anschrift des Lieferanten fehlt der Ort / die Stadt.", fix: "Tragen Sie die Stadt in den Adressdaten des Rechnungsstellers ein." }
  },
  "BR-DE-4": {
    en: { title: "The seller's (supplier's) postal code (ZIP) is missing.", fix: "Enter the postal code in the seller's postal address." },
    de: { title: "In der Anschrift des Lieferanten fehlt die Postleitzahl.", fix: "Tragen Sie die PLZ in den Adressdaten des Rechnungsstellers ein." }
  },
  "BR-DE-5": {
    en: { title: "The seller's contact name (or department) is missing.", fix: "Add a contact person or department name for the supplier (e.g., 'Billing Department')." },
    de: { title: "Der Name des Ansprechpartners beim Lieferanten fehlt.", fix: "Geben Sie eine Kontaktperson oder Abteilung beim Lieferanten an (z. B. „Buchhaltung“)." }
  },
  "BR-DE-6": {
    en: { title: "The seller's contact phone number is missing.", fix: "Add a telephone number for the supplier's billing contact." },
    de: { title: "Die Telefonnummer des Ansprechpartners beim Lieferanten fehlt.", fix: "Ergänzen Sie eine Telefonnummer für Rückfragen beim Lieferanten." }
  },
  "BR-DE-7": {
    en: { title: "The seller's contact email address is missing.", fix: "Add an email address for the supplier's billing contact." },
    de: { title: "Die E-Mail-Adresse des Ansprechpartners beim Lieferanten fehlt.", fix: "Ergänzen Sie eine Kontakt-E-Mail-Adresse des Lieferanten." }
  },
  "BR-DE-8": {
    en: { title: "The buyer's (customer's) city is missing.", fix: "Enter the city in the customer's billing address." },
    de: { title: "In der Anschrift des Kunden (Empfängers) fehlt der Ort / die Stadt.", fix: "Tragen Sie die Stadt in der Rechnungsadresse des Kunden ein." }
  },
  "BR-DE-9": {
    en: { title: "The buyer's (customer's) postal code (ZIP) is missing.", fix: "Enter the postal code in the customer's billing address." },
    de: { title: "In der Anschrift des Kunden (Empfängers) fehlt die Postleitzahl.", fix: "Tragen Sie die PLZ in der Rechnungsadresse des Kunden ein." }
  },
  "BR-DE-10": {
    en: { title: "The city is missing from the separate delivery address.", fix: "Enter the city for the ship-to / delivery location." },
    de: { title: "In der abweichenden Lieferadresse fehlt der Ort / die Stadt.", fix: "Ergänzen Sie den Ort in den Angaben zur Lieferanschrift." }
  },
  "BR-DE-11": {
    en: { title: "The postal code (ZIP) is missing from the separate delivery address.", fix: "Enter the postal code for the ship-to / delivery location." },
    de: { title: "In der abweichenden Lieferadresse fehlt die Postleitzahl.", fix: "Ergänzen Sie die PLZ in den Angaben zur Lieferanschrift." }
  },
  "BR-DE-12": {
    en: { title: "The tax representative's city is missing.", fix: "Enter the city in the seller's tax representative address." },
    de: { title: "In der Anschrift des Steuervertreters fehlt der Ort.", fix: "Tragen Sie den Ort für den angegebenen Steuervertreter ein." }
  },
  "BR-DE-13": {
    en: { title: "The tax representative's postal code (ZIP) is missing.", fix: "Enter the postal code in the seller's tax representative address." },
    de: { title: "In der Anschrift des Steuervertreters fehlt die Postleitzahl.", fix: "Tragen Sie die PLZ für den angegebenen Steuervertreter ein." }
  },
  "BR-DE-14": {
    en: { title: "A VAT tax rate (%) is missing in the tax summary.", fix: "Make sure every row in the invoice tax breakdown specifies a VAT percentage (e.g. 19, 7, or 0)." },
    de: { title: "In der Umsatzsteuer-Übersicht fehlt der Steuersatz (%).", fix: "Geben Sie für jede Steuerzeile einen Prozentsatz an (z. B. 19, 7 oder 0)." }
  },
  "BR-DE-15": {
    en: { title: "The Customer Reference / Leitweg-ID is missing.", fix: "Every German XRechnung requires this field: enter the customer's Leitweg-ID for public authorities, or a PO / customer / department reference for B2B invoices." },
    de: { title: "Die Käuferreferenz / Leitweg-ID fehlt.", fix: "Pflichtfeld in jeder XRechnung: Bei Behörden die Leitweg-ID eintragen; bei Geschäftskunden z. B. Bestell-, Auftrags- oder Kundennummer." }
  },
  "BR-DE-16": {
    en: { title: "The seller's (supplier's) VAT ID or tax number is missing.", fix: "Enter the supplier's VAT ID (e.g., DE123456789) or German tax number (Steuernummer)." },
    de: { title: "Die USt-IdNr. oder Steuernummer des Lieferanten fehlt.", fix: "Hinterlegen Sie die Umsatzsteuer-ID (z. B. DE123456789) oder Steuernummer des Rechnungsstellers." }
  },
  "BR-DE-17": {
    en: { title: "The invoice document type code is unusual for XRechnung.", fix: "Use a standard type code such as 380 (Regular Invoice), 381 (Credit Note), 384 (Corrected Invoice), or 389 (Self-Billed Invoice)." },
    de: { title: "Der verwendete Dokumenttyp ist für XRechnung unüblich.", fix: "Nutzen Sie Standard-Codes wie 380 (Rechnung), 381 (Gutschrift), 384 (Rechnungskorrektur) oder 389 (Eigenrechnung)." }
  },
  "BR-DE-18": {
    en: { title: "Early-payment discount (Skonto) text is not formatted for XRechnung.", fix: "Format Skonto terms strictly as #SKONTO#TAGE=14#PROZENT=2.00# (each discount on its own line)." },
    de: { title: "Die Skonto-Angabe in den Zahlungsbedingungen hat das falsche Format.", fix: "Verwenden Sie das feste XRechnung-Format #SKONTO#TAGE=14#PROZENT=2.00# (je Skonto-Stufe eine eigene Zeile)." }
  },
  "BR-DE-19": {
    en: { title: "The Seller's (Supplier's) IBAN is missing or invalid for SEPA bank transfer.", fix: "Check the supplier's receiving bank account IBAN for typos (this is the merchant's account receiving payment, not the customer's IBAN)." },
    de: { title: "Die IBAN des Lieferanten (Empfängerkonto) fehlt oder ist ungültig.", fix: "Prüfen Sie die Bankverbindung des Rechnungsstellers für die SEPA-Überweisung auf Zahlendreher — gemeint ist das Konto des Lieferanten, nicht das Kundenkonto." }
  },
  "BR-DE-20": {
    en: { title: "The Buyer's (Customer's) IBAN is invalid for SEPA direct debit.", fix: "Check the customer's bank account IBAN being debited for typos." },
    de: { title: "Die IBAN des Kunden (Zahlungspflichtigen) für SEPA-Lastschrift ist ungültig.", fix: "Prüfen Sie das zu belastende Kundenkonto auf Zahlendreher." }
  },
  "BR-DE-21": {
    en: { title: "The invoice version tag does not match XRechnung 3.0.", fix: "Update the specification identifier to the official XRechnung 3.0 value (you can apply it in one click in Quick Fix above)." },
    de: { title: "Die Versionskennung entspricht nicht dem Standard XRechnung 3.0.", fix: "Übernehmen Sie die offizielle XRechnung-3.0-Kennung (direkt oben über die Schnellkorrektur möglich)." }
  },
  "BR-DE-22": {
    en: { title: "Two embedded attachments have the exact same filename.", fix: "Rename the attached files so every attachment has a unique filename." },
    de: { title: "Mehrere eingebettete Anhänge haben denselben Dateinamen.", fix: "Vergeben Sie für jeden angehängten Beleg einen eindeutigen Dateinamen." }
  },
  "BR-DE-23": {
    en: { title: "Bank transfer is selected, but the seller's bank account (IBAN) is missing.", fix: "Add the supplier's receiving IBAN, or change the payment method if bank transfer is not used." },
    de: { title: "Überweisung wurde gewählt, aber die Bankverbindung des Lieferanten fehlt.", fix: "Ergänzen Sie die Empfänger-IBAN des Lieferanten oder wählen Sie eine andere Zahlungsart." }
  },
  "BR-DE-23-A": {
    en: { title: "Bank transfer is selected, but the seller's bank account (IBAN) is missing.", fix: "Add the supplier's receiving IBAN so the customer knows which account to pay." },
    de: { title: "Überweisung wurde gewählt, aber die Empfänger-IBAN des Lieferanten fehlt.", fix: "Tragen Sie das Bankkonto (IBAN) des Lieferanten ein." }
  },
  "BR-DE-23-B": {
    en: { title: "Bank transfer details are mixed with card or direct-debit details.", fix: "Keep only bank-transfer details (seller IBAN) and remove card or direct-debit fields." },
    de: { title: "Überweisungsdaten sind mit Karten- oder Lastschriftangaben vermischt.", fix: "Entfernen Sie die widersprüchlichen Karten- bzw. Lastschriftdaten." }
  },
  "BR-DE-24": {
    en: { title: "Card payment is selected, but payment card details are missing or conflicting.", fix: "Provide the masked card number (last 4 digits) and remove bank-transfer or direct-debit details." },
    de: { title: "Kartenzahlung wurde gewählt, aber Kartenangaben fehlen oder widersprechen sich.", fix: "Ergänzen Sie die gekürzten Kartendaten und entfernen Sie Überweisungs-/Lastschriftdaten." }
  },
  "BR-DE-24-A": {
    en: { title: "Card payment is selected, but payment card details are missing.", fix: "Add the masked card information or switch to bank transfer if payment is by IBAN." },
    de: { title: "Kartenzahlung wurde gewählt, aber die Angaben zur Zahlungskarte fehlen.", fix: "Ergänzen Sie die Kartendaten oder stellen Sie die Zahlungsart auf Überweisung um." }
  },
  "BR-DE-24-B": {
    en: { title: "Card payment is mixed with bank-transfer or direct-debit details.", fix: "Remove the seller IBAN / direct-debit fields when payment is by card." },
    de: { title: "Kartenzahlung ist mit Überweisungs- oder Lastschriftdaten vermischt.", fix: "Entfernen Sie die Bank- oder Lastschriftangaben bei Kartenzahlung." }
  },
  "BR-DE-25": {
    en: { title: "Direct debit (Lastschrift) is selected, but direct-debit details are incomplete.", fix: "Provide the SEPA mandate reference, seller creditor ID, and customer's debited IBAN." },
    de: { title: "SEPA-Lastschrift wurde gewählt, aber die Lastschriftangaben sind unvollständig.", fix: "Ergänzen Sie Mandatsreferenz, Gläubiger-ID des Lieferanten und die Kunden-IBAN." }
  },
  "BR-DE-25-A": {
    en: { title: "Direct debit is selected, but direct-debit details are missing.", fix: "Add the SEPA mandate reference, seller creditor ID, and customer's debited IBAN." },
    de: { title: "Lastschrift wurde gewählt, aber die Lastschriftdaten fehlen.", fix: "Ergänzen Sie Mandatsreferenz, Gläubiger-ID und Kunden-IBAN." }
  },
  "BR-DE-25-B": {
    en: { title: "Direct debit is mixed with bank-transfer or card details.", fix: "Keep only the direct-debit details and remove credit-transfer or card fields." },
    de: { title: "Lastschrift ist mit Überweisungs- oder Kartendaten vermischt.", fix: "Entfernen Sie Überweisungs- und Kartenangaben bei Zahlung per Lastschrift." }
  },
  "BR-DE-26": {
    en: { title: "This credit note or corrected invoice does not reference the original invoice.", fix: "Add the invoice number of the previous invoice being credited or corrected." },
    de: { title: "Bei dieser Gutschrift oder Rechnungskorrektur fehlt der Verweis auf die Originalrechnung.", fix: "Tragen Sie die Rechnungsnummer der ursprünglichen Rechnung ein." }
  },
  "BR-DE-27": {
    en: { title: "The seller's contact phone number looks too short or invalid.", fix: "Enter a real phone number for the supplier with at least 3 digits (e.g., +49 911 123456)." },
    de: { title: "Die Telefonnummer des Lieferanten-Kontakts wirkt unvollständig.", fix: "Geben Sie eine gültige Telefonnummer mit mindestens 3 Ziffern an (z. B. +49 911 123456)." }
  },
  "BR-DE-28": {
    en: { title: "The seller's contact email address looks invalid.", fix: "Enter a valid email address with '@' for the supplier (e.g., billing@company.de)." },
    de: { title: "Die E-Mail-Adresse des Lieferanten-Kontakts ist formal ungültig.", fix: "Prüfen Sie die Schreibweise der E-Mail-Adresse (z. B. buchhaltung@firma.de)." }
  },
  "BR-DE-30": {
    en: { title: "Direct debit is missing the seller's SEPA Creditor ID (Gläubiger-ID).", fix: "Enter the supplier's bank-assigned SEPA Creditor Identifier for direct debit." },
    de: { title: "Bei SEPA-Lastschrift fehlt die Gläubiger-Identifikationsnummer des Lieferanten.", fix: "Hinterlegen Sie die Gläubiger-ID des Rechnungsstellers." }
  },
  "BR-DE-31": {
    en: { title: "Direct debit is missing the buyer's (customer's) IBAN to be debited.", fix: "Enter the customer's bank account IBAN that will be charged via direct debit." },
    de: { title: "Bei SEPA-Lastschrift fehlt die zu belastende IBAN des Kunden.", fix: "Tragen Sie die Kunden-IBAN ein, von der abgebucht werden soll." }
  },
  "BR-DE-TMP-32": {
    en: { title: "No delivery date or service period is specified.", fix: "German tax law (§ 14 UStG) usually requires a delivery/service date or billing period — add it if applicable." },
    de: { title: "Es ist kein Liefer- oder Leistungsdatum (bzw. Leistungszeitraum) angegeben.", fix: "Nach § 14 UStG ist diese Angabe in der Regel erforderlich — ergänzen Sie das Leistungsdatum." }
  },

  // ---- Peppol Rules Active in XRechnung 3.0 ----
  "PEPPOL-EN16931-R001": {
    en: { title: "The XRechnung 3.0 business process identifier is missing.", fix: "Add the standard Peppol/XRechnung billing process ID (you can apply it in one click in Quick Fix above)." },
    de: { title: "Die Geschäftsprozess-Kennung fehlt (seit XRechnung 3.0 Pflicht).", fix: "Übernehmen Sie den Standardwert direkt oben über die Schnellkorrektur." }
  },
  "PEPPOL-EN16931-R008": {
    en: { title: "The invoice file contains blank/empty data fields.", fix: "Remove empty fields with no value (check the auto-cleanup box in Quick Fix above to fix this automatically)." },
    de: { title: "Die Datei enthält leere Datenfelder ohne Inhalt.", fix: "Leere Felder sind seit XRechnung 3.0 verboten — nutzen Sie oben die automatische Bereinigung in der Schnellkorrektur." }
  },
  "PEPPOL-EN16931-R010": {
    en: { title: "The buyer's (customer's) electronic invoice address is missing.", fix: "Add the customer's billing email address or Leitweg-ID / Peppol ID." },
    de: { title: "Die elektronische Rechnungsadresse des Kunden fehlt.", fix: "Geben Sie die Rechnungseingangs-E-Mail des Kunden oder dessen Leitweg-ID / Peppol-ID an." }
  },
  "PEPPOL-EN16931-R020": {
    en: { title: "The seller's (supplier's) electronic invoice address is missing.", fix: "Add the supplier's billing email address or Peppol ID." },
    de: { title: "Die elektronische Rechnungsadresse des Lieferanten fehlt.", fix: "Geben Sie die Rechnungs-E-Mail des Lieferanten oder dessen Peppol-ID an." }
  },
  "PEPPOL-EN16931-R061": {
    en: { title: "Direct debit is missing the SEPA Mandate Reference.", fix: "Enter the signed SEPA direct-debit mandate reference agreed with the customer." },
    de: { title: "Bei SEPA-Lastschrift fehlt die Mandatsreferenz.", fix: "Tragen Sie die mit dem Kunden vereinbarte SEPA-Mandatsreferenz ein." }
  },

  // ---- Core EN 16931 Mandatory Fields (BR-01 to BR-16) ----
  "BR-01": {
    en: { title: "The e-invoice format/standard identifier is missing.", fix: "Specify which e-invoice profile the file uses (e.g., XRechnung 3.0 or EN 16931)." },
    de: { title: "Die Format- bzw. Spezifikationskennung der E-Rechnung fehlt.", fix: "Legen Sie das verwendete Profil (z. B. XRechnung 3.0 oder EN 16931) fest." }
  },
  "BR-02": {
    en: { title: "The invoice number is missing.", fix: "Every invoice must have a unique invoice number." },
    de: { title: "Die Rechnungsnummer fehlt.", fix: "Jede Rechnung benötigt eine eindeutige Rechnungsnummer." }
  },
  "BR-03": {
    en: { title: "The invoice issue date is missing.", fix: "Add the date when the invoice was issued." },
    de: { title: "Das Rechnungsdatum fehlt.", fix: "Tragen Sie das Ausstellungsdatum der Rechnung ein." }
  },
  "BR-04": {
    en: { title: "The document type (Invoice vs. Credit Note) is missing.", fix: "Set the document type code (e.g., 380 for a standard invoice or 381 for a credit note)." },
    de: { title: "Die Dokumentart (Rechnung / Gutschrift) fehlt.", fix: "Setzen Sie den Dokumenttyp (z. B. 380 für Rechnung oder 381 für Gutschrift)." }
  },
  "BR-05": {
    en: { title: "The invoice currency is missing.", fix: "Specify the 3-letter currency code (e.g., EUR)." },
    de: { title: "Die Rechnungswährung fehlt.", fix: "Geben Sie den 3-stelligen Währungscode an (z. B. EUR)." }
  },
  "BR-06": {
    en: { title: "The seller's (supplier's) company or personal name is missing.", fix: "Enter the legal name of the supplier issuing the invoice." },
    de: { title: "Der Name des Lieferanten (Rechnungsstellers) fehlt.", fix: "Tragen Sie den Firmen- oder vollständigen Namen des Rechnungsstellers ein." }
  },
  "BR-07": {
    en: { title: "The buyer's (customer's) name is missing.", fix: "Enter the name of the customer receiving the invoice." },
    de: { title: "Der Name des Kunden (Rechnungsempfängers) fehlt.", fix: "Tragen Sie den Firmen- oder Kundennamen des Empfängers ein." }
  },
  "BR-08": {
    en: { title: "The seller's (supplier's) postal address is missing.", fix: "Add the supplier's complete business address." },
    de: { title: "Die Postanschrift des Lieferanten fehlt.", fix: "Ergänzen Sie die vollständige Geschäftsadresse des Rechnungsstellers." }
  },
  "BR-09": {
    en: { title: "The seller's (supplier's) country code is missing.", fix: "Add the 2-letter country code to the supplier's address (e.g., DE)." },
    de: { title: "In der Anschrift des Lieferanten fehlt der Ländercode.", fix: "Ergänzen Sie das 2-stellige Länderkürzel des Lieferanten (z. B. DE)." }
  },
  "BR-10": {
    en: { title: "The buyer's (customer's) postal address is missing.", fix: "Add the customer's billing address." },
    de: { title: "Die Postanschrift des Kunden fehlt.", fix: "Ergänzen Sie die Rechnungsadresse des Kunden." }
  },
  "BR-11": {
    en: { title: "The buyer's (customer's) country code is missing.", fix: "Add the 2-letter country code to the customer's address (e.g., DE)." },
    de: { title: "In der Anschrift des Kunden fehlt der Ländercode.", fix: "Ergänzen Sie das 2-stellige Länderkürzel des Kunden (z. B. DE)." }
  },
  "BR-12": {
    en: { title: "The sum of all line item net amounts is missing from the totals.", fix: "Include the subtotal of all invoice lines before document discounts/charges." },
    de: { title: "In den Gesamtsummen fehlt die Summe der Positions-Nettobeträge.", fix: "Übermitteln Sie die Zwischensumme aller Rechnungspositionen." }
  },
  "BR-13": {
    en: { title: "The total net amount (excluding VAT) is missing.", fix: "Include the invoice total before VAT." },
    de: { title: "Der Netto-Gesamtbetrag (ohne Umsatzsteuer) fehlt.", fix: "Ergänzen Sie die gesamte Netto-Rechnungssumme." }
  },
  "BR-14": {
    en: { title: "The total gross amount (including VAT) is missing.", fix: "Include the invoice grand total with VAT." },
    de: { title: "Der Brutto-Gesamtbetrag (inkl. Umsatzsteuer) fehlt.", fix: "Ergänzen Sie die gesamte Brutto-Rechnungssumme." }
  },
  "BR-15": {
    en: { title: "The final amount due for payment is missing.", fix: "Include the payable amount (gross total minus any prepaid amount)." },
    de: { title: "Der fällige Zahlbetrag fehlt.", fix: "Ergänzen Sie den noch zu zahlenden Restbetrag." }
  },
  "BR-16": {
    en: { title: "The invoice has no line items.", fix: "Add at least one billed product or service line item." },
    de: { title: "Die Rechnung enthält keine Rechnungspositionen.", fix: "Fügen Sie mindestens eine abgerechnete Leistung oder Ware als Position hinzu." }
  },

  // ---- Core EN 16931 Calculation & VAT Rules ----
  "BR-CO-10": {
    en: { title: "Line item amounts do not add up to the invoice line subtotal.", fix: "Check the net amounts of each line item — there is likely a rounding difference or a missing line." },
    de: { title: "Die Summe der einzelnen Rechnungspositionen passt nicht zur Zwischensumme.", fix: "Prüfen Sie die Nettobeträge der Positionen auf Rundungsfehler oder fehlende Posten." }
  },
  "BR-CO-11": {
    en: { title: "Document-level discounts do not add up to the total discount amount.", fix: "Check the individual invoice discounts and their sum in your billing software." },
    de: { title: "Die Summe der Rabatte/Nachlässe auf Rechnungsebene stimmt nicht.", fix: "Prüfen Sie die einzelnen Abzüge und deren Gesamtsumme." }
  },
  "BR-CO-12": {
    en: { title: "Document-level surcharges do not add up to the total surcharge amount.", fix: "Check the individual invoice charges (e.g. shipping) and their sum." },
    de: { title: "Die Summe der Zuschläge auf Rechnungsebene stimmt nicht.", fix: "Prüfen Sie die einzelnen Zuschläge (z. B. Versandkosten) und deren Summe." }
  },
  "BR-CO-13": {
    en: { title: "The total net amount does not match (Line Subtotal − Discounts + Charges).", fix: "Recalculate the net invoice total in your billing software." },
    de: { title: "Der Netto-Gesamtbetrag stimmt rechnerisch nicht (Positionen − Rabatte + Zuschläge).", fix: "Prüfen Sie die Berechnung des Netto-Gesamtbetrags in Ihrer Rechnungssoftware." }
  },
  "BR-CO-14": {
    en: { title: "Total VAT does not match the sum of the VAT breakdown rows.", fix: "Check the VAT amounts per tax rate — this is often caused by rounding per line instead of per tax rate." },
    de: { title: "Die gesamte Umsatzsteuer passt nicht zur Summe der einzelnen Steuerzeilen.", fix: "Oft entsteht das durch Rundung pro Position statt pro Steuersatz — prüfen Sie die Steuerberechnung." }
  },
  "BR-CO-15": {
    en: { title: "Total gross amount does not equal (Net Total + Total VAT).", fix: "Check for a 1-cent rounding mismatch between net total, VAT total, and gross total." },
    de: { title: "Der Brutto-Gesamtbetrag ergibt nicht exakt Netto + Umsatzsteuer.", fix: "Prüfen Sie auf Cent-Rundungsdifferenzen zwischen Netto, Steuer und Brutto." }
  },
  "BR-CO-16": {
    en: { title: "The amount due for payment does not match (Gross Total − Paid Amount + Rounding).", fix: "Check the final payable balance against the gross total and any prepayments." },
    de: { title: "Der fällige Zahlbetrag stimmt nicht mit Brutto minus Vorauszahlungen überein.", fix: "Prüfen Sie den Zahlbetrag und eventuelle Anzahlungen." }
  },
  "BR-CO-17": {
    en: { title: "A VAT tax amount does not match (Taxable Base × VAT Rate %).", fix: "In EN 16931, VAT must be calculated from the total net base per tax rate, not rounded line by line." },
    de: { title: "Ein Umsatzsteuerbetrag stimmt nicht mit (Bemessungsgrundlage × Steuersatz) überein.", fix: "Die Steuer muss je Steuersatz aus der Netto-Gesamtbasis berechnet werden (nicht pro Position gerundet)." }
  },
  "BR-CO-25": {
    en: { title: "Neither a payment due date nor payment terms text is provided.", fix: "When the amount due is greater than 0, add either a due date or payment terms (e.g., 'Payable within 14 days')." },
    de: { title: "Es fehlen sowohl ein Fälligkeitsdatum als auch Zahlungsbedingungen.", fix: "Bei positivem Zahlbetrag muss entweder ein Fälligkeitsdatum oder ein Zahlungsziel (z. B. „Zahlbar innerhalb von 14 Tagen“) angegeben sein." }
  },
  "BR-CO-26": {
    en: { title: "The seller's (supplier's) VAT ID, tax number, or registration ID is missing.", fix: "Enter the supplier's VAT ID (USt-IdNr.) or legal identifier." },
    de: { title: "Es fehlt eine Steuer- oder Unternehmenskennung des Lieferanten.", fix: "Hinterlegen Sie die USt-IdNr. oder eine andere eindeutige Kennung des Lieferanten." }
  },
  "BR-S-08": {
    en: { title: "Standard VAT taxable base does not match the sum of the line items at that tax rate.", fix: "Check that all standard-rated items (e.g. 19% or 7%) and discounts add up cleanly to the taxable base in the VAT summary." },
    de: { title: "Die Netto-Bemessungsgrundlage für die normale Umsatzsteuer (z. B. 19 % / 7 %) passt nicht zur Summe der Positionen.", fix: "Prüfen Sie die Nettobeträge und Rabatte aller Positionen mit diesem Steuersatz." }
  },
  "BR-S-09": {
    en: { title: "Standard VAT amount is miscalculated for its taxable base and rate.", fix: "Recalculate VAT = Taxable Base × Rate % (rounded to 2 decimal places)." },
    de: { title: "Der berechnete Umsatzsteuerbetrag passt nicht zu Bemessungsgrundlage und Steuersatz.", fix: "Berechnen Sie den Steuerbetrag neu (Bemessungsgrundlage × Steuersatz, auf 2 Nachkommastellen gerundet)." }
  },
  "BR-E-10": {
    en: { title: "Tax-exempt invoice is missing the legal exemption reason.", fix: "Add a VAT exemption reason text or code (e.g., 'Kleinunternehmer gemäß § 19 UStG' or the applicable tax law paragraph)." },
    de: { title: "Bei steuerfreier Abrechnung fehlt der Grund für die Steuerbefreiung.", fix: "Geben Sie den Befreiungsgrund an (z. B. „Kleinunternehmer gemäß § 19 UStG“ oder den passenden Paragrafen)." }
  },
  "BR-AE-10": {
    en: { title: "Reverse-charge invoice is missing the required legal note.", fix: "Add a reverse-charge reason such as 'Steuerschuldnerschaft des Leistungsempfängers (§ 13b UStG) / Reverse Charge'." },
    de: { title: "Bei Reverse-Charge-Abrechnung fehlt der gesetzliche Hinweis.", fix: "Ergänzen Sie den Hinweis „Steuerschuldnerschaft des Leistungsempfängers (§ 13b UStG)“." }
  },
  "BR-Z-10": {
    en: { title: "Zero-rated VAT breakdown is inconsistent.", fix: "Verify that all 0% VAT line items match the zero-rated tax summary." },
    de: { title: "Die Angaben zur 0-%-Umsatzsteuer sind unvollständig oder widersprüchlich.", fix: "Prüfen Sie die Positionen und die Steuerzeile mit 0 % Steuersatz." }
  },
  "BR-IC-10": {
    en: { title: "Intra-EU tax-free delivery is missing the exemption note.", fix: "Add a reason such as 'Innergemeinschaftliche Lieferung (steuerfrei gemäß § 4 Nr. 1b UStG)' and ensure both seller and buyer VAT IDs are present." },
    de: { title: "Bei innergemeinschaftlicher Lieferung fehlt der Hinweis auf die Steuerbefreiung.", fix: "Ergänzen Sie „Steuerfreie innergemeinschaftliche Lieferung“ und prüfen Sie beide USt-IdNrn." }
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

// ---------- Friendly Rule Translations, Plain Sections & Clean XML Paths ----------
function cleanXPath(rawLoc) {
  if (!rawLoc) return "";
  const cleaned = rawLoc
    .replace(/\/?Q\{[^}]+\}/g, " → ")
    .replace(/^ → /, "")
    .replace(/\[\d+\]/g, "")
    .replace(/\/+/g, " → ");
  return cleaned.length > 160 ? "…" + cleaned.slice(-157) : cleaned;
}

function humanizeLocation(rawLoc) {
  if (!rawLoc) return "";
  const de = currentLang === "de";

  // Detect specific invoice line number if present (CII or UBL)
  const lineMatch =
    rawLoc.match(/IncludedSupplyChainTradeLineItem\[(\d+)\]/i) ||
    rawLoc.match(/(?:InvoiceLine|CreditNoteLine)\[(\d+)\]/i);
  if (lineMatch) {
    return de ? `Rechnungsposition #${lineMatch[1]}` : `Invoice Line #${lineMatch[1]}`;
  }

  const loc = rawLoc.toLowerCase();
  if (loc.includes("definedtradecontact") || (loc.includes("accountingsupplierparty") && loc.includes("contact"))) {
    return de ? "Ansprechpartner des Lieferanten" : "Seller (Supplier) Contact";
  }
  if (loc.includes("sellertradeparty") || loc.includes("accountingsupplierparty")) {
    return de ? "Angaben zum Lieferanten (Verkäufer)" : "Seller (Supplier) Details";
  }
  if (loc.includes("buyertradeparty") || loc.includes("accountingcustomerparty")) {
    return de ? "Angaben zum Kunden (Empfänger)" : "Buyer (Customer) Details";
  }
  if (loc.includes("shiptotradeparty") || loc.includes("delivery")) {
    return de ? "Lieferadresse / Lieferung" : "Delivery Details";
  }
  if (loc.includes("paymentmeans") || loc.includes("paymentterms") || loc.includes("financialaccount") || loc.includes("paymentmandate")) {
    return de ? "Zahlungsangaben & Bankverbindung" : "Payment & Bank Details";
  }
  if (loc.includes("applicabletradetax") || loc.includes("taxtotal") || loc.includes("taxsubtotal")) {
    return de ? "Umsatzsteuer-Aufschlüsselung" : "VAT / Tax Summary";
  }
  if (loc.includes("monetarysummation") || loc.includes("legalmonetarytotal")) {
    return de ? "Rechnungssummen (Netto / Steuer / Brutto)" : "Invoice Totals (Net / VAT / Gross)";
  }
  if (loc.includes("additionalreferenceddocument") || loc.includes("additionaldocumentreference") || loc.includes("attachment")) {
    return de ? "Eingebettete Anhänge / Belege" : "Embedded Attachments";
  }
  if (loc.includes("exchangeddocumentcontext") || loc.includes("customizationid") || loc.includes("profileid")) {
    return de ? "Dokument-Format & Profilkennung" : "Invoice Format / Profile Header";
  }
  if (loc.includes("exchangeddocument") || loc.includes("applicableheadertradeagreement")) {
    return de ? "Rechnungskopf & Grunddaten" : "Invoice Header Details";
  }
  if (loc.includes("applicableheadertradesettlement")) {
    return de ? "Abrechnung & Zahlungsdaten" : "Settlement & Payment Section";
  }
  return de ? "Rechnungsdokument (allgemein)" : "General Invoice Document";
}

function humanizeRawFallback(rawText, ruleId) {
  let clean = (rawText || "")
    .replace(/^\[[^\]]+\]\s*[-–—:]?\s*/, "")
    .replace(/\s+/g, " ")
    .trim();

  if (currentLang === "en") {
    // Make common EN 16931 technical terms crystal clear for non-XML users
    clean = clean
      .replace(/["']?Payment account identifier["']?\s*\(BT-84\)/gi, "Seller's IBAN (receiving bank account)")
      .replace(/["']?Debited account identifier["']?\s*\(BT-91\)/gi, "Customer's IBAN (debited bank account)")
      .replace(/["']?Buyer reference["']?\s*\(BT-10\)/gi, "Customer Reference / Leitweg-ID")
      .replace(/["']?Seller electronic address["']?\s*\(BT-34\)/gi, "Seller's electronic address (email or Peppol ID)")
      .replace(/["']?Buyer electronic address["']?\s*\(BT-49\)/gi, "Customer's electronic address (email or Peppol ID)")
      .replace(/\bPayee\b/g, "Seller (Payee)")
      .replace(/\bPayer\b/g, "Customer (Payer)")
      .replace(/\bSeller\b/g, "Seller (Supplier)")
      .replace(/\bBuyer\b/g, "Buyer (Customer)")
      .replace(/\s*\((?:BT|BG)-\d+(?:-\d+)?\)/g, "");
  } else {
    clean = clean
      .replace(/["']?Payment account identifier["']?\s*\(BT-84\)/gi, "IBAN des Lieferanten (Empfängerkonto)")
      .replace(/["']?Debited account identifier["']?\s*\(BT-91\)/gi, "IBAN des Kunden (Lastschriftkonto)")
      .replace(/["']?Buyer reference["']?\s*\(BT-10\)/gi, "Käuferreferenz / Leitweg-ID")
      .replace(/\s*\((?:BT|BG)-\d+(?:-\d+)?\)/g, "");
  }

  return clean || ruleId;
}

function formatFinding(item) {
  const ruleId = (item.id || "").toUpperCase();
  const mapped = RULE_MESSAGES[ruleId];
  const raw = (item.message || "").replace(/^\[[^\]]+\]\s*[-–—:]?\s*/, "").trim();
  const where = humanizeLocation(item.location);
  const cleanLoc = cleanXPath(item.location);

  if (mapped && mapped[currentLang]) {
    return {
      title: mapped[currentLang].title,
      fix: mapped[currentLang].fix,
      where,
      cleanLoc,
      raw
    };
  }

  const humanized = humanizeRawFallback(item.message, ruleId);
  return {
    title: humanized,
    fix: currentLang === "de" ? t().fallbackFixDe : t().fallbackFixEn,
    where,
    cleanLoc,
    raw
  };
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
        const info = formatFinding(item);
        const techParts = [];
        if (info.raw) {
          techParts.push(`<div class="tech-raw"><strong>${escapeHtml(t().officialRuleLabel)}</strong> ${escapeHtml(info.raw)}</div>`);
        }
        if (info.cleanLoc) {
          techParts.push(`<div><strong>${escapeHtml(t().xmlPathLabel)}</strong><code class="loc-code" title="${escapeHtml(item.location)}">${escapeHtml(info.cleanLoc)}</code></div>`);
        }
        const techHtml = techParts.length
          ? `<details class="tech-details"><summary>${escapeHtml(t().techDetailsToggle)}</summary><div class="tech-details-body">${techParts.join("")}</div></details>`
          : "";

        return `<tr>
          <td><span class="badge ${cls}">${escapeHtml(sevLabel)}</span></td>
          <td><strong>${escapeHtml(item.id)}</strong></td>
          <td>${escapeHtml(item.stage)}</td>
          <td>
            <div class="finding-title">${escapeHtml(info.title)}</div>
            ${info.fix ? `<div class="finding-fix"><strong>${escapeHtml(t().howToFixLabel)}</strong> ${escapeHtml(info.fix)}</div>` : ""}
            ${info.where ? `<div class="finding-meta-row"><span class="finding-where">📍 ${escapeHtml(info.where)}</span></div>` : ""}
            ${techHtml}
          </td>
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
