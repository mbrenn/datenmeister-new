using Autofac;
using BurnSystems.CommandLine;
using BurnSystems.Logging;
using BurnSystems.Logging.Provider;
using DatenMeister.Action.Executor;
using DatenMeister.Actions;
using DatenMeister.Actions.Model;
using DatenMeister.Core;
using DatenMeister.Core.Models;
using DatenMeister.Core.Provider.InMemory;
using DatenMeister.Core.Provider.Interfaces;
using DatenMeister.Extent.Manager.ExtentStorage;
using DatenMeister.Integration.DotNet;

try
{
    return await Run(args);
}
catch (Exception exception)
{
    Console.Error.WriteLine(exception);
    return 1;
}

static async Task<int> Run(string[] args)
{
    // Activate Logging
#if DEBUG
    TheLog.FilterThreshold = LogLevel.Trace;
    TheLog.AddProvider(new DebugProvider(), LogLevel.Trace);
    TheLog.AddProvider(new ConsoleProvider(), LogLevel.Trace);

    if (!Directory.Exists(IntegrationSettings.DefaultDatabasePath))
        Directory.CreateDirectory(IntegrationSettings.DefaultDatabasePath);

    TheLog.AddProvider(new FileProvider(
        Path.Combine(IntegrationSettings.DefaultDatabasePath, "executor.log"), true));
#else
TheLog.AddProvider(new ConsoleProvider(), LogLevel.Info);
#endif

    var arguments = Parser.ParseIntoOrShowUsage<Arguments>(args);
    if (arguments == null)
    {
        return 1;
    }

    // Sets the default action verb
    arguments.ActionVerb ??= ActionVerbs.Execute;

    // Convert the file argument into an absolute path of current directory

    // Loads the DatenMeister
    var defaultSettings = GiveMe.GetDefaultIntegrationSettings();
    var databasePath = defaultSettings.DatabasePath = Path.Combine(defaultSettings.DatabasePath, Guid.NewGuid().ToString());
    defaultSettings.IsLockingActivated = true;
    defaultSettings.AllowNoFailOfLoading = true;
    defaultSettings.IsReadOnly = true;
    defaultSettings.NormalizeToCurrentDirectory = true;
    ExtentConfigurationLoader.BreakOnFailedWorkspaceLoading = false;

    try
    {
        TheLog.Info("Welcome to the Executor of DatenMeister");

        GiveMe.Scope = await GiveMe.DatenMeister(defaultSettings);

        TheLog.Info("DatenMeister loaded successfully");

        // Loads the extent
        var extentManager = GiveMe.Scope.Resolve<ExtentManager>();
        var loadConfig = new ExtentLoaderConfigs.XmiStorageLoaderConfig_Wrapper(InMemoryObject.TemporaryFactory)
        {
            extentUri = "dm:///actions",
            filePath = arguments.XmiFileName
        };

        var extentLoadInfo =
            await extentManager.LoadExtent(loadConfig.GetWrappedElement(), ExtentCreationFlags.LoadOnly);
        if (extentLoadInfo.LoadingState is not (ExtentLoadingState.Loaded or ExtentLoadingState.LoadedReadOnly))
        {
            TheLog.Error($"Extent could not be loaded: {extentLoadInfo.FailLoadingMessage}");
            return 1;
        }

        var actionExtent = extentLoadInfo.Extent ?? throw new InvalidOperationException("Extent is null");
        var actionElement = actionExtent.element(arguments.ActionPath);
        if (actionElement == null)
        {
            TheLog.Error($"Action element at {arguments.ActionPath} could not be found");
            return 1;
        }

        TheLog.Info($"Action element found: {actionElement}. Now try to execute it");

        using (new StopWatchLogger(new ClassLogger(typeof(Program)), "Action Execution"))
        {
            var actionLogic = GiveMe.Scope.Resolve<ActionLogic>();
            var result = await actionLogic.ExecuteAction(actionElement, arguments.ActionVerb);
            if (result?.getMetaClass()?.equals(_Actions.TheOne.__ActionResult) == true
                && !result.getOrDefault<bool>(_Actions._ActionResult.isSuccess))
            {
                TheLog.Error($"Action failed: {result.getOrDefault<string>(_Actions._ActionResult.reason)}");
                return 1;
            }
        }

        TheLog.Info($"Action has been executed");
        return 0;
    }
    finally
    {
        GiveMe.Scope.Dispose();

        using (new StopWatchLogger(new ClassLogger(typeof(Program)), "Cleaning up"))
        {
            if (Directory.Exists(databasePath))
            {
                Directory.Delete(databasePath, true);
            }
        }
    }
}