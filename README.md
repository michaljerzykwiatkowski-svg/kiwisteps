# KiwiSteps – iOS & Android app

Native app shell (Capacitor 9) for **KiwiSteps**, ready to build for the Apple App Store and Google Play.

| | |
|---|---|
| App name | KiwiSteps |
| App ID (bundle ID / package name) | `com.kiwisteps.app` (permanent after the first store upload; change it in `capacitor.config.ts`, `android/app/build.gradle` and the Xcode target *before* that if you want another) |
| Loads | https://kiwisteps.lovable.app |
| Version | 1.0 (build 1) |

## How it works

The KiwiSteps web app (Lovable / TanStack Start) renders on a server and uses server functions for payments, AI drafts, admin tools and account deletion, so it can't be packaged as offline files. This app opens the live site inside a native window:

- **Web changes go live in the app straight away.** Publish in Lovable and both apps show the new version. You only need a new store build when native settings change (icons, permissions, version).
- **Offline:** without a connection the app shows `www/offline.html` and reloads by itself when the connection returns.
- **Links:** pages on `kiwisteps.lovable.app` stay inside the app. Every other link opens in the phone's browser. Email links (confirm sign-up, password reset) open in the browser; after that, people return to the app and sign in.
- **Detecting the app:** the app adds `KiwiStepsApp/1.0` to its user agent, and `window.Capacitor` is present, so `isNativeApp()` in the web project already returns `true`. That's why web push settings are hidden in the app.
- Icons and splash screens are generated from `assets/kiwi-bird-source.png` by `npm run assets`.

## Project layout

```
capacitor.config.ts     app ID, name, live URL, splash and inset settings
www/                    offline page and fallback (copied into both apps)
assets/                 icon and splash sources
scripts/                builds icon sources from the kiwi bird
android/                Android Studio project
ios/                    Xcode project
```

---

## ⚠️ Read before submitting: payments

KiwiSteps sells its NZ$2/year plan through **Paddle**. Apple (guideline 3.1.1) and Google Play (Payments policy) require their **own in-app billing** for digital subscriptions bought inside an app. If the Paddle checkout or upgrade buttons are visible in the app, **expect rejection**.

Until store billing is added, ask Lovable to hide buying in the app:

> When `isNativeApp()` from `src/lib/native-app.ts` returns true, hide every upgrade / buy / Paddle checkout button and price prompt, and don't mention buying elsewhere. Locked paid features should show "Not available in this version" without a link to purchase. People who already have a plan (or the super account) keep full access as now.

Apple allows people to use a plan they bought on the website, as long as the app doesn't point them to it (outside the US storefront rules).

## Other review notes

- **Apple 4.2 (minimum functionality):** Apple sometimes rejects apps that are "just a website". KiwiSteps is in a better position than most because it has accounts, saved data, uploads, reminders and in-app account deletion. Use a native-looking UI in screenshots and give reviewers a demo account. Adding native push notifications later strengthens the case.
- **Demo account:** both stores need a working sign-in for reviewers. Create a dedicated test account with a visa and a trip saved, and put its details in the review notes.
- **Account deletion:** already in Settings (required by both stores). Google Play also requires a **web link** where people can request deletion. Use `https://kiwisteps.lovable.app/settings`, which works after signing in in a browser.
- **Privacy policy URL:** `https://kiwisteps.lovable.app/privacy`
- **iPhone only:** the iOS target is set to iPhone, portrait only, so you only need iPhone screenshots. The app still runs on iPads in iPhone mode.
- **Export compliance:** `ITSAppUsesNonExemptEncryption = NO` is set (HTTPS only).

---

## Android → Google Play

**You need:** [Android Studio](https://developer.android.com/studio) (includes Java) and a [Google Play Console](https://play.google.com/console) account (one-time US$25).

1. Install and sync:
   ```powershell
   npm install
   npx cap sync android
   ```
2. Create an **upload key**, once. Keep the file and passwords safe: you need them for every update. Run it from the `android` folder:
   ```powershell
   keytool -genkey -v -keystore kiwisteps-upload.jks -keyalg RSA -keysize 2048 -validity 10000 -alias upload
   ```
   Then create `android/keystore.properties` (git ignores it):
   ```
   storeFile=../kiwisteps-upload.jks
   storePassword=YOUR_STORE_PASSWORD
   keyAlias=upload
   keyPassword=YOUR_KEY_PASSWORD
   ```
   Note: `storeFile` is relative to `android/app`, so `../kiwisteps-upload.jks` means `android/kiwisteps-upload.jks`.
3. Build the release bundle: `npx cap open android`, then **Build → Generate Signed App Bundle**, or:
   ```powershell
   npm run bundle:android
   ```
   Output: `android/app/build/outputs/bundle/release/app-release.aab`
4. In Play Console: **Create app** → fill in the store listing (icon 512×512 from `assets/icon-only.png` resized, feature graphic 1024×500, at least 2 phone screenshots) → **App content** (privacy policy, data safety, ads: no, content rating, target audience 18+, account deletion URL) → upload the `.aab`.
   - New personal developer accounts must run a **closed test with at least 12 testers for 14 days** before they can publish to production.
5. For every update, raise `versionCode` (and `versionName`) in `android/app/build.gradle`.

## iOS → App Store

**You need:** a Mac with the current Xcode, and an [Apple Developer Program](https://developer.apple.com/programs/) membership (US$99/year).

1. On the Mac:
   ```bash
   npm install
   npx cap sync ios
   npx cap open ios
   ```
   (`cap sync ios` must run on the Mac. Windows can't create the Swift package links, so the iOS package list is only complete after this step.)
2. In Xcode, select the **App** target → **Signing & Capabilities** → choose your Team (bundle ID `com.kiwisteps.app`).
3. In [App Store Connect](https://appstoreconnect.apple.com), create the app with the same bundle ID.
4. In Xcode: choose **Any iOS Device** → **Product → Archive** → **Distribute App → App Store Connect**.
5. In App Store Connect, add screenshots (6.9" iPhone), description, keywords, support URL, privacy policy URL, the App Privacy answers (email, name, photos, travel data; linked to the user; not used for tracking, unless the Meta pixel runs in the app), the demo account, then **Submit for Review**. TestFlight is available as soon as the build has processed.
6. For every update, raise **Version** / **Build** in the App target's General tab.

## Useful commands

| Command | What it does |
|---|---|
| `npm run sync` | Copies `www` and config into both native projects |
| `npm run assets` | Regenerates every icon and splash from the kiwi bird |
| `npm run android` / `npm run ios` | Opens Android Studio / Xcode |
| `npm run bundle:android` | Builds the signed Play Store bundle (Windows) |

## Later ideas

- Apple / Google in-app purchase for the yearly plan (e.g. RevenueCat), mapped onto the existing `apply_subscription_event` flow.
- Native push notifications (Firebase Cloud Messaging for Android + APNs for iOS) to replace web push inside the app.
- Universal Links / App Links so email links open the app directly.
