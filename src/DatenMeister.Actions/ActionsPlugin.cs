using DatenMeister.Actions.ActionHandler.Checker;
using DatenMeister.Core.Interfaces;
using DatenMeister.Core.Interfaces.Workspace;
using DatenMeister.Core.Runtime.Workspaces;
using DatenMeister.Plugins;
using DatenMeister.Plugins.Helper;

namespace DatenMeister.Actions;

/// <inheritdoc />
// ReSharper disable once ClassNeverInstantiated.Global
[PluginLoading(PluginLoadingPosition.AfterInitialization)]
public class ActionsPlugin(IWorkspaceLogic workspaceLogic, IScopeStorage scopeStorage) : IDatenMeisterPlugin
{
    public const string DmInternTypesActionsDatenmeister = "dm:///intern.types.actions.datenmeister/";
    /// <summary>
    /// URI of the extent containing the built-in actions management model.
    /// </summary>
    public const string DmInternManagementActionsDatenmeister = "dm:///intern.management.actions.datenmeister/";

    public Task Start(PluginLoadingPosition position)
    {
        var pluginHelper = new PluginHelper(
            new PluginHelperConfiguration
            {
                PluginType = typeof(ActionsPlugin),
                Position = position,
                ScopeStorage = scopeStorage,
                WorkspaceLogic = workspaceLogic
            });
        
        if (position == PluginLoadingPosition.AfterInitialization)
        {
            var found = scopeStorage.TryGet<ActionLogicState>();
            if (found != null)
            {
                throw new InvalidOperationException("ActionLogicState is already present");
            }

            scopeStorage.Add(ActionLogicState.GetDefaultLogicState());
            scopeStorage.Add(CheckerLogicState.CreateDefault());
        }

        if (position != PluginLoadingPosition.AfterLoadingOfExtents)
        {
            pluginHelper.MergeExtentIntoInternalTypesFromManifest("Xmi.DatenMeister.Actions.Types.xmi", "DatenMeister::Actions");
            pluginHelper.AddExtentForManagementFromManifest("Xmi.DatenMeister.Actions.Management.xmi", DmInternManagementActionsDatenmeister);
        }

        return Task.CompletedTask;
    }
}