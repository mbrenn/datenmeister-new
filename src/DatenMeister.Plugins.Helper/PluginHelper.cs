using DatenMeister.Core.Interfaces;
using DatenMeister.Core.Uml.Helper;
using DatenMeister.Extent.Manager;
using DatenMeister.Extent.Manager.ExtentStorage;
using DatenMeister.Types;

namespace DatenMeister.Plugins.Helper;

/// <summary>
/// Implements several helper function to realize plugins.
/// It also gives an inspiration of how to implement a plugin
/// </summary>
/// <param name="configuration">The configuration which contains the main configuration and context
/// of the current plugin</param>
public class PluginHelper(PluginHelperConfiguration configuration)
{
    /// <summary>
    /// Gets the configuration
    /// </summary>
    public PluginHelperConfiguration Configuration => configuration;
    
    /// <summary>
    /// Loads an adds an extent from the manifest. It used the configuration to identify the assembly
    /// </summary>
    /// <param name="manifestPath">Relative path of the manifest without the assembly name.
    /// (e.g. 'Xmi.Types.xmi' for a file 'Xmi/Types.xmi')</param>
    /// <param name="extentName">Name of the extent in which the manifest will be added</param>
    public void AddExtentForTypesFromManifest(string manifestPath, string extentName)
    {
        LoadExtentFromManifest(manifestPath, extentName, WorkspaceNames.WorkspaceTypes);
    }
    
    /// <summary>
    /// Loads an adds an extent from the manifest. It used the configuration to identify the assembly
    /// </summary>
    /// <param name="manifestPath">Relative path of the manifest without the assembly name.
    /// (e.g. 'Xmi.Types.xmi' for a file 'Xmi/Types.xmi')</param>
    /// <param name="extentName">Name of the extent in which the manifest will be added</param>
    public void AddExtentForManagementFromManifest(string manifestPath, string extentName)
    {
        LoadExtentFromManifest(manifestPath, extentName, WorkspaceNames.WorkspaceManagement);
    }

    private void LoadExtentFromManifest(string manifestPath, string extentName, string workspaceName)
    {
        if (configuration.Position != PluginLoadingPosition.AfterLoadingOfExtents) 
            return;
        
        var extentManager = new ExtentManager(configuration.WorkspaceLogic, configuration.ScopeStorage);
        var resourcePathTypes = configuration.AssemblyName + "." + manifestPath;
        extentManager.LoadNonPersistentExtentFromResources(configuration.PluginType, resourcePathTypes,
            workspaceName, extentName);
    }

    /// <summary>
    /// Loads the extent from the manifest into the internal types
    /// </summary>
    /// <param name="manifestPath">Path of Xmi to be used</param>
    /// <param name="packagePath">Path in which the manifest will be merged</param>
    public void MergeExtentIntoInternalTypesFromManifest(string manifestPath, string packagePath)
    {
        if (configuration.Position != PluginLoadingPosition.AfterLoadingOfExtents) 
            return;
        
        var localTypeSupport = new LocalTypeSupport(configuration.WorkspaceLogic, configuration.ScopeStorage);
        var localTypeExtent = localTypeSupport.GetInternalTypeExtent();
        PackageMethods.ImportByStream(
            configuration.ScopeStorage, 
            GetStreamByManifest(manifestPath),
            null, 
            localTypeExtent,
            packagePath);
    }

    /// <summary>
    /// Gets the stream for the XMI file containing
    /// </summary>
    /// <param name="manifestPath">Path of Xmi to be used</param>
    /// <returns>The stream behind the manifest.</returns>
    private Stream GetStreamByManifest(string manifestPath)
    {
        var resourcePathXmi = configuration.AssemblyName + "." + manifestPath;
        var stream = configuration.PluginType
            .Assembly.GetManifestResourceStream(resourcePathXmi);
        return stream ?? throw new InvalidOperationException("Stream is not found");
    }
}