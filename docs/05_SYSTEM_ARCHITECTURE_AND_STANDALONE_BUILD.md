# QIT Scanner system architecture and standalone/desktop build

This document describes the implementation loaded by `index.html`, the HTML bundle generated from that loader, and the Windows WebView2 host. Script order in `index.html` and actual build scripts are the executable sources of truth.

## Runtime layout

`index.html` loads offline vendor assets, CSS, then classic scripts in a dependency order. Every application module is an ES5-compatible IIFE that attaches its service or view to `window.QIT`. `src/core/namespace.js` creates the namespace and Event Bus; `src/core/dom.js` routes declarative `data-qit-*` actions. CSP disables inline handlers. The app contains no ES module loader, local-file `fetch`, CDN, or network request.

| Layer | Primary files | Responsibility |
|---|---|---|
| Entry and shell | `index.html`, `src/core/namespace.js`, `src/core/dom.js`, `src/core/actions.js`, `src/app.js`, `src/boot.js` | App shell, single namespace, delegated UI actions, view refresh/reset, startup listeners |
| Configuration and UI | `src/core/config.js`, `i18n.js`, `theme.js`, `audio.js`, `toast.js`, `dialog.js`, `tabs.js`, `status.js`, `scanner-input.js`, `shortcuts.js`, `icons.js`, `host.js` | Legacy `qit_v2_*` settings, four languages, display/audio/status, focus guard, keyboard palette, native bridge |
| Data and quality | `src/data/store.js`, `parser.js`, `matcher.js`, `stats*.js`, `import.js`, `persist.js`, `smart-scan.js`, `file-selection.js`, `demo.js`, `src/worker/*` | Klippel import, folder/drop selection, lookups, quality metrics, worker/fallback, IndexedDB and `.qitwork` |
| Components and workspaces | `src/components/*`, `src/tabs/*` | Virtualized tables, ECharts wrapper, DUT inspector, camera dock, scan, audit model/import/UI, quality analysis, parametric Cpk, file manager, Auto-Watch, settings |
| Reports | `src/report/export-excel.js`, `export-html.js`, `export-image.js`, `download.js` | Excel/CSV reports, escaped standalone HTML reports, PNG serialization, native/browser downloads |
| Offline distribution | `build-bundle.js`, `host/build.js`, `host/src/*` | Standalone HTML and C# 5/WebView2 Windows executable |

Source JavaScript modules stay at or below 800 lines and are checked with Acorn's ES5 grammar. Babel-generated regenerator helpers are intentionally scoped inside their IIFEs; worker factories are serialized with `Function.prototype.toString()` and need self-contained factory closures.

## File import, worker, and state

The parser detects Tab, Comma, Semicolon, or Pipe delimiters and discovers the header/schema in each log. A parse job runs the same factories in a Blob URL Worker; progress events reach the UI while the file is parsed off-thread. If Worker creation is blocked, the matching factory implementation runs asynchronously on the UI thread as the safe fallback. Import adopts complete parse results rather than exposing partial records.

The central store keeps `loadedFilesMap`, the measurement timeline, clean-ID/serial/model maps, metric/error indexes, audit groups, live scan history, and derived analysis. Barcode lookup checks normalized full identity and pure serial indexes first, then applies the configured flexible matching fallback. All tabs rebuild from the shared data and selection state.

IndexedDB through localForage stores an automatic workspace snapshot. Versioned `.qitwork` serialization preserves Dates, Maps, Sets, configuration, data, audit state, theme, and language. Restore validates the full supported shape before replacing active state. `localStorage` compatibility retains the existing `qit_v2_*` settings and history keys.

## Auto-Watch

The Files workspace has a Summary-only-by-default directory monitor. In Chrome/Edge, it traverses File System Access directory handles and reads `.log`, `.txt`, and `.csv` file slices by byte offset. It holds incomplete trailing lines until a newline arrives, appends new records through the worker parser, and rereads rotated/truncated or changed files. A stable source identity prevents same-named logs from colliding; station enablement and active-file filtering survive reparse. Stop clears timers and ignores work from previous generations while leaving already imported data intact.

The desktop provider gets a directory path only after `FolderBrowserDialog` returns a user selection. C# `FileSystemWatcher` coalesces filesystem events before notifying the web UI. Each read accepts a relative path and byte offset; the bridge verifies that the resolved file stays inside the selected root, rejects linked paths, and only permits log extensions. Browser permission errors request a folder reselection in the visible status panel.

## Responsive shell and tables

Fakt Scientific Engineering Design System v3 tokens live in `css/tokens.css`. The app defaults to light, supports neutral charcoal dark mode, one accent token, fixed status colors and CVD-safe chart slots, and shared `--hit: 28px` minimum controls. The desktop shell has a thin header, collapsible/compact left navigation rail, scrollable work pane, and 24px status bar. At widths at or below 1280px, the rail compacts; secondary header labels change to icon controls with accessible titles at or below 1440px to preserve the full Foster lockup after fonts load.

`src/components/virtual-table.js` renders a viewport plus overscan and measures expanded row groups. It is used by scan FIFO history, the grouped multi-audit table, and the multi-run matrix. The Chrome benchmark loads 50,000 rows for each and asserts that only a small visible window is placed in the DOM and the last row/search results remain reachable.

ECharts and Lucide are local offline scripts. `src/components/chart-wrap.js` supplies theme tokens, resizing, accessible tooltip configuration, zoom, and PNG export. Hidden panes defer chart initialization until visible.

## Standalone HTML

Run `npm run build` (`node build-bundle.js`) from the repository root. The bundler follows the CSS links and classic script tags in `index.html`, embeds stylesheet contents and local WOFF2 font data, embeds ordered vendor/application JavaScript, escapes HTML closing-script boundaries, and writes matching CSP SHA-256 script hashes to `scanner-v2-standalone.html`. Both output and source pages run directly over `file://` without network access. The generated standalone is committed after the acceptance build passes.

## Windows WebView2 executable

Run `npm run build:exe` from Windows. `host/build.js` rebuilds the standalone page, gzip-compresses and hashes it, adds the WebView2 Core/WinForms assemblies, native loader, redistribution notice, and application notices as named resources, then compiles `host/src/*.cs` using Windows Framework `csc.exe`, C# 5, x86. This produces `host/QIT-Scanner.exe`; `.gitignore` excludes it so binaries never enter Git. The exact WebView2 SDK files are checked in under `host/lib/` for reproducible offline compilation; their redistribution notice is embedded in the executable.

At startup, the host verifies and extracts the standalone page and versioned x86 loader to the per-user QIT data directory, creates a WebView2 profile, and navigates to the local extracted HTML. There is no hosted origin or external navigation. Native Open/Save, Workspace Open/Save, watcher selection/read, and download Save use explicit bridge methods on `IQitHost`; browser developer tools remain off unless `--dev` is supplied.

Commands supported by the host:

- `--chay`: start directly without installation prompt; accepts a `.qitwork` path.
- `--dev`: enable WebView2 developer tools and browser accelerator keys.
- `--cai-dat`: per-user install, desktop/Start Menu shortcuts, and `.qitwork` file association.
- `--go`: remove this app's registration and shortcuts; preserve the user workspace/profile directory.
- `--kiem-tra [report.json]`: hidden real-WebView2 smoke run that imports a watched test log, tests a native append, workspace restore, and all five tabs. `QIT_TEST_DATA` scopes its profile for the test runner.

Windows needs Microsoft Edge WebView2 Runtime. `node tools/check-exe.js` builds the exe, copies identical bytes into an isolated local temp folder (so the installed CLR does not treat a relay worktree as a remote assembly), runs the native smoke and removes its test profile. The smoke validates the executable but deliberately does not mutate the current user's installation, shortcuts, registry association, or production data.

## Acceptance commands

`npm test` runs the nine existing business/engine suites using their deterministic fixture fallback when external historical logs are absent. `npm run test:all` runs the aggregate sequential release gates:

1. Rebuild the standalone and verify ES5 IIFEs, size limit, CSP, and delegated controls.
2. Run all nine engine suites and the Chrome language-key completeness checks for VI/EN/JA/ZH.
3. Render malicious log IDs and open generated audit/matrix/KPI reports in Chrome to prove payloads remain inert.
4. Traverse the five workspaces, settings, command palette, scan verdicts, audit-only mode, live charts/PNG, dead action routes, and export artifacts.
5. Check 1366×768, 1920×1080, 1097×617, and 1280×720 in light/dark for clipped shell/header, >=28px controls, modal bounds, and Foster lockup.
   The visual regression gate also checks active PASS/FAIL/DUP/NOT_FOUND across four languages, 4.5:1 metadata/button contrast, the complete Foster tagline, and hidden history/inspector in Shop-Floor mode. Language changes redraw the current verdict without creating a new scan.
6. Parse 50,000 rows in a Blob Worker while checking UI heartbeats/progress and worker/fallback parity; render/scroll/search 50,000 virtual scan, audit, and matrix rows.
7. Check recursive Auto-Watch append/rotation/retry behavior in both `file://` builds and compile/boot the real C# host.

Chrome checks use the installed Windows Chrome binary. The WebView2 smoke needs the Windows WebView2 Runtime and the Framework C# compiler. Test output and generated screenshots live in ignored `.test-output/`.
