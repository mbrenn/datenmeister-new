using DatenMeister.Actions;
using DatenMeister.Core.Interfaces;
using DatenMeister.Core.Interfaces.Workspace;
using DatenMeister.Plugins;
using DatenMeister.Plugins.Helper;
using DatenMeister.WebServer.Library.PageRegistration;

namespace DatenMeister.Reports.Swimlane;

[PluginLoading(PluginLoadingPosition.AfterLoadingOfExtents)]
// ReSharper disable once UnusedType.Global
public class Plugin(IWorkspaceLogic workspaceLogic, IScopeStorage scopeStorage) : IDatenMeisterPlugin
{
    private const string DmTypesUriReference = "dm:///intern.types.swimlane.datenmeister/";
    private const string DmFormsUriReference = "dm:///intern.management.swimlane.datenmeister/";
    
    public Task Start(PluginLoadingPosition position)
    {
        // Defines the pluginhelper
        var pluginHelper = new PluginHelper(
            new PluginHelperConfiguration
            {
                PluginType = typeof(Plugin),
                Position = position,
                ScopeStorage = scopeStorage,
                WorkspaceLogic = workspaceLogic
            });
        
        // Adds the extents for types and forms
        pluginHelper.MergeExtentIntoInternalTypesFromManifest("Xmi.Types.xmi", "DatenMeister::Reports::Swimlane");
        pluginHelper.AddExtentForManagementFromManifest("Xmi.Forms.xmi", DmFormsUriReference);
        
        // Adds the javascript file
        var jsParameter = new AddJavaScriptFileToWebserverParameter();
        jsParameter.SetByRelativeFileName("Js/DatenMeister.Reports.Swimlane.js");
        jsParameter.ProjectsRelativePathToDevelopmentFile = "../../DatenMeister.Reports.Swimlane";
        pluginHelper.AddJavaScriptFileToWebServer(jsParameter);
        
        // Adds the Action
        pluginHelper.AddActionHandler(new SwimLaneViewDefinitionActionHandler());
        
        return Task.CompletedTask;
    }
}