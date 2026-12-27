using Autofac;
using DatenMeister.Core;
using DatenMeister.Core.EMOF.Implementation;
using DatenMeister.Core.Helper;
using DatenMeister.Core.Interfaces;
using DatenMeister.Core.Interfaces.MOF.Common;
using DatenMeister.Core.Interfaces.MOF.Identifiers;
using DatenMeister.Core.Interfaces.MOF.Reflection;
using DatenMeister.Core.Models;
using DatenMeister.Core.Provider.InMemory;
using DatenMeister.Core.Provider.Interfaces;
using DatenMeister.Core.Runtime.Workspaces;
using DatenMeister.Extent.Manager.ExtentStorage;
using DatenMeister.Plugins;
using DatenMeister.Provider.ExtentManagement;
using NUnit.Framework;
using System.Web;

namespace DatenMeister.Tests.Provider;

[TestFixture]
public class ManagementProviderTests
{
    [Test]
    public async Task TestSettingOfUri()
    {
        await using var scope = await DatenMeisterTests.GetDatenMeisterScope();
        var uriExtent = scope.WorkspaceLogic.GetManagementWorkspace()
            .FindExtent(WorkspaceNames.UriExtentWorkspaces);

        var userExtent = uriExtent?.element($"#{WorkspaceNames.WorkspaceManagement}_{HttpUtility.UrlEncode(WorkspaceNames.UriExtentUserForm)}");
        Assert.That(userExtent, Is.Not.Null);

        userExtent!.set(_Management._Extent.uri, "dm:///newusers");

        Assert.That(userExtent.get(_Management._Extent.uri), Is.EqualTo("dm:///newusers"));

        var newUsers = scope.WorkspaceLogic.GetManagementWorkspace().extent
            .FirstOrDefault(x => (x as IUriExtent)?.contextURI() == "dm:///newusers");

        Assert.That(
            newUsers,
            Is.Not.Null);

        var extentManager = scope.Resolve<ExtentManager>();
        var newUserConfiguration = extentManager.GetLoadConfigurationFor((newUsers as IUriExtent)!);
        Assert.That(newUserConfiguration, Is.Not.Null);
        Assert.That(
            newUserConfiguration!.getOrDefault<string>(_ExtentLoaderConfigs._ExtentLoaderConfig
                .extentUri), Is.EqualTo("dm:///newusers"));
    }

    [Test]
    public async Task TestRemovalOfExtentViaProvider()
    {
        var (_, workspaceLogic, _, _, extent) = await GetInitializedWorkspace();

        var firstWorkspace = extent.elements().OfType<IElement>().FirstOrDefault();
        Assert.That(firstWorkspace, Is.Not.Null);
        Assert.That(firstWorkspace!.getOrDefault<string>(_Management._Workspace.id),
            Is.EqualTo("Data"));

        var extents =
            firstWorkspace.getOrDefault<IReflectiveCollection>(_Management._Workspace.extents);
        Assert.That(extents.Count(), Is.EqualTo(1));
        var foundExtent = extents.ElementAt(0) as IElement;
        Assert.That(foundExtent, Is.Not.Null);
        Assert.That(foundExtent.get<string>(_Management._Extent.uri), Is.EqualTo("dm:///test"));

        var workspace = workspaceLogic.GetWorkspace("Data");
        Assert.That(workspace, Is.Not.Null);
        Assert.That(workspace!.extent.OfType<IUriExtent>().Any(x => x.contextURI() == "dm:///test"), Is.True);

        // Now remove the extent via the object helper and check the deletion
        ObjectHelper.DeleteObject(foundExtent);

        // And check that it is deleted
        workspace = workspaceLogic.GetWorkspace("Data");
        Assert.That(workspace, Is.Not.Null);
        Assert.That(workspace!.extent.OfType<IUriExtent>().Any(x => x.contextURI() == "dm:///test"), Is.False);

        extents =
            firstWorkspace.getOrDefault<IReflectiveCollection>(_Management._Workspace.extents);
        Assert.That(extents.Count(), Is.EqualTo(0));
    }

    private static async Task<(ScopeStorage scopeStorage, WorkspaceLogic workspaceLogic,
        ExtentStorageData.LoadedExtentInformation loadedExtent, ExtentOfWorkspaceProvider provider, MofUriExtent
        managementExtent)> GetInitializedWorkspace()
    {
        var scopeStorage = new ScopeStorage();
        scopeStorage.Add(WorkspaceLogic.InitDefault());
        var workspaceLogic = new WorkspaceLogic(scopeStorage);

        var mapper = new ProviderToProviderLoaderMapper();
        scopeStorage.Add(mapper);
        mapper.AddMapping(
            _ExtentLoaderConfigs.TheOne.__InMemoryLoaderConfig,
            _ => new InMemoryProviderLoader());

        var extentManager = new ExtentManager(workspaceLogic, scopeStorage);
        var loadConfig = InMemoryObject.CreateEmpty(
            _ExtentLoaderConfigs.TheOne.__InMemoryLoaderConfig);
        loadConfig.set(_ExtentLoaderConfigs._InMemoryLoaderConfig.name, "dm:///test");
        loadConfig.set(_ExtentLoaderConfigs._InMemoryLoaderConfig.extentUri, "dm:///test");
        loadConfig.set(_ExtentLoaderConfigs._InMemoryLoaderConfig.workspaceId, "Data");
        var loadedExtent = await extentManager.LoadExtent(loadConfig, ExtentCreationFlags.LoadOrCreate);
        Assert.That(loadedExtent.LoadingState, Is.EqualTo(ExtentLoadingState.Loaded));

        var provider = new ExtentOfWorkspaceProvider(workspaceLogic, scopeStorage);
        var extent = new MofUriExtent(provider, "dm:///management", null);
        return (scopeStorage, workspaceLogic, loadedExtent, provider, extent);
    }

    [Test]
    public async Task TestPropertiesViaProviderAccess()
    {
        var (_, _, loadedExtent, _, extent) = await GetInitializedWorkspace();
        loadedExtent.Extent!.set("name", "Brenn");

        var firstWorkspace = extent.elements().OfType<IElement>().FirstOrDefault();
        Assert.That(firstWorkspace, Is.Not.Null);
        Assert.That(firstWorkspace!.getOrDefault<string>(_Management._Workspace.id),
            Is.EqualTo("Data"));

        var extents =
            firstWorkspace.getOrDefault<IReflectiveCollection>(_Management._Workspace.extents);
        var foundExtent = extents.ElementAt(0) as IElement;
        Assert.That(foundExtent, Is.Not.Null);
        var properties = foundExtent!.getOrDefault<IElement>(_Management._Extent.properties);
        Assert.That(properties, Is.Not.Null);
        Assert.That(properties.getOrDefault<string>("name"), Is.EqualTo("Brenn"));
        Assert.That(properties.getOrDefault<string>(MofUriExtent.UriPropertyName), Is.EqualTo("dm:///test"));
    }

    [Test]
    public async Task TestUrlsOfWorkspaceAndExtentAndProperties()
    {
        var (scopeStorage, workspaceLogic, loadedExtent, _, _) = await GetInitializedWorkspace();
        loadedExtent.Extent!.set("name", "Brenn");
        var plugin = new ManagementProviderPlugin(workspaceLogic, scopeStorage);
        await plugin.Start(PluginLoadingPosition.AfterInitialization);

        var data = workspaceLogic.FindElement(
            ExtentManagementHelper.GetUrlOfWorkspace(
                workspaceLogic.GetDataWorkspace()));
        Assert.That(data, Is.Not.Null);
        Assert.That(data!.getOrDefault<string>(_Management._Workspace.id), Is.EqualTo("Data"));

        var extentData = workspaceLogic.FindElement(
            ExtentManagementHelper.GetUrlOfExtent(
                workspaceLogic.GetDataWorkspace(), loadedExtent.Extent));
        Assert.That(extentData, Is.Not.Null);
        Assert.That(extentData!.getOrDefault<string>(_Management._Extent.uri),
            Is.EqualTo("dm:///test"));

        var extentProperties = workspaceLogic.FindElement(
            ExtentManagementHelper.GetUrlOfExtentsProperties(
                workspaceLogic.GetDataWorkspace(), loadedExtent.Extent));
        Assert.That(extentProperties, Is.Not.Null);
        Assert.That(extentProperties!.getOrDefault<string>("name"), Is.EqualTo("Brenn"));
    }
}