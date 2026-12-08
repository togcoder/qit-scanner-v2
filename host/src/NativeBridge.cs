using System;
using System.Collections.Generic;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Windows.Forms;

[ComVisible(true)]
[Guid("4AF4DB20-4C08-4B67-B713-0D9E69E154F0")]
[InterfaceType(ComInterfaceType.InterfaceIsIDispatch)]
public interface IQitHost
{
    [DispId(1)] string Version();
    [DispId(2)] string ChooseWatchFolder();
    [DispId(3)] string ListWatchFiles();
    [DispId(4)] string ReadWatchFile(string relative, double offset);
    [DispId(5)] void StopWatch();
    [DispId(6)] string OpenWorkspace();
    [DispId(7)] string SaveWorkspace(string content, string suggestedName);
    [DispId(8)] void StartWatch();
}

[ComVisible(true)]
[ClassInterface(ClassInterfaceType.None)]
public sealed class NativeBridge : IQitHost
{
    private readonly Form owner;
    private readonly WatchedFolder watch;
    private string grantedFolder;
    internal NativeBridge(Form owner, WatchedFolder watch) { this.owner = owner; this.watch = watch; }
    public string Version() { return "3.0.0"; }
    public string ChooseWatchFolder()
    {
        using (FolderBrowserDialog dialog = new FolderBrowserDialog()) {
            dialog.Description = "Choose the Klippel log folder to watch"; dialog.ShowNewFolderButton = false;
            if (dialog.ShowDialog(owner) != DialogResult.OK) return "";
            grantedFolder = dialog.SelectedPath; return dialog.SelectedPath;
        }
    }
    public string ListWatchFiles() { return Program.Json.Serialize(watch.List()); }
    public string ReadWatchFile(string relative, double offset) { return Convert.ToBase64String(watch.Read(relative, offset)); }
    public void StopWatch() { watch.Dispose(); }
    public void StartWatch() { if (grantedFolder == null) throw new UnauthorizedAccessException("Choose a folder first."); watch.Start(grantedFolder); }
    internal void SetWatchGrant(string path) { grantedFolder = path; }
    public string OpenWorkspace()
    {
        using (OpenFileDialog dialog = new OpenFileDialog()) {
            dialog.Filter = "QIT workspace (*.qitwork)|*.qitwork"; dialog.CheckFileExists = true; dialog.Title = "Open workspace";
            return dialog.ShowDialog(owner) == DialogResult.OK ? File.ReadAllText(dialog.FileName, Encoding.UTF8) : "";
        }
    }
    public string SaveWorkspace(string content, string suggestedName)
    {
        using (SaveFileDialog dialog = new SaveFileDialog()) {
            dialog.Filter = "QIT workspace (*.qitwork)|*.qitwork"; dialog.DefaultExt = "qitwork"; dialog.AddExtension = true;
            dialog.OverwritePrompt = true; dialog.FileName = Path.GetFileName(suggestedName); dialog.Title = "Save workspace";
            if (dialog.ShowDialog(owner) != DialogResult.OK) return "";
            Program.WriteBytes(dialog.FileName, new UTF8Encoding(false).GetBytes(content)); return dialog.FileName;
        }
    }
}

internal sealed class WatchedFolder : IDisposable
{
    internal event Action Changed;
    private FileSystemWatcher watcher;
    private string root;
    private static readonly string[] Ignored = { "node_modules", ".git", ".svn", "$recycle.bin", "system volume information", "temp", "tmp", "cache", "waveforms", "backup", "backups" };
    internal void Start(string path)
    {
        string full = Path.GetFullPath(path).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        if (!Directory.Exists(full)) throw new DirectoryNotFoundException(full);
        if ((File.GetAttributes(full) & FileAttributes.ReparsePoint) != 0) throw new IOException("Choose the actual log directory, not a linked directory.");
        Dispose(); root = full;
        watcher = new FileSystemWatcher(full); watcher.IncludeSubdirectories = true;
        watcher.NotifyFilter = NotifyFilters.FileName | NotifyFilters.DirectoryName | NotifyFilters.LastWrite | NotifyFilters.Size;
        watcher.Changed += OnChange; watcher.Created += OnChange; watcher.Deleted += OnChange;
        watcher.Renamed += delegate { Notify(); }; watcher.Error += delegate { Notify(); };
        watcher.EnableRaisingEvents = true;
    }
    private void OnChange(object sender, FileSystemEventArgs e) { Notify(); }
    private void Notify() { Action handler = Changed; if (handler != null) handler(); }
    private static bool Log(string path) { string extension = Path.GetExtension(path).ToLowerInvariant(); return extension == ".log" || extension == ".txt" || extension == ".csv"; }
    internal List<object> List()
    {
        if (root == null) throw new InvalidOperationException("Choose a watch folder first.");
        List<object> files = new List<object>(); Walk(root, 0, files); return files;
    }
    private void Walk(string directory, int depth, List<object> files)
    {
        if (depth > 6) return;
        foreach (string path in Directory.GetFiles(directory)) {
            if (!Log(path) || (File.GetAttributes(path) & FileAttributes.ReparsePoint) != 0) continue;
            FileInfo info = new FileInfo(path);
            files.Add(new { path = path.Substring(root.Length).Replace('\\', '/'), name = info.Name, size = info.Length,
                lastModified = (info.LastWriteTimeUtc - new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc)).TotalMilliseconds });
        }
        foreach (string child in Directory.GetDirectories(directory)) {
            if ((File.GetAttributes(child) & FileAttributes.ReparsePoint) != 0 || Array.IndexOf(Ignored, Path.GetFileName(child).ToLowerInvariant()) >= 0) continue;
            Walk(child, depth + 1, files);
        }
    }
    internal byte[] Read(string relative, double offset)
    {
        if (root == null || string.IsNullOrEmpty(relative) || Path.IsPathRooted(relative) || relative.IndexOf(':') >= 0) throw new UnauthorizedAccessException("No watch-folder grant.");
        string full = Path.GetFullPath(Path.Combine(root, relative.Replace('/', Path.DirectorySeparatorChar)));
        if (!full.StartsWith(root, StringComparison.OrdinalIgnoreCase) || !Log(full)) throw new UnauthorizedAccessException("Path is outside the watched log folder.");
        string current = full;
        while (!string.Equals(current.TrimEnd(Path.DirectorySeparatorChar), root.TrimEnd(Path.DirectorySeparatorChar), StringComparison.OrdinalIgnoreCase)) {
            if ((File.GetAttributes(current) & FileAttributes.ReparsePoint) != 0) throw new UnauthorizedAccessException("Linked paths are not permitted.");
            current = Path.GetDirectoryName(current);
        }
        if (offset < 0 || double.IsNaN(offset) || double.IsInfinity(offset) || offset > long.MaxValue || offset != Math.Floor(offset)) throw new ArgumentOutOfRangeException("offset");
        using (FileStream stream = new FileStream(full, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete)) {
            if (offset > stream.Length) throw new IOException("Log was truncated; retry from the beginning.");
            stream.Position = (long)offset;
            using (MemoryStream memory = new MemoryStream()) { stream.CopyTo(memory); return memory.ToArray(); }
        }
    }
    public void Dispose() { if (watcher != null) { watcher.Dispose(); watcher = null; } root = null; }
}
