using System;
using System.IO;
using System.Reflection;
using Microsoft.Win32;

internal static class Installation
{
    private const string Product = "QIT Scanner";
    private const string UninstallKey = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\QITScanner";
    private static string Folder { get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", Product); } }
    private static string Target { get { return Path.Combine(Folder, "QIT-Scanner.exe"); } }
    private static string Quote(string text) { return "\"" + text.Replace("\"", "") + "\""; }
    internal static int Install()
    {
        Directory.CreateDirectory(Folder);
        if (!string.Equals(Program.Executable, Target, StringComparison.OrdinalIgnoreCase)) File.Copy(Program.Executable, Target, true);
        using (RegistryKey key = Registry.CurrentUser.CreateSubKey(UninstallKey)) {
            key.SetValue("DisplayName", Product); key.SetValue("DisplayVersion", "3.0.0"); key.SetValue("Publisher", "QIT");
            key.SetValue("InstallLocation", Folder); key.SetValue("UninstallString", Quote(Target) + " --go"); key.SetValue("NoModify", 1); key.SetValue("NoRepair", 1);
        }
        using (RegistryKey key = Registry.CurrentUser.CreateSubKey(@"Software\Classes\.qitwork")) { key.SetValue("", "QITScanner.Workspace"); }
        using (RegistryKey key = Registry.CurrentUser.CreateSubKey(@"Software\Classes\QITScanner.Workspace")) { key.SetValue("", "QIT workspace"); }
        using (RegistryKey key = Registry.CurrentUser.CreateSubKey(@"Software\Classes\QITScanner.Workspace\shell\open\command")) { key.SetValue("", Quote(Target) + " --chay \"%1\""); }
        Shortcut(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory));
        Shortcut(Environment.GetFolderPath(Environment.SpecialFolder.Programs));
        return 0;
    }
    private static void Shortcut(string directory)
    {
        Type type = Type.GetTypeFromProgID("WScript.Shell"); object shell = Activator.CreateInstance(type);
        object link = type.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shell, new object[] { Path.Combine(directory, Product + ".lnk") });
        Type linkType = link.GetType();
        linkType.InvokeMember("TargetPath", BindingFlags.SetProperty, null, link, new object[] { Target });
        linkType.InvokeMember("Arguments", BindingFlags.SetProperty, null, link, new object[] { "--chay" });
        linkType.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, link, new object[] { Folder });
        linkType.InvokeMember("Save", BindingFlags.InvokeMethod, null, link, null);
        System.Runtime.InteropServices.Marshal.FinalReleaseComObject(link); System.Runtime.InteropServices.Marshal.FinalReleaseComObject(shell);
    }
    internal static int Uninstall()
    {
        // Keep the workspace/profile directory. Remove only this product's exact registrations and shortcuts.
        Registry.CurrentUser.DeleteSubKeyTree(UninstallKey, false);
        using (RegistryKey extension = Registry.CurrentUser.OpenSubKey(@"Software\Classes\.qitwork")) {
            if (extension != null && Convert.ToString(extension.GetValue("")) == "QITScanner.Workspace") Registry.CurrentUser.DeleteSubKeyTree(@"Software\Classes\.qitwork", false);
        }
        Registry.CurrentUser.DeleteSubKeyTree(@"Software\Classes\QITScanner.Workspace", false);
        foreach (string directory in new string[] { Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), Environment.GetFolderPath(Environment.SpecialFolder.Programs) }) {
            string link = Path.Combine(directory, Product + ".lnk"); if (File.Exists(link)) File.Delete(link);
        }
        if (!string.Equals(Program.Executable, Target, StringComparison.OrdinalIgnoreCase) && File.Exists(Target)) File.Delete(Target);
        else {
            // A running image cannot be removed on Windows; remove it after this process exits using one native PowerShell helper.
            string script = "Start-Sleep -Seconds 2; Remove-Item -LiteralPath '" + Target.Replace("'", "''") + "' -Force -ErrorAction SilentlyContinue";
            string encoded = Convert.ToBase64String(System.Text.Encoding.Unicode.GetBytes(script));
            System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo("powershell.exe", "-NoProfile -NonInteractive -WindowStyle Hidden -EncodedCommand " + encoded) { UseShellExecute = false, CreateNoWindow = true });
        }
        return 0;
    }
}
