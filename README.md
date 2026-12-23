# KlarXML Browser-Local E-Invoice Validator

A 100% private, zero-upload XRechnung (CII & UBL 2.1) and ZUGFeRD / Factur-X PDF validator that embeds cleanly into your **WordPress (Hostinger)** website at **€0/month**.

## Quick Setup (No Coding Needed)

### Step 1 — Set Your Contact / Demo Button Link
Open `app.js` and replace line 5 (`ctaUrl`) with your real WordPress contact or demo page URL:
```js
ctaUrl: "https://your-domain.de/kontakt",
```

### Step 2 — Upload to a New Public GitHub Repository
1. Go to GitHub and create a new **Public** repository named `klarxml-web-validator`.
2. Push or upload all files from this folder (including `.github/workflows/deploy-pages.yml`) into the `main` branch.

### Step 3 — Turn On GitHub Pages (Automatic Build)
1. In your GitHub repo, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab, select **Deploy KlarXML Web Validator (GitHub Pages)**, and click **Run workflow** (or push any commit).
4. In ~60 seconds, GitHub automatically downloads the official KoSIT XRechnung 3.0 rules, compiles them for browsers, and publishes your live link:
   `https://<your-github-username>.github.io/klarxml-web-validator/`

### Step 4 — Embed Inside Your Hostinger WordPress Site
1. In WordPress Admin, open **Pages → Add New** (e.g., *Kostenloser XRechnung Prüfer*).
2. Add a **Custom HTML** block (or **HTML** widget in Elementor) and paste:
```html
<iframe
  src="https://siddharth-oak.github.io/klarxml-web-validator/"
  title="KlarXML XRechnung & ZUGFeRD Validator"
  style="width: 100%; min-height: 820px; border: none; border-radius: 14px;"
  loading="lazy">
</iframe>
```
3. Click **Publish**. If you use Hostinger's **LiteSpeed Cache**, click **Purge All** in the top bar.

## Updating Rules When XRechnung Updates
Whenever KoSIT publishes a new rulebook (e.g., XRechnung 3.x / 4.0 updates), just open your repo's **Actions** tab and click **Run workflow**. Your live WordPress page updates automatically—zero WordPress edits needed.
