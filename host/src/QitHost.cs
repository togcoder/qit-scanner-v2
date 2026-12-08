using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly: AssemblyTitle("QIT Scanner")]
[assembly: AssemblyProduct("QIT Scanner")]
[assembly: AssemblyCompany("QIT")]
[assembly: AssemblyVersion("3.0.0.0")]
[assembly: AssemblyFileVersion("3.0.0.0")]

internal static class Program
{
    internal static readonly JavaScriptSerializer Json = new JavaScriptSerializer { MaxJsonLength = int.MaxValue };
    internal static string DataDirectory;
    internal static string UiPath;
    internal static string LoaderDirectory;
    internal static bool Quiet;
    internal static string Executable { get { return Assembly.GetExecutingAssembly().Location; } }
    [STAThread]
    private static int Main(string[] args)
    {
        AppDomain.CurrentDomain.AssemblyResolve += delegate(object sender, ResolveEventArgs e) {
            byte[] resource = Resource("lib/" + new AssemblyName(e.Name).Name + ".dll");
            return resource == null ? null : Assembly.Load(resource);
        };
        return Run(args);
    }
    internal static byte[] Resource(string name)
    {
        using (Stream stream = Assembly.GetExecutingAssembly().GetManifestResourceStream(name)) {
            if (stream == null) return null;
            using (MemoryStream memory = new MemoryStream()) { stream.CopyTo(memory); return memory.ToArray(); }
        }
    }
    internal static string Hash(byte[] bytes)
    {
        using (SHA256 hash = SHA256.Create()) { return BitConverter.ToString(hash.ComputeHash(bytes)).Replace("-", "").ToLowerInvariant(); }
    }
    internal static void WriteBytes(string path, byte[] bytes)
    {
        Directory.CreateDirectory(Path.GetDirectoryName(path));
        if (File.Exists(path) && Hash(File.ReadAllBytes(path)) == Hash(bytes)) return;
        string temporary = path + "." + Guid.NewGuid().ToString("N") + ".tmp";
        try {
            File.WriteAllBytes(temporary, bytes);
            if (File.Exists(path)) File.Replace(temporary, path, null);
            else File.Move(temporary, path);
        } finally { if (File.Exists(temporary)) File.Delete(temporary); }
    }
    [DllImport("user32.dll")] private static extern bool SetProcessDpiAwarenessContext(IntPtr value);
    [DllImport("user32.dll")] private static extern bool SetProcessDPIAware();
    [MethodImpl(MethodImplOptions.NoInlining)]
    private static int Run(string[] args)
    {
        List<string> options = new List<string>(args);
        Quiet = options.Contains("--yen") || options.Contains("--kiem-tra");
        try {
            string testData = Environment.GetEnvironmentVariable("QIT_TEST_DATA");
            DataDirectory = Path.GetFullPath(!string.IsNullOrEmpty(testData) && options.Contains("--kiem-tra") ? testData :
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "QIT-Scanner"));
            Directory.CreateDirectory(DataDirectory);
            if (options.Contains("--cai-dat")) return Installation.Install();
            if (options.Contains("--go")) return Installation.Uninstall();
            foreach (string option in args) {
                if (option.StartsWith("--") && !new List<string> { "--chay", "--dev", "--yen", "--kiem-tra" }.Contains(option)) throw new ArgumentException("Unknown option: " + option);
            }
            byte[] packed = Resource("ui.gz"), ui;
            using (GZipStream gzip = new GZipStream(new MemoryStream(packed), CompressionMode.Decompress))
            using (MemoryStream memory = new MemoryStream()) { gzip.CopyTo(memory); ui = memory.ToArray(); }
            Dictionary<string, object> manifest = Json.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(Resource("build.json")));
            if (Hash(ui) != (string)manifest["uiSha256"]) throw new InvalidDataException("Embedded UI checksum mismatch");
            UiPath = Path.Combine(DataDirectory, "ui", "scanner.html");
            WriteBytes(UiPath, ui);
            byte[] loader = Resource("lib/WebView2Loader.dll");
            LoaderDirectory = Path.Combine(DataDirectory, "bin", Hash(loader).Substring(0, 12));
            WriteBytes(Path.Combine(LoaderDirectory, "WebView2Loader.dll"), loader);
            WriteBytes(Path.Combine(DataDirectory, "THIRD-PARTY-NOTICES.txt"), Resource("THIRD-PARTY-NOTICES.txt"));
            WriteBytes(Path.Combine(DataDirectory, "LICENSE-WebView2.txt"), Resource("lib/LICENSE-WebView2.txt"));
            try { if (!SetProcessDpiAwarenessContext(new IntPtr(-4))) SetProcessDPIAware(); } catch { try { SetProcessDPIAware(); } catch { } }
            Application.EnableVisualStyles(); Application.SetCompatibleTextRenderingDefault(false);
            int smoke = options.IndexOf("--kiem-tra");
            string report = smoke >= 0 && smoke + 1 < args.Length ? Path.GetFullPath(args[smoke + 1]) : Path.Combine(DataDirectory, "smoke.json");
            string workspace = null;
            if (smoke < 0) foreach (string arg in args) { if (arg.EndsWith(".qitwork", StringComparison.OrdinalIgnoreCase) && File.Exists(arg)) workspace = Path.GetFullPath(arg); }
            using (ScannerWindow window = new ScannerWindow(options.Contains("--dev"), smoke >= 0 ? report : null, workspace)) {
                Application.Run(window); return window.ExitCode;
            }
        } catch (Exception error) {
            try { Console.Error.WriteLine(error); File.WriteAllText(Path.Combine(DataDirectory ?? Path.GetTempPath(), "startup-error.log"), error.ToString()); } catch { }
            if (!Quiet) MessageBox.Show(error.Message, "QIT Scanner", MessageBoxButtons.OK, MessageBoxIcon.Error);
            return 1;
        }
    }
}

internal sealed class ScannerWindow : Form
{
    private readonly WebView2 web = new WebView2();
    private readonly bool dev;
    private readonly string report, workspace;
    private readonly Timer timeout = new Timer();
    private readonly Timer changed = new Timer();
    private readonly WatchedFolder watch = new WatchedFolder();
    private NativeBridge bridge;
    internal int ExitCode = 0;
    internal ScannerWindow(bool dev, string report, string workspace)
    {
        this.dev = dev; this.report = report; this.workspace = workspace;
        Text = "QIT Scanner"; WindowState = FormWindowState.Maximized; MinimumSize = new Size(860, 560);
        AutoScaleMode = AutoScaleMode.Dpi; BackColor = Color.WhiteSmoke;
        web.Dock = DockStyle.Fill; web.DefaultBackgroundColor = BackColor; Controls.Add(web);
        if (report != null) { ShowInTaskbar = false; Opacity = 0; WindowState = FormWindowState.Minimized; }
        Load += delegate { Initialize(); };
        FormClosed += delegate { watch.Dispose(); timeout.Dispose(); changed.Dispose(); web.Dispose(); };
        changed.Interval = 500;
        changed.Tick += delegate { changed.Stop(); if (web.CoreWebView2 != null) web.CoreWebView2.PostWebMessageAsJson("{\"type\":\"watch:changed\"}"); };
        watch.Changed += delegate {
            if (!IsDisposed && IsHandleCreated) try { BeginInvoke((MethodInvoker)delegate { changed.Stop(); changed.Start(); }); } catch (InvalidOperationException) { }
        };
    }
    private async void Initialize()
    {
        try {
            CoreWebView2Environment.SetLoaderDllFolderPath(Program.LoaderDirectory);
            CoreWebView2EnvironmentOptions options = new CoreWebView2EnvironmentOptions();
            if (report != null) options.AdditionalBrowserArguments = "--disable-features=CalculateNativeWinOcclusion --disable-renderer-backgrounding --disable-background-timer-throttling";
            CoreWebView2Environment environment = await CoreWebView2Environment.CreateAsync(null, Path.Combine(Program.DataDirectory, "WebView2"), options);
            await web.EnsureCoreWebView2Async(environment);
            CoreWebView2 core = web.CoreWebView2;
            core.Settings.AreDevToolsEnabled = dev; core.Settings.AreDefaultContextMenusEnabled = dev;
            core.Settings.AreBrowserAcceleratorKeysEnabled = dev; core.Settings.IsStatusBarEnabled = false;
            core.Settings.IsPasswordAutosaveEnabled = false; core.Settings.IsGeneralAutofillEnabled = false;
            bridge = new NativeBridge(this, watch); core.AddHostObjectToScript("qitHost", bridge);
            string allowed = new Uri(Program.UiPath).AbsoluteUri;
            core.NavigationStarting += delegate(object sender, CoreWebView2NavigationStartingEventArgs e) { if (e.Uri != allowed) e.Cancel = true; };
            core.FrameNavigationStarting += delegate(object sender, CoreWebView2NavigationStartingEventArgs e) { e.Cancel = true; };
            core.NewWindowRequested += delegate(object sender, CoreWebView2NewWindowRequestedEventArgs e) { e.Handled = true; };
            core.DownloadStarting += SaveDownload;
            if (report != null) {
                string logs = Path.Combine(Program.DataDirectory, "smoke-logs"); Directory.CreateDirectory(logs);
                string sample = "Date\tTime\tSerialNumber\tVerdict-Overal\tVerdict-resp\n2026-12-08\t08:00:00:0\tMODEL_NATIVE001\t1\t1\n";
                File.WriteAllText(Path.Combine(logs, "Summary.log"), sample, new UTF8Encoding(false));
                watch.Start(logs);
                bridge.SetWatchGrant(logs);
                // The native watcher must detect a real append after the UI's initial import.
                Timer append = new Timer(); append.Interval = 3000;
                append.Tick += delegate {
                    append.Stop(); append.Dispose();
                    File.AppendAllText(Path.Combine(logs, "Summary.log"), "2026-12-08\t08:00:01:0\tMODEL_NATIVE002\t0\t0\n", new UTF8Encoding(false));
                };
                core.WebMessageReceived += delegate(object sender, CoreWebView2WebMessageReceivedEventArgs e) {
                    if (e.Source != allowed) return;
                    Dictionary<string, object> message = Program.Json.Deserialize<Dictionary<string, object>>(e.WebMessageAsJson);
                    object type;
                    if (!message.TryGetValue("type", out type) || (string)type != "smoke:result") return;
                    bool ok = message.ContainsKey("ok") && (bool)message["ok"];
                    Finish(message, ok ? 0 : 2);
                };
                core.NavigationCompleted += async delegate {
                    await core.ExecuteScriptAsync(Encoding.UTF8.GetString(Program.Resource("smoke.js")));
                    append.Start();
                };
                timeout.Interval = 45000; timeout.Tick += delegate { Finish(new { ok = false, error = "WebView2 smoke timed out" }, 2); }; timeout.Start();
            } else if (workspace != null) {
                core.NavigationCompleted += async delegate {
                    string text = File.ReadAllText(workspace, Encoding.UTF8);
                    await core.ExecuteScriptAsync("QIT.workspace.restore(" + Program.Json.Serialize(text) + ")");
                };
            }
            core.Navigate(allowed);
        } catch (Exception error) {
            if (report != null) Finish(new { ok = false, error = error.ToString() }, 3);
            else { if (!Program.Quiet) MessageBox.Show("WebView2 could not start. Install the Microsoft Edge WebView2 Runtime.\n\n" + error.Message, Text); ExitCode = 3; Close(); }
        }
    }
    private void Finish(object result, int code)
    {
        timeout.Stop(); ExitCode = code;
        Program.WriteBytes(report, Encoding.UTF8.GetBytes(Program.Json.Serialize(result))); Close();
    }
    private void SaveDownload(object sender, CoreWebView2DownloadStartingEventArgs e)
    {
        CoreWebView2Deferral deferral = e.GetDeferral();
        BeginInvoke((MethodInvoker)delegate {
            try {
                using (SaveFileDialog dialog = new SaveFileDialog()) {
                    dialog.FileName = Path.GetFileName(e.ResultFilePath); dialog.OverwritePrompt = true;
                    string extension = Path.GetExtension(dialog.FileName);
                    dialog.Filter = extension.Length > 1 ? extension.Substring(1).ToUpperInvariant() + " (*" + extension + ")|*" + extension + "|All files|*.*" : "All files|*.*";
                    if (dialog.ShowDialog(this) == DialogResult.OK) { e.ResultFilePath = dialog.FileName; e.Handled = true; } else e.Cancel = true;
                }
            } finally { deferral.Complete(); }
        });
    }
}
