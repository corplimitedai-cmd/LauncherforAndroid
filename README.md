# ScorpioLauncher — iOS 26 Liquid Glass Android Car Launcher

A lightweight, smooth Android car head-unit launcher built for **Mahindra Scorpio-N and ALL cars** whose infotainment display or CarPlay AI box supports installing Android APKs — styled with **Apple iOS 26 Liquid Glass**, **Pure-Analog Apple Watch StandBy timepieces**, and a **Swipe-Down iPhone Control Center**.

- **Live Website & Free APK Download:** https://corplimitedai-cmd.github.io/LauncherforAndroid/
- **Get Pro APK on Topmate (₹299 One-Time):** https://topmate.io/companylimited
- **Pro Features & Pricing:** https://corplimitedai-cmd.github.io/LauncherforAndroid/#pro
- **Interactive Head-Unit Simulator:** https://corplimitedai-cmd.github.io/LauncherforAndroid/preview.html
- **Direct Latest Free APK:** https://corplimitedai-cmd.github.io/LauncherforAndroid/downloads/ScorpioLauncher-latest.apk
- **Contact Email:** corplimitedai@gmail.com

## Free vs Pro Editions
ScorpioLauncher ships as two Gradle product flavors (`free` and `pro`) from a single codebase:

| Feature | Free Edition (`com.scorpio.launcher`) | Pro Edition (`com.scorpio.launcher.pro`) |
| --- | --- | --- |
| Universal All-Car APK Support | Included | Included |
| Swipe-Down iPhone Control Center | Included | Included |
| One-Tap CarPlay / DiPlay Launch | Included | Included |
| Live iOS Weather (No GPS Needed) | Included | Included |
| Pure-Analog Watch Dials | `Apple Meridian` | All 3 (`Apple Meridian`, `Luxury Chrono`, `Solar Minimal`) |
| Liquid Glass Themes | 2 (`iOS Obsidian`, `Daylight Silver`) | All 5 (+ `Titanium Gold`, `Midnight Blue`, `Emerald Glass`) |
| Custom Car Name / Monogram on Dial | Preset badges | **Any Car Name** (e.g., `THAR ROXX`, `CRETA`, `FORTUNER`, `XUV700`) |
| Distribution | Public on GitHub Pages (`docs/downloads/`) | Private Pro ZIP (`release_pro/`, delivered via Topmate — ₹299) |

## Build Both APKs (Free Public + Pro Private)
```sh
./gradlew :app:publishWebsiteAssets
```
This builds and outputs:
- **Public Free APK** → `docs/downloads/ScorpioLauncher-v1.0.0.apk` & `docs/downloads/ScorpioLauncher-latest.apk` (committed to GitHub Pages)
- **Private Pro APK** → `release_pro/ScorpioLauncher-Pro-v1.0.0.apk` (automatically **gitignored** so it is never leaked publicly)
- **Private Topmate Delivery ZIP** → `release_pro/ScorpioLauncher-Pro-v1.0.0.zip` (automatically **gitignored** — bundles `ScorpioLauncher-Pro-v1.0.0.apk` + `INSTALL_README.txt` for instant digital delivery on **Topmate**)

## Topmate Pro Storefront
- **Live Storefront:** https://topmate.io/companylimited (accepts UPI, Indian cards, and international cards — instant download of `ScorpioLauncher-Pro-v1.0.0.zip`).
- Checkout links are configured in `docs/index.html` under `const CHECKOUT_LINKS = { ... }` (can be switched to a direct Topmate product URL anytime).
- Email support fallback (`corplimitedai@gmail.com`) is also available for order help or manual download links.

## Push to GitHub & Enable GitHub Pages
```sh
cd /Users/saadmansuri/AndroidStudioProjects/Carplay/ScorpioLauncher
git init
git add .
git commit -m "Release ScorpioLauncher v1.0.0 Free + Pro Topmate storefront"
git branch -M main
git remote add origin https://github.com/corplimitedai-cmd/LauncherforAndroid.git
git push -u origin main
```

Then in GitHub (**Settings → Pages**):
- **Source:** `Deploy from a branch`
- **Branch:** `main` → Folder: **`/docs`** → **Save**

## Speed Up Google Search Indexing
Once live, submit `https://corplimitedai-cmd.github.io/LauncherforAndroid/sitemap.xml` in **Google Search Console** so Google indexes the website and APK download quickly.

## Contact & Support
Questions, order help, custom car themes, or support: **corplimitedai@gmail.com** or open an issue on [GitHub](https://github.com/corplimitedai-cmd/LauncherforAndroid/issues).
# LauncherforAndroid
# LauncherforAndroid
