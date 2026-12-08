# QIT Scanner

QIT Scanner reads Klippel QC Summary logs, checks scanned barcodes against test results, reconciles shipment groups, and analyzes yield and measurement capability. The product runs offline as a browser app or one standalone HTML file. A Windows WebView2 executable adds native folder monitoring and file dialogs.

## Start

Open `index.html` in current Google Chrome or Microsoft Edge. No server, install step, CDN, or internet connection is needed. Load `.log`, `.txt`, or `.csv` files, or select **Files & Stations → Auto-Watch → Choose folder**. Auto-Watch imports complete newline-terminated log rows and checks the selected tree every two seconds; the desktop host also sends `FileSystemWatcher` change events. Stopping a watcher keeps imported data in the current workspace.

The **Mẫu Demo** button loads deterministic, multi-station Klippel data for exploration. The app supports Vietnamese, English, Japanese, and Chinese, light/dark display, and Shop-Floor mode (`Alt+S`). Workspaces can be saved to `.qitwork`; browser builds also keep an IndexedDB snapshot.

To build the single-file web app:

```powershell
npm ci
npm run build
```

Open `scanner-v2-standalone.html` directly. It embeds the ordered source scripts, styles, and local fonts and applies CSP script hashes.

## Windows desktop host

On Windows with .NET Framework 4 C# compiler and Microsoft Edge WebView2 Runtime:

```powershell
npm run build:exe
```

This produces `host/QIT-Scanner.exe`, a C# 5, 32-bit WebView2 host with the standalone interface and WebView2 SDK libraries embedded. The exe is a local build output and is intentionally ignored by Git. `--cai-dat` installs per-user shortcuts and `.qitwork` association, `--go` removes those entries, `--chay` starts directly, and `--dev` enables WebView developer tools. Native watch file reads are scoped to a folder explicitly selected by the user. Native workspace Open/Save and download Save dialogs provide Windows file dialogs.

`npm run test:all` builds the HTML and exe, then runs the product acceptance checks, including a real local WebView2 boot, a native watch append, and all five tabs. This smoke uses an isolated temporary profile. Install/uninstall actions are not part of the smoke.

## Product architecture

- `index.html` is the ordered classic-script loader. Scripts are ES5 IIFEs under `window.QIT`; there are no ES modules, external fetches, CDNs, or inline event handlers.
- `src/data/parser.js` contains the Klippel schema/delimiter and record parser. `src/worker/` serializes the same factories into a Blob Worker, with a synchronous safe fallback. The source log format and four delimiter types are described in [docs/01_LOG_FILE_ANATOMY.md](docs/01_LOG_FILE_ANATOMY.md).
- `src/data/store.js`, `src/data/import.js`, `src/data/stats*.js`, `src/data/matcher.js`, and `src/data/persist.js` own records, indexing, analytics, barcode matching, and `.qitwork` persistence. Separate timeline, benchmark, and capability modules keep calculation ownership explicit.
- `src/core/` separates theme, audio/voice, toast, dialogs, tabs, status, scanner input/focus guard, and keyboard commands. `src/app.js` coordinates view refresh/reset and `src/boot.js` wires startup listeners.
- `src/tabs/` and `src/components/` implement the scan, multi-group audit, analysis, parametric, and files workspaces. The shared native-table virtualizer bounds scan, audit, and multi-run matrix DOM rows.
- `src/tabs/audit-model.js` owns group and scan rules; `audit-import.js` owns target loading; `audit-ui.js` owns the audit controls and rendering. The DUT inspector and 2D camera are shared components. `src/report/` owns Excel/CSV, HTML, PNG, and file downloads.
- `src/data/watch.js` keeps byte offsets and parses only newly appended complete lines. `src/core/host.js` is an optional native bridge. The C# host never grants arbitrary filesystem paths: file reads stay under the directory picked for the active watch.
- `build-bundle.js` consumes the asset/script order from `index.html`. `host/build.js` builds the standalone bundle and embeds it with the offline WebView2 libraries.

The implementation and release checks are described in [docs/05_SYSTEM_ARCHITECTURE_AND_STANDALONE_BUILD.md](docs/05_SYSTEM_ARCHITECTURE_AND_STANDALONE_BUILD.md). Other references cover the [Klippel log format](docs/01_LOG_FILE_ANATOMY.md), [metrics](docs/02_KLIPPEL_TASKS_AND_METRICS_DICTIONARY.md), [quality calculations](docs/03_MATHEMATICAL_AND_QUALITY_ALGORITHMS.md), and [barcode matching](docs/04_BARCODE_MATCHER_AND_CLEANING_SPEC.md).

## Verification

```powershell
npm test                 # nine deterministic engine/business suites
node tools/check-architecture.js
node tools/check-i18n-chrome.js
node tools/check-xss.js
node tools/check-nut-chet-chrome.js
node tools/check-layout-chrome.js
node tools/check-visual-chrome.js
node tools/check-perf-chrome.js
node tools/check-watch-chrome.js
node tools/check-exe.js
npm run test:all          # all gates in sequence
```

Chrome-based checks use the installed Windows Chrome executable and test `file://` pages. The acceptance set checks both the regular and standalone browser builds; the .NET smoke separately exercises the actual host executable.

## Licensing

The source project is MIT licensed. Bundled runtime component attributions and full license texts are in [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt); the WebView2 redistribution notice is also embedded in the desktop exe. Foster Electric branding retains its separate ownership.
