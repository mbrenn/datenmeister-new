using DatenMeister.Core.EMOF.Implementation;
using DatenMeister.Core.EMOF.Implementation.AutoEnumerate;
using DatenMeister.Core.Helper;
using DatenMeister.Core.Interfaces;
using DatenMeister.Core.Interfaces.MOF.Common;
using DatenMeister.Core.Interfaces.MOF.Identifiers;
using DatenMeister.Core.Interfaces.MOF.Reflection;
using DatenMeister.Core.Models;
using DatenMeister.Core.Provider.InMemory;
using DatenMeister.Core.Runtime.Workspaces;
using DatenMeister.DependencyInjection;
using DatenMeister.Extent.Manager.ExtentStorage;
using DatenMeister.Provider.ExtentManagement;
using DatenMeister.TemporaryExtent;
using DatenMeister.Web.Json;
using DatenMeister.WebServer.Controller;
using DatenMeister.WebServer.Library.Helper;
using IssueMeisterLib.Models;
using NUnit.Framework;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace DatenMeister.Tests.Web;

[TestFixture]
public class ItemsControllerTests
{
    [TestCase("inline")]
    [TestCase("reference")]
    [TestCase("missing")]
    public async Task TestAddToContainerProperties(string kind)
    {
        var (dm, extent) = await ElementControllerTests.CreateExampleExtent();
        await using (dm)
        {
            var source = extent.element("#item2")!;
            source.set("name", "Created item");
            MofObjectAsJson? properties = kind switch
            {
                "inline" => JsonSerializer.Deserialize<MofObjectAsJson>("""
                    { "v": { "name": [true, "Created item"], "ignored": [false, "Not saved"] } }
                    """)!,
                "reference" => new MofObjectAsJson
                {
                    r = ElementControllerTests.UriTemporaryExtent + "#item2",
                    w = WorkspaceNames.WorkspaceData
                },
                _ => null
            };
            var controller = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);
            var result = controller.AddToContainer(
                WorkspaceNames.WorkspaceData, ElementControllerTests.UriTemporaryExtent,
                new ItemsController.AddToContainerParams { Properties = properties });

            Assert.That(result.Value!.Success, Is.True);
            var child = (IObject)dm.WorkspaceLogic.FindObjectOrCollection(
                WorkspaceNames.WorkspaceData, result.Value.ItemUri)!;
            Assert.That(child, Is.Not.Null);
            if (kind == "missing")
                Assert.That(child.isSet("name"), Is.False);
            else
                Assert.That(child.get<string>("name"), Is.EqualTo("Created item"));
            Assert.That(child.isSet("ignored"), Is.False);
        }
    }

    [Test]
    public async Task TestAddToContainerRejectsUnresolvedReference()
    {
        var (dm, extent) = await ElementControllerTests.CreateExampleExtent();
        await using (dm)
        {
            var count = extent.elements().OfType<IObject>().Count();
            var controller = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);
            var exception = Assert.Throws<InvalidOperationException>(() => controller.AddToContainer(
                WorkspaceNames.WorkspaceData, ElementControllerTests.UriTemporaryExtent,
                new ItemsController.AddToContainerParams
                {
                    Properties = new MofObjectAsJson
                    {
                        r = ElementControllerTests.UriTemporaryExtent + "#missing",
                        w = WorkspaceNames.WorkspaceData
                    }
                }));
            Assert.That(exception!.Message, Is.EqualTo("Converted object is not of type IObjectAllProperties"));
            Assert.That(extent.elements().OfType<IObject>().Count(), Is.EqualTo(count));
        }
    }

    [TestCase(false)]
    [TestCase(true)]
    public async Task TestCreateItemAsChildRejectsInvalidProperties(bool unresolvedReference)
    {
        var (dm, extent) = await ElementControllerTests.CreateExampleExtent();
        await using (dm)
        {
            var controller = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);
            var parameters = new ItemsController.CreateItemAsChildParams
            {
                Property = "createdChild",
                Properties = unresolvedReference
                    ? new MofObjectAsJson { r = ElementControllerTests.UriTemporaryExtent + "#missing", w = WorkspaceNames.WorkspaceData }
                    : null
            };

            var exception = Assert.Throws<InvalidOperationException>(() => controller.CreateItemAsChild(
                WorkspaceNames.WorkspaceData,
                ElementControllerTests.UriTemporaryExtent + "#item1",
                parameters));
            Assert.That(exception!.Message, Is.EqualTo(unresolvedReference
                ? "Converted object is not of type IObjectAllProperties"
                : "Properties are not set"));
            Assert.That(extent.element("#item1")!.isSet("createdChild"), Is.False);
        }
    }

    [TestCase(true)]
    [TestCase(false)]
    public async Task TestCreateItemAsChildStoresReferencedProperties(bool asList)
    {
        var (dm, extent) = await ElementControllerTests.CreateExampleExtent();
        await using (dm)
        {
            var parent = extent.element("#item1")!;
            var source = extent.element("#item2")!;
            source.set("description", "Referenced value");
            var controller = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);

            controller.CreateItemAsChild(
                WorkspaceNames.WorkspaceData,
                ElementControllerTests.UriTemporaryExtent + "#item1",
                new ItemsController.CreateItemAsChildParams
                {
                    Property = "createdChild",
                    AsList = asList,
                    Properties = new MofObjectAsJson
                    {
                        r = ElementControllerTests.UriTemporaryExtent + "#item2",
                        w = WorkspaceNames.WorkspaceData
                    }
                });

            var child = asList
                ? parent.get<IReflectiveCollection>("createdChild").OfType<IElement>().Single()
                : parent.get<IElement>("createdChild");
            Assert.That(child.getOrDefault<string>("name"), Is.EqualTo(source.getOrDefault<string>("name")));
            Assert.That(child.getOrDefault<string>("description"), Is.EqualTo("Referenced value"));
        }
    }

    [TestCase(true)]
    [TestCase(false)]
    public async Task TestCreateItemAsChildStoresProperties(bool asList)
    {
        var (dm, extent) = await ElementControllerTests.CreateExampleExtent();
        using (dm)
        {
            var parent = extent.element("#item1")!;
            var controller = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);
            var properties = JsonSerializer.Deserialize<MofObjectAsJson>("""
                {
                  "v": {
                    "name": [true, "Created child"],
                    "description": [true, "Saved value"],
                    "ignored": [false, "Not saved"]
                  }
                }
                """)!;

            var result = controller.CreateItemAsChild(
                WorkspaceNames.WorkspaceData,
                ElementControllerTests.UriTemporaryExtent + "#item1",
                new ItemsController.CreateItemAsChildParams
                {
                    Property = "createdChild",
                    AsList = asList,
                    Properties = properties
                }).Value as ItemsController.CreateItemAsChildResult;

            Assert.That(result, Is.Not.Null);
            Assert.That(result!.Success, Is.True);
            Assert.That(result.Workspace, Is.EqualTo(WorkspaceNames.WorkspaceData));

            var child = asList
                ? parent.get<IReflectiveCollection>("createdChild").OfType<IElement>().Single()
                : parent.get<IElement>("createdChild");
            Assert.That(child.getOrDefault<string>("name"), Is.EqualTo("Created child"));
            Assert.That(child.getOrDefault<string>("description"), Is.EqualTo("Saved value"));
            Assert.That(child.isSet("ignored"), Is.False);
        }
    }

    [Test]
    public async Task TestCreateItemAsChildRejectsMissingParent()
    {
        var (dm, _) = await ElementControllerTests.CreateExampleExtent();
        await using (dm)
        {
            var controller = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);
            Assert.Throws<InvalidOperationException>(() => controller.CreateItemAsChild(
                WorkspaceNames.WorkspaceData,
                ElementControllerTests.UriTemporaryExtent + "#missing",
                new ItemsController.CreateItemAsChildParams { Property = "children", AsList = true }));
        }
    }

    [Test]
    public async Task TestGetProperty()
    {
        var (dm, extent) = await ElementControllerTests.CreateExampleExtent();
        var itemsController = new ItemsControllerInternal(dm.WorkspaceLogic, dm.ScopeStorage);
        var found = itemsController.GetPropertyInternal(
            "Data",
            ElementControllerTests.UriTemporaryExtent + "#item1", "name");
        Assert.That(found, Is.Not.Null);
        Assert.That(found!.ToString(), Is.EqualTo("item1"));

        var item1 = extent.element("#item1");
        var item2 = extent.element("#item2");
        var item3 = extent.element("#item3");
            
        Assert.That(item3, Is.Not.Null);
        item3!.set("children", new[] {item1, item2});

        var foundChildren = itemsController.GetPropertyInternal(
            "Data",
            ElementControllerTests.UriTemporaryExtent + "#item3", "children");

        Assert.That(foundChildren, Is.Not.Null);
        Assert.That(foundChildren, Is.InstanceOf<IReflectiveCollection>());
        var asReflectiveCollection = foundChildren as IReflectiveCollection;
        Assert.That(
            asReflectiveCollection!
                .OfType<IElement>()
                .Any(x => x.getOrDefault<string>("name") == "item1"),
            Is.True);

        dm.Dispose();
    }

    [Test]
    public async Task TestUnsetProperty()
    {
        var (dm, example) = await ElementControllerTests.CreateExampleExtent();
        var itemsController = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);

        var item1 = example.element("#item1");
        Assert.That(item1, Is.Not.Null);

        Assert.That(item1!.getOrDefault<string>("name"), Is.EqualTo("item1"));

        itemsController.UnsetProperty(
            WorkspaceNames.WorkspaceData,
            ElementControllerTests.UriTemporaryExtent + "#item1",
            new ItemsController.UnsetPropertyParams {Property = "name"});

        Assert.That(item1.getOrDefault<string>("name"), Is.Null);

        dm.Dispose();
    }

    [Test]
    public async Task TestGetRootElements()
    {
        var (dm, _) = await ElementControllerTests.CreateExampleExtent();

        var itemsController = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);
        var rootElements = itemsController
                               .GetRootElements(
                                   WorkspaceNames.WorkspaceData,
                                   ElementControllerTests.UriTemporaryExtent).Value
                           ?? throw new InvalidOperationException("Should not happen");
            
        Assert.That(rootElements, Is.Not.Null);
        Assert.That(rootElements.RootElements, Is.Not.Null);
        var elements = JsonNode.Parse(rootElements.RootElements) as JsonArray;
        Assert.That(elements, Is.Not.Null);

        var asEnumeration = elements!.ToArray();
        Assert.That(asEnumeration, Is.Not.Null);

        var found = false;
        foreach (var item in asEnumeration.OfType<JsonObject>())
        {
            if ((item["v"] as JsonObject)?["name"]?.ToString() == "name1")
            {
                found = true;
            }
        }

        Assert.That(found, Is.Not.Null);

        dm.Dispose();
    }

    [Test]
    public async Task TestGetRootElementsOrderBy()
    {
        var (dm, _) = await CreateExampleExtentForSorting();

        var itemsController = new ItemsControllerInternal(dm.WorkspaceLogic, dm.ScopeStorage);
        var result = itemsController
                           .GetRootElementsInternal(
                               WorkspaceNames.WorkspaceData,
                               ElementControllerTests.UriTemporaryExtent,
                               null,
                               new QueryFilterParameter()
                               {
                                   OrderBy = "value"
                               })
                
                       ?? throw new InvalidOperationException("Should not happen");
        var elements = result.Elements;
        Assert.That(elements, Is.Not.Null);
        Assert.That(elements!.Count(), Is.GreaterThan(0));
        Assert.That(elements![0].getOrDefault<int>("value"), Is.EqualTo(1));
        Assert.That(elements[1].getOrDefault<int>("value"), Is.EqualTo(4));
        Assert.That(elements[2].getOrDefault<int>("value"), Is.EqualTo(55));

        dm.Dispose();
    }

    [Test]
    public async Task TestGetRootElementsOrderByDescending()
    {
        var (dm, _) = await CreateExampleExtentForSorting();

        var itemsController = new ItemsControllerInternal(dm.WorkspaceLogic, dm.ScopeStorage);
        var result = itemsController
                           .GetRootElementsInternal(
                               WorkspaceNames.WorkspaceData,
                               ElementControllerTests.UriTemporaryExtent,
                               null,
                               new QueryFilterParameter()
                               {
                                   OrderBy = "value",
                                   OrderByDescending = true
                               })

                       ?? throw new InvalidOperationException("Should not happen");

        var elements = result.Elements;
        Assert.That(result.Elements, Is.Not.Null);
        Assert.That(elements!.Count(), Is.GreaterThan(0));
        Assert.That(elements![0].getOrDefault<int>("value"), Is.EqualTo( 55));
        Assert.That(elements[1].getOrDefault<int>("value"), Is.EqualTo(4));
        Assert.That(elements[2].getOrDefault<int>("value"), Is.EqualTo(1));

        dm.Dispose();
    }


    [Test]
    public async Task TestGetRootElementsWithMetaClass()
    {
        var (dm, zipExtent, _, x) = await FormControllerTests.CreateZipExtent();

        var itemsController = new ItemsController(x.WorkspaceLogic, x.ScopeStorage);
        var rootElements = itemsController.GetRootElements(
                                   WorkspaceNames.WorkspaceData,
                                   MvcUrlEncoder.EncodePath(
                                       zipExtent.contextURI()
                                       + "?metaclass=" +
                                       MvcUrlEncoder.EncodePath(
                                           "dm:///types.internal.datenmeister/#DatenMeister.Modules.ZipCodeExample.Model.ZipCode")))
                               .Value
                           ?? throw new InvalidOperationException("Should not happen");
        Assert.That(rootElements, Is.Not.Null);
        Assert.That(rootElements.RootElements, Is.Not.Null);

        var elements = JsonNode.Parse(rootElements.RootElements);
        Assert.That(elements, Is.Not.Null);
            
        dm.Dispose();
    }

    [Test]
    public async Task TestDeleteItems()
    {
        Thread.Sleep(200);
        var (dm, example) = await ElementControllerTests.CreateExampleExtent();

        var itemsController = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);
        var rootElements = example.elements().ToList();
        Assert.That(rootElements, Is.Not.Null);

        var count = rootElements.Count;
        var second = rootElements.ElementAtOrDefault(1) as IObject;
            
        Assert.That(second, Is.Not.Null);
        itemsController.DeleteItem(WorkspaceNames.WorkspaceData, second!.GetUri()!);

        var newRootElements = example.elements().ToList();
        Assert.That(newRootElements.Count, Is.EqualTo(count - 1));

        dm.Dispose();
    }

    [Test]
    public async Task TestSetMetaClass()
    {
        Thread.Sleep(100);
        var (dm, example) = await ElementControllerTests.CreateExampleExtent();

        var itemsController = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);
        var rootElements = example.elements().ToList();
        Assert.That(rootElements, Is.Not.Null);

        var first = rootElements.ElementAtOrDefault(0) as IElement;

        Assert.That(first, Is.Not.Null);

        var metaClass = first!.getMetaClass();
        Assert.That(metaClass, Is.Null);

        var newMetaClass = "dm:///types#metaclass";
        itemsController.SetMetaClass(
            "Data",
            first.GetUri() ?? throw new InvalidOperationException("Uri is not set"),
            new ItemsController.SetMetaClassParams
            {
                MetaClass = newMetaClass
            });

        Assert.That(first.getMetaClass()?.@equals(new MofObjectShadow(newMetaClass)), Is.True);

        dm.Dispose();
    }

    [Test]
    public async Task TestAddReferenceToCollection()
    {
        var (dm, example) = await ElementControllerTests.CreateExampleExtent();

        var itemsController = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);

        var rootElements = example.elements().ToList();
        Assert.That(rootElements, Is.Not.Null);
        var first = rootElements.ElementAtOrDefault(0) as IElement;
        Assert.That(first, Is.Not.Null);

        var list = first!.getOrDefault<IReflectiveCollection?>("reference");
        Assert.That(list == null || list.size() == 0, Is.True);

        itemsController.AddReferenceToCollection(
            "Data",
            ElementControllerTests.UriTemporaryExtent + "#item1",
            new ItemsController.AddReferenceToCollectionParams
            {
                Property = "reference",
                WorkspaceId = "Data",
                ReferenceUri = ElementControllerTests.UriTemporaryExtent + "#item2"
            });

        list = first.getOrDefault<IReflectiveCollection>("reference");
        Assert.That(list.size() == 1, Is.True);

        itemsController.AddReferenceToCollection(
            "Data",
            ElementControllerTests.UriTemporaryExtent + "#item1",
            new ItemsController.AddReferenceToCollectionParams
            {
                Property = "reference",
                ReferenceUri = ElementControllerTests.UriTemporaryExtent + "#item3"
            });

        list = first.getOrDefault<IReflectiveCollection>("reference");
        Assert.That(list.size() == 2, Is.True);

        dm.Dispose();
    }

    [Test]
    public async Task TestSetPropertyReference()
    {
        Thread.Sleep(200);
        var (dm, example) = await ElementControllerTests.CreateExampleExtent();

        var itemsController = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);

        var rootElements = example.elements().ToList();
        Assert.That(rootElements, Is.Not.Null);
        var first = rootElements.ElementAtOrDefault(0) as IElement;
        Assert.That(first, Is.Not.Null);
        Assert.That(first!.getOrDefault<string>("name"), Is.EqualTo("item1"));

        var list = first.getOrDefault<IReflectiveCollection?>("reference");
        Assert.That(list == null || list.size() == 0, Is.True);

        itemsController.SetPropertyReference(
            "Data",
            ElementControllerTests.UriTemporaryExtent + "#item1",
            new ItemsController.SetPropertyReferenceParams
            {
                Property = "reference",
                WorkspaceId = "Data",
                ReferenceUri = ElementControllerTests.UriTemporaryExtent + "#item2"
            });

        var asElement = first.getOrDefault<IElement>("reference");
        Assert.That(asElement, Is.Not.Null);
        Assert.That(asElement.getOrDefault<string>("name"), Is.EqualTo("item2"));
        
        dm.Dispose();
    }

    [Test]
    public async Task TestRemoveReferenceToCollection()
    {
        var (dm, example) = await ElementControllerTests.CreateExampleExtent();

        var itemsController = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);

        var rootElements = example.elements().ToList();
        var first = rootElements.ElementAtOrDefault(0) as IElement;
        Assert.That(first, Is.Not.Null);

        var list = first.get<IReflectiveCollection>("reference");
        var second = example.element("#item2");
        Assert.That(second, Is.Not.Null);
        list.add(second!);

        list = first.get<IReflectiveCollection>("reference");
        Assert.That(list.size() == 1, Is.True);

        itemsController.RemoveReferenceToCollection(
            "Data",
            ElementControllerTests.UriTemporaryExtent + "#item1",
            new ItemsController.RemoveReferenceToCollectionParams
            {
                Property = "reference",
                WorkspaceId = "Data",
                ReferenceUri = ElementControllerTests.UriTemporaryExtent + "#item2"
            });

        list = first.get<IReflectiveCollection>("reference");
        Assert.That(list.size() == 0, Is.True);

        dm.Dispose();
    }

    [Test]
    public async Task TestGetContainer()
    {
        var (dm, extent) = await ElementControllerTests.CreateExampleExtent();

        var item1 = extent.element("item1");
        var item4 = extent.element("item4");
        var item7 = extent.element("item7");

        Assert.That(item1, Is.Not.Null);
        Assert.That(item4, Is.Not.Null);
        Assert.That(item7, Is.Not.Null);

        var itemsController = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);

        // Get the containers of the root items. This element should be the extent and the workspace
        var container1 = itemsController.GetContainer("Data", "dm:///temp#item1").Value;
        Assert.That(container1!.Count, Is.EqualTo(2));
        Assert.That(container1[0].name, Is.EqualTo("Test Extent"));
        Assert.That(container1[0].workspace, Is.EqualTo("Data"));
        Assert.That(container1[0].uri, Is.EqualTo("dm:///temp"));
            
        Assert.That(container1[1].name, Is.EqualTo("Data"));
        Assert.That(container1[1].workspace, Is.EqualTo("Management"));
        Assert.That(container1[1].uri, Is.EqualTo(ExtentManagementHelper.GetUrlOfWorkspace("Data")));

        // Get the containers of the root items. This element should be the item2, extent and the workspace
        var container4 = itemsController.GetContainer("Data", "dm:///temp#item4").Value;
            
        Assert.That(container4!.Count, Is.EqualTo(3));
        Assert.That(container4[0].name, Is.EqualTo("item2"));
        Assert.That(container4[0].workspace, Is.EqualTo("Data"));
            
        Assert.That(container4[1].name, Is.EqualTo("Test Extent"));
        Assert.That(container4[1].workspace, Is.EqualTo("Data"));
            
        Assert.That(container4[2].name, Is.EqualTo("Data"));
        Assert.That(container4[2].workspace, Is.EqualTo("Management"));

        // Get the containers of the root items. This element should be the item4, item2, extent and the workspace
        var container7 = itemsController.GetContainer("Data", "dm:///temp#item7").Value;

        Assert.That(container7!.Count, Is.EqualTo(4));
        Assert.That(container7[0].name, Is.EqualTo("item4"));
        Assert.That(container7[0].workspace, Is.EqualTo("Data"));
            
        Assert.That(container7[1].name, Is.EqualTo("item2"));
        Assert.That(container7[1].workspace, Is.EqualTo("Data"));
            
        Assert.That(container7[2].name, Is.EqualTo("Test Extent"));
        Assert.That(container7[2].workspace, Is.EqualTo("Data"));
            
        Assert.That(container7[3].name, Is.EqualTo("Data"));
        Assert.That(container7[3].workspace, Is.EqualTo("Management"));

        dm.Dispose();
    }
        

    [Test]
    public async Task TestExportXmiOfManagement()
    {
        var dm = await DatenMeisterTests.GetDatenMeisterScope();
            
        var itemsController = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);
        var result = itemsController.ExportXmi(
            WorkspaceNames.WorkspaceManagement, 
            $"{WorkspaceNames.UriExtentWorkspaces}#{TemporaryExtentLogic.WorkspaceName}");
            
        Assert.That(result.Value!.Xmi.Contains(WorkspaceNames.UriTemporaryExtent), Is.True);
    }

    [Test]
    public async Task TestGetRootElementsColumnFilterIncludeOnly()
    {
        var (dm, _) = await CreateExampleExtentForSorting();

        var itemsController = new ItemsControllerInternal(dm.WorkspaceLogic, dm.ScopeStorage);
        var result = itemsController
                         .GetRootElementsInternal(
                             WorkspaceNames.WorkspaceData,
                             ElementControllerTests.UriTemporaryExtent,
                             null,
                             new QueryFilterParameter()
                             {
                                 ColumnsIncludeOnly = "name"
                             })
                     ?? throw new InvalidOperationException("Should not happen");
        var elements = result.Elements;
        Assert.That(elements, Is.Not.Null);
        Assert.That(elements!.Count(), Is.GreaterThan(0));
        Assert.That(elements![0].isSet("name"), Is.True);
        Assert.That(elements![0].isSet("value"), Is.False);

        dm.Dispose();
    }

    [Test]
    public async Task TestGetRootElementsColumnFilterExclude()
    {
        var (dm, _) = await CreateExampleExtentForSorting();

        var itemsController = new ItemsControllerInternal(dm.WorkspaceLogic, dm.ScopeStorage);
        var result = itemsController
                         .GetRootElementsInternal(
                             WorkspaceNames.WorkspaceData,
                             ElementControllerTests.UriTemporaryExtent,
                             null,
                             new QueryFilterParameter()
                             {
                                 ColumnsExclude = "value"
                             })
                     ?? throw new InvalidOperationException("Should not happen");
        var elements = result.Elements;
        Assert.That(elements, Is.Not.Null);
        Assert.That(elements!.Count(), Is.GreaterThan(0));
        Assert.That(elements![0].isSet("name"), Is.True);
        Assert.That(elements![0].isSet("value"), Is.False);

        dm.Dispose();
    }

    [Test]
    public async Task TestSettingOfId()
    {
        var dm = await DatenMeisterTests.GetDatenMeisterScope(
            true,
            DatenMeisterTests.GetIntegrationSettings());
        var extentManager = new ExtentManager(dm.WorkspaceLogic, dm.ScopeStorage);
        var loadedExtent = (await extentManager.LoadExtent(
            new ExtentLoaderConfigs.InMemoryLoaderConfig_Wrapper(InMemoryObject.TemporaryFactory)
            {
                dropExisting = true,
                extentUri = "dm:///test",
            }.GetWrappedElement())).Extent;
        
        Assert.That(loadedExtent, Is.Not.Null);
        loadedExtent!.GetConfiguration().AutoEnumerateType = AutoEnumerateType.Ordinal;
        
        // Check the direct creation to confirm that we have the ids created 
        var factory = new MofFactory(loadedExtent!);
        var issue = factory.create(_IssueMeister.TheOne.__Issue);
        issue.get("id");
        Assert.That(issue.get("id"), Is.Not.Null);
        
        // Now use the ItemsController Function
        var itemsController = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);
        var element = new ItemsController.CreateItemInExtentParams();
        element.MetaClass = _IssueMeister.TheOne.__Issue.Uri;
        element.Properties = new MofObjectAsJson();
        var values = new Dictionary<string, object?>
        {
            { _IssueMeister._Issue.id, new object?[] { false, null } },
            { _IssueMeister._Issue.name, new object[] { true, "Year" } }
        };
        element.Properties.v = values;
        
        itemsController.CreateItemInExtent(WorkspaceNames.WorkspaceData, "dm:///test", element);
        
        // Now find the value in the loaded extent
        var foundElement = loadedExtent!.elements().OfType<IElement>()
            .FirstOrDefault(x => x.getOrDefault<string>(_IssueMeister._Issue.name) == "Year");
        Assert.That(foundElement, Is.Not.Null);
        Assert.That(foundElement!.getOrDefault<string>("id"), Is.Not.Null.Or.Empty);
    }

    [Test]
    public async Task TestSetWithStandardJsonArray()
    {
        var (dm, example) = await ElementControllerTests.CreateExampleExtent();
        var itemsController = new ItemsController(dm.WorkspaceLogic, dm.ScopeStorage);

        var json = """
                   {
                     "id": "item1",
                     "v": {
                       "name": [true, "item1_modified"],
                       "tags": [true, ["red", "green", "blue"]],
                       "emptyList": [true, []]
                     }
                   }
                   """;

        var jsonObject = JsonSerializer.Deserialize<MofObjectAsJson>(json)!;
        var result = itemsController.Set(WorkspaceNames.WorkspaceData, ElementControllerTests.UriTemporaryExtent + "#item1", jsonObject);
        Assert.That(result.Value?.Success, Is.True);

        var item1 = example.element("#item1");
        Assert.That(item1, Is.Not.Null);
        Assert.That(item1!.getOrDefault<string>("name"), Is.EqualTo("item1_modified"));

        var tags = item1.getOrDefault<object>("tags");
        Assert.That(tags, Is.Not.Null);
        Assert.That(tags, Is.InstanceOf<System.Collections.IEnumerable>());
        var tagsList = ((System.Collections.IEnumerable)tags!).OfType<object>().Select(x => x.ToString()).ToList();
        Assert.That(tagsList, Is.EquivalentTo(new[] { "red", "green", "blue" }));

        var emptyList = item1.getOrDefault<object>("emptyList");
        Assert.That(emptyList, Is.Not.InstanceOf<IObject>(), "Empty array should not be deserialized as an IObject");
        if (emptyList != null)
        {
            Assert.That(emptyList, Is.InstanceOf<System.Collections.IEnumerable>());
            var emptyEnumeration = ((System.Collections.IEnumerable)emptyList).OfType<object>().ToList();
            Assert.That(emptyEnumeration, Is.Empty);
        }

        dm.Dispose();
    }

    [Test]
    public async Task TestDeconverterWithStandardJsonArray()
    {
        var dm = await DatenMeisterTests.GetDatenMeisterScope(
            true,
            DatenMeisterTests.GetIntegrationSettings());
        var deconverter = new DirectJsonDeconverter(dm.WorkspaceLogic, dm.ScopeStorage);

        var json = """
                   {
                     "id": "item1",
                     "v": {
                       "name": [true, "item1"],
                       "tags": [true, ["red", "green", "blue"]],
                       "emptyList": [true, []]
                     }
                   }
                   """;

        var jsonObject = JsonSerializer.Deserialize<MofObjectAsJson>(json)!;
        var deconverted = deconverter.ConvertToObject(jsonObject) as IElement;
        Assert.That(deconverted, Is.Not.Null);
        Assert.That(deconverted!.getOrDefault<string>("name"), Is.EqualTo("item1"));

        var tags = deconverted.getOrDefault<object>("tags");
        Assert.That(tags, Is.Not.Null);
        Assert.That(tags, Is.InstanceOf<System.Collections.IEnumerable>());
        var tagsList = ((System.Collections.IEnumerable)tags!).OfType<object>().Select(x => x.ToString()).ToList();
        Assert.That(tagsList, Is.EquivalentTo(new[] { "red", "green", "blue" }));

        var emptyList = deconverted.getOrDefault<object>("emptyList");
        Assert.That(emptyList, Is.Not.Null);
        Assert.That(emptyList, Is.Not.InstanceOf<IObject>(), "Empty array should not be deserialized as an IObject");
        Assert.That(emptyList, Is.InstanceOf<System.Collections.IEnumerable>());
        var emptyEnumeration = ((System.Collections.IEnumerable)emptyList!).OfType<object>().ToList();
        Assert.That(emptyEnumeration, Is.Empty);

        dm.Dispose();
    }

    [Test]
    public async Task TestDeconverterWithArrayContainingReferences()
    {
        var dm = await DatenMeisterTests.GetDatenMeisterScope(
            true,
            DatenMeisterTests.GetIntegrationSettings());
        var deconverter = new DirectJsonDeconverter(dm.WorkspaceLogic, dm.ScopeStorage);

        var json = """
                   {
                     "id": "item1",
                     "v": {
                       "name": [true, "Parent"],
                       "children": [true, [
                         {
                           "id": "local_1",
                           "v": {
                             "name": [true, "Child 1"],
                             "refToSibling": [true, {
                               "r": "#local_2",
                               "id": "local_2"
                             }]
                           }
                         },
                         {
                           "id": "local_2",
                           "v": {
                             "name": [true, "Child 2"]
                           }
                         }
                       ]]
                     }
                   }
                   """;

        var jsonObject = JsonSerializer.Deserialize<MofObjectAsJson>(json)!;
        var deconverted = deconverter.ConvertToObject(jsonObject) as IElement;
        Assert.That(deconverted, Is.Not.Null);

        var children = deconverted!.getOrDefault<object>("children") as System.Collections.IEnumerable;
        Assert.That(children, Is.Not.Null);
        var childList = children!.OfType<IElement>().ToList();
        Assert.That(childList.Count, Is.EqualTo(2));

        var child1 = childList.FirstOrDefault(x => x.getOrDefault<string>("name") == "Child 1");
        var child2 = childList.FirstOrDefault(x => x.getOrDefault<string>("name") == "Child 2");
        Assert.That(child1, Is.Not.Null);
        Assert.That(child2, Is.Not.Null);

        var refToSibling = child1!.getOrDefault<IElement>("refToSibling");
        Assert.That(refToSibling, Is.Not.Null);
        Assert.That(refToSibling!.getOrDefault<string>("name"), Is.EqualTo("Child 2"));
        Assert.That(refToSibling, Is.EqualTo(child2));

        dm.Dispose();
    }

    [Test]
    public async Task TestDeconverterWithArrayContainingNullValues()
    {
        var dm = await DatenMeisterTests.GetDatenMeisterScope(
            true,
            DatenMeisterTests.GetIntegrationSettings());
        var deconverter = new DirectJsonDeconverter(dm.WorkspaceLogic, dm.ScopeStorage);

        var json = """
                   {
                     "id": "local_root",
                     "v": {
                       "name": [true, "Root"],
                       "items": [true, {
                         "0": {
                           "id": "local_1",
                           "v": { "name": [true, "Item 1"] }
                         },
                         "1": null,
                         "2": {
                           "id": "local_3",
                           "v": {
                             "name": [true, "Item 3"],
                             "ref": [true, { "r": "#local_1", "id": "local_1" }]
                           }
                         }
                       }]
                     }
                   }
                   """;

        var jsonObject = JsonSerializer.Deserialize<MofObjectAsJson>(json)!;
        IElement? deconverted = null;
        Assert.DoesNotThrow(() =>
        {
            deconverted = deconverter.ConvertToObject(jsonObject) as IElement;
        });

        Assert.That(deconverted, Is.Not.Null);
        var items = deconverted!.getOrDefault<IReflectiveCollection>("items");
        Assert.That(items, Is.Not.Null);

        dm.Dispose();
    }

    public static async Task<(IDatenMeisterScope, IUriExtent)> CreateExampleExtentForSorting()
    {
        var dm = await DatenMeisterTests.GetDatenMeisterScope(
            true,
            DatenMeisterTests.GetIntegrationSettings());
        var extentManager = new ExtentManager(dm.WorkspaceLogic, dm.ScopeStorage);

        var createdExtent = await extentManager.CreateAndAddXmiExtent(
            ElementControllerTests.UriTemporaryExtent, "./test_element.xmi");
        createdExtent.Extent!.set("name", "Test Extent");

        var factory = new MofFactory(createdExtent.Extent);
        var item1 = factory.create(null).SetProperty("name", "item1").SetProperty("value", 55).SetId("item1");
        var item2 = factory.create(null).SetProperty("name", "item2").SetProperty("value", 4).SetId("item2");
        var item3 = factory.create(null).SetProperty("name", "item3").SetProperty("value", 1).SetId("item3");
        var item4 = factory.create(null).SetProperty("name", "item4").SetId("item4");
        var item5 = factory.create(null).SetProperty("name", "item5").SetId("item5");

        createdExtent.Extent.elements().add(item1);
        createdExtent.Extent.elements().add(item2);
        createdExtent.Extent.elements().add(item3);
        createdExtent.Extent.elements().add(item4);
        createdExtent.Extent.elements().add(item5);

        var extent = createdExtent.Extent;
        return (dm, extent);
    }
}