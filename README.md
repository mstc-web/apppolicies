# MS Tech Campus — Legal & Privacy Portal

A lightweight, static HTML5/CSS3/JavaScript website serving as the centralized legal documentation portal for applications and games published under **MS Tech Campus**.

## Folder Structure

```text
.
├── index.html
├── robots.txt
├── sitemap.xml
├── README.md
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       ├── logo.png
│       └── favicon.png
├── tuitionbook/
│   ├── privacy-policy.html
│   ├── deletion.html
│   └── terms.html
└── dot-drift/
    ├── privacy-policy.html
    ├── deletion.html
    └── terms.html
```

## Production Configuration

All production values are currently configured for **MS Tech Campus**:

- **Official Contact Email:** `mstechcampus@gmail.com`
- **Production Domain:** `https://mstc-web.github.io/apppolicies`
- **TuitionBook Effective & Last Updated Date:** `December 11, 2026`
- **TuitionBook Deletion Processing SLA:** `within 7 business days after verification`
- **Dot Drift Effective Date:** `December 3, 2026` (`deletion.html` & `terms.html`: `December 11, 2026`)

## Technical Details Verified from Source & Pending Review

### TuitionBook (`../apps/tuitionbook`)
- **Verified in code & dependencies (`pubspec.yaml`, `tuition_repository_firebase.dart`):**
  - Flutter app using `firebase_core`, `firebase_auth`, `google_sign_in`, `cloud_firestore`, `flutter_riverpod`, `shared_preferences`, `pdf`, `printing`, `share_plus`, `url_launcher`.
  - Firestore collections: `teachers`, `students`, `batches`, `student_notes`, `fee_records`, `fee_transactions`, `attendance`.
  - Google AdMob (`google_mobile_ads`) is integrated for advertising (disclosed in `tuitionbook/privacy-policy.html`).
  - No automated in-app account deletion feature exists in `tuition_repository_firebase.dart` (only `signOut`, `deleteStudent` with soft-delete option, `deleteBatch`, and `deleteNote`).
- **Needs confirmation before publication:**
  - Confirm manual verification/deletion SLA for requests sent to `mstechcampus@gmail.com`.
  - Whether any iOS `Info.plist` permissions or future SDKs are added prior to release.
  - Legal review for jurisdiction-specific requirements (e.g., GDPR, COPPA, DPDP, CCPA) if applicable.

### Dot Drift (`../games/dot_drift`)
- **Verified in code & dependencies (`pubspec.yaml`, `AndroidManifest.xml`, `storage_service.dart`):**
  - Offline Flutter game using `flame`, `shared_preferences`, and `audioplayers`.
  - Google AdMob (`google_mobile_ads`) is integrated for advertising (disclosed in `dot-drift/privacy-policy.html`, along with `INTERNET`, `ACCESS_NETWORK_STATE`, and `AD_ID` permissions).
  - `StorageService` stores scores, lifetime stats, daily challenge streaks, shard counts, achievements, mission/tutorial state, and audio/haptics/theme/control preferences locally via `SharedPreferences`.
- **Needs confirmation before publication:**
  - Effective/last-updated dates and canonical domain.
  - Confirmation that no ad/analytics SDKs are added before store submission.

## Configuring Developer Details

Open `assets/js/main.js` and edit the `SITE_CONFIG` object at the top of the file:

```js
var SITE_CONFIG = {
  brandName: "MS Tech Campus",
  developerName: "MS Tech Campus",
  contactEmail: "mstechcampus@gmail.com",
  domain: "https://mstc-web.github.io/apppolicies",
  effectiveDate: "December 11, 2026",
  lastUpdatedDate: "December 11, 2026"
};
```

> **Note:** Essential legal text is written directly in each HTML document so that every page remains 100% readable even when JavaScript is disabled.

## How to Add a New Application

1. Create a new lowercase folder at the project root (for example, `my-new-app/`).
2. Copy the HTML structure from `tuitionbook/` or `dot-drift/` into `my-new-app/privacy-policy.html`, `my-new-app/deletion.html`, and `my-new-app/terms.html`.
3. Update the page `<title>`, `<meta name="description">`, canonical URL, breadcrumbs, Table of Contents, and legal sections to accurately match the new app's actual SDKs, permissions, and data practices.
4. Add a new `<article class="app-card">` block inside the `.app-grid` in `index.html`.
5. Add the new page URLs to `sitemap.xml`.

## Deploying to Static Hosting

Because this project uses relative paths (`assets/...` on `index.html` and `../assets/...` on app pages) with zero build tools or backend dependencies, you can deploy the root folder directly to any static host:

- **GitHub Pages:** Push to a repository and enable GitHub Pages from the `main` branch root.
- **Cloudflare Pages / Netlify / Vercel:** Connect the repository with no build command and publish directory set to `.` (root).
- **Any web server (Nginx / Apache / S3):** Upload all files preserving the directory structure.

