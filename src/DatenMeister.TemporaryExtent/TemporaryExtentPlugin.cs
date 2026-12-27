using BurnSystems.Logging;
using DatenMeister.Core.Interfaces;
using DatenMeister.Core.Interfaces.Workspace;
using DatenMeister.Core.Runtime.Workspaces;
using DatenMeister.Plugins;

namespace DatenMeister.TemporaryExtent;

[PluginLoading(PluginLoadingPosition.AfterBootstrapping | PluginLoadingPosition.AfterShutdownStarted)]
public class TemporaryExtentPlugin(IWorkspaceLogic workspaceLogic, IScopeStorage scopeStorage) : IDatenMeisterPlugin
{
    /// <summary>
    /// Defines the logger
    /// </summary>
    private static readonly ILogger ClassLogger = new ClassLogger(typeof(TemporaryExtentPlugin));
        
    /// <summary>
    /// The Uri of the temporary extent
    /// </summary>
    public const string ExtentUri = WorkspaceNames.UriTemporaryExtent;

    /// <summary>
    /// Stores the extent in which the temporary extent is stored
    /// </summary>
    public const string WorkspaceName = WorkspaceNames.WorkspaceTemporary;

    private CancellationToken _taskCancellation;
    private CancellationTokenSource? _taskCancellationSource;

    /// <summary>
    /// Defines the period time in which the background task shall be activated
    /// </summary>
    public TimeSpan CleaningPeriod { get; } = TimeSpan.FromMinutes(1);

    /// <summary>
    /// Starts the plugin by creating the InMemoryProvider. The provider will be directly added to
    /// the workspace logic since it shall not be persisted. Upon restart of server, the data may be lost
    /// </summary>
    /// <param name="position">Position to be used</param>
    public Task Start(PluginLoadingPosition position)
    {
        switch (position)
        {
            case PluginLoadingPosition.AfterBootstrapping:
                _taskCancellationSource = new CancellationTokenSource();
                _taskCancellation = _taskCancellationSource.Token;

                var logic = new TemporaryExtentLogic(workspaceLogic, scopeStorage);
                logic.CreateTemporaryExtent();

                Task.Run(() => CleanTemporaryExtentRunAsync(_taskCancellation), _taskCancellation);

                break;
            case PluginLoadingPosition.AfterShutdownStarted:
                // Being called after the shutdown started
                if (_taskCancellationSource != null)
                {
                    _taskCancellationSource.Cancel();
                }
                else
                {
                    throw new InvalidOperationException("_source was not set");
                }

                break;
        }

        return Task.CompletedTask;
    }

    /// <summary>
    /// The infinite loop taking care for cleaning up the temporary extent
    /// </summary>
    public async void CleanTemporaryExtentRunAsync(CancellationToken cancellationToken)
    {
        var logic = new TemporaryExtentLogic(workspaceLogic, scopeStorage);
        try
        {
            while (!cancellationToken.IsCancellationRequested)
            {
                await Task.Delay(CleaningPeriod, cancellationToken);
                logic.CleanElements();
                ClassLogger.Trace("Cleaning task executed");   
            }
        }
        catch (OperationCanceledException)
        {
            ClassLogger.Info("Cleaning task ended");   
        }
    }
}