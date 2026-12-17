// Tiny wrapper that runs scripts\install.ps1, scripts\uninstall.ps1 or
// scripts\launch.ps1 from the folder the exe sits in. Compiled by
// scripts\build-exe.ps1:
//   /define:INSTALL   -> "Install QuizApp.exe"
//   /define:UNINSTALL -> "Uninstall QuizApp.exe"
//   (no define)       -> "Launch QuizApp.exe"
using System;
using System.Diagnostics;
using System.IO;

[assembly: System.Reflection.AssemblyTitle("QuizApp")]
[assembly: System.Reflection.AssemblyProduct("QuizApp")]

class Program
{
#if INSTALL
    const string ScriptName = "install.ps1";
    const string Title = "QuizApp Setup";
#elif UNINSTALL
    const string ScriptName = "uninstall.ps1";
    const string Title = "QuizApp Uninstall";
#else
    const string ScriptName = "launch.ps1";
    const string Title = "QuizApp";
#endif

    static int Main()
    {
        try { Console.Title = Title; } catch { }

        string root = AppDomain.CurrentDomain.BaseDirectory;
        string script = Path.Combine(root, "scripts", ScriptName);

        if (!File.Exists(script))
        {
            Console.Error.WriteLine("Could not find " + script);
            Console.Error.WriteLine("Keep this exe in the quiz-app project folder.");
            return Pause(1);
        }

        var psi = new ProcessStartInfo
        {
            FileName = "powershell.exe",
            Arguments = "-NoProfile -ExecutionPolicy Bypass -File \"" + script + "\"",
            WorkingDirectory = root,
            UseShellExecute = false
        };

        int code;
        try
        {
            using (var p = Process.Start(psi))
            {
                p.WaitForExit();
                code = p.ExitCode;
            }
        }
        catch (Exception e)
        {
            Console.Error.WriteLine("Failed to start PowerShell: " + e.Message);
            return Pause(1);
        }

#if INSTALL || UNINSTALL
        return Pause(code);
#else
        return code == 0 ? 0 : Pause(code);
#endif
    }

    static int Pause(int code)
    {
        Console.WriteLine();
        Console.Write("Press Enter to close...");
        try { Console.ReadLine(); } catch { }
        return code;
    }
}
