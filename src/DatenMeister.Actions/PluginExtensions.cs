using DatenMeister.Actions.ActionHandler;
using DatenMeister.Plugins;
using DatenMeister.Plugins.Helper;

namespace DatenMeister.Actions;

public static class PluginExtensions
{
    /// <summary>
    /// Adds an action handler to the system
    /// </summary>
    /// <param name="actionHandler">Actionhandler to be added</param>
    public static void AddActionHandler(this PluginHelper pluginHelper, IActionHandler actionHandler)
    {
        if (pluginHelper.Configuration.Position != PluginLoadingPosition.AfterLoadingOfExtents)
            return;
        var actionLogicState = pluginHelper.Configuration.ScopeStorage.Get<ActionLogicState>();
        actionLogicState.AddActionHandler(actionHandler);
    }
}