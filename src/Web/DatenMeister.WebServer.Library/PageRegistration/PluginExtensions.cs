using DatenMeister.Plugins;
using DatenMeister.Plugins.Helper;

namespace DatenMeister.WebServer.Library.PageRegistration;

public static class PluginExtensions
{
    /// <summary>
    /// Adds a javascript file to the webserver and adds it to the automatic loading
    /// </summary>
    /// <param name="pluginHelper">Helper for the plugin</param>
    /// <param name="parameter">Parameter of the function</param>
    public static void AddJavaScriptFileToWebServer(this PluginHelper pluginHelper, AddJavaScriptFileToWebserverParameter parameter)
    {
        if (pluginHelper.Configuration.Position != PluginLoadingPosition.AfterLoadingOfExtents) 
            return;
        
        // Adds the javascript
        var pageRegistrationData = pluginHelper.Configuration.ScopeStorage.Get<PageRegistrationData>();
        var pageRegistrationLogic = new PageRegistrationLogic(pageRegistrationData);
        pageRegistrationLogic.AddJavaScriptFromResource(
            pluginHelper.Configuration.PluginType,
            pluginHelper.Configuration.AssemblyName + "." + parameter.RelativePathWithDots + "." + parameter.FileName,
            pluginHelper.Configuration.AssemblyName + "." + parameter.FileName,
            Path.Combine(
                parameter.ProjectsRelativePathToDevelopmentFile,
                parameter.DirectoryPath, 
                parameter.FileName));
        
    } 
}