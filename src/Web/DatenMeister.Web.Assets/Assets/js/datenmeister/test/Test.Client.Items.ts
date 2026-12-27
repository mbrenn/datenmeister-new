import * as ClientExtent from "../client/Extents.js"
import * as ClientActions from "../client/Actions.js"
import * as ClientWorkspace from "../client/Workspace.js"
import * as ClientItems from "../client/Items.js"
import * as Mof from "../Mof.js";
import {EntentType} from "../ApiModels.js";
import * as DatenMeister from "../models/DatenMeister.class.js"
import {_CommonTypes} from "../models/DatenMeister.class.js"
import { _Actions } from "../models/DatenMeister.Actions.Types.js"


import '../../node_modules/chai/register-assert.js';
declare var assert: Chai.AssertStatic;

export function includeTests() {
    describe('Client', function () {
        describe('Items', function () {

            before(async function () {
                await ClientWorkspace.createWorkspace(
                    "Test",
                    "Annotation",
                    {skipIfExisting: true});

                await ClientExtent.createXmi(
                    {
                        extentUri: "dm:///unittest",
                        filePath: "./unittest.xmi",
                        workspace: "Test",
                        skipIfExisting: true
                    });
                
                await ClientActions.refreshTypeIndex(true);                
            });

            it('Get Non-existing item', async function () {
                try {
                    await ClientItems.getObjectByUri("Test", "Does_Not_Exist");
                    assert.isTrue(false, "Should have thrown an exception")
                }
                catch {
                    // We are good
                }                
            });

            it('Create and Delete Item', async function () {
                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                assert.isTrue(result.success, 'Item was not created');
                assert.isTrue(result.itemId !== undefined && result.itemId !== null, "Item id is null");

                const item = await ClientItems.getObjectByUri("Test", result.itemId);
                assert.isTrue(item !== undefined, "Item is not existing");
                assert.isTrue(item.extentUri === "dm:///unittest", "Extent Uri is not correctly set");
                assert.isTrue(item.workspace === "Test", "Workspace is not correctly set");
                await ClientItems.deleteItem("Test", result.itemId);
                assert.isTrue(result.success, "Item was not successful deleted");

                try {
                    await ClientItems.getObjectByUri("Test", result.itemId);
                    assert.isTrue(false, "Item was found when it should not be found");
                }
                catch
                {
                    // Everything good
                }                
            });

            it('Create and Delete All', async function () {
                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                assert.isTrue(result.success, 'Item was not created');

                const item = await ClientItems.getObjectByUri("Test", result.itemId);
                assert.isTrue(item !== undefined, "Item is not existing");

                const result2 = await ClientItems.deleteRootElements("Test", "dm:///unittest");
                assert.isTrue(result2.success, "Deletion of all root Elements did not work");

                try {
                    await ClientItems.getObjectByUri("Test", result.itemId);
                    assert.isTrue(false, "Item was found when it should not be found");
                }
                catch {
                    // Everything good
                }                
            });

            it('Get and Set Properties', async function () {

                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                assert.isTrue(result.success, 'Item was not created');

                await ClientItems.setProperty('Test', '#' + result.itemId, 'name', 'Brenn');
                const property = await ClientItems.getProperty('Test', result.itemId, 'name');
                assert.isTrue(property === 'Brenn', 'Name is not set as "Brenn"');

                const result2 = await ClientItems.deleteRootElements("Test", "dm:///unittest");
                assert.isTrue(result2.success, "Deletion of all root Elements did not work");
            });
            
            it('Get Default Properties', async function () {

                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {
                        metaClass: DatenMeister._CommonTypes._ExtentManager.__ImportSettings_Uri
                    }
                );
                
                assert.isTrue(result.success, 'Item was not created');
                
                // Check, that nothing is set, since we set nothing
                const item = await ClientItems.getObjectByUri("Test", result.itemUrl);
                assert.isFalse(item.isSet(_CommonTypes._ExtentManager._ImportSettings.extentUri));
                assert.isFalse(item.isSet(_CommonTypes._ExtentManager._ImportSettings.workspaceId));
                assert.isFalse(item.isSet(_CommonTypes._ExtentManager._ImportSettings.filePath));
                
                // Check, that we receive the default property
                const workspace = item.get(_CommonTypes._ExtentManager._ImportSettings.workspaceId, Mof.ObjectType.String);
                assert.equal(workspace, "Data");
                
                // Sets the workspaceId to 'Data' and verify that the content is the same and that the item is regarded as being set
                item.set(_CommonTypes._ExtentManager._ImportSettings.workspaceId, "Data");
                assert.isTrue(item.isSet(_CommonTypes._ExtentManager._ImportSettings.workspaceId));
                assert.equal(workspace, item.get(_CommonTypes._ExtentManager._ImportSettings.workspaceId));
                
                // Ok, now set it also on the server and check that it is working correctly
                const result2 = await ClientItems.setProperty('Test', result.itemId, _CommonTypes._ExtentManager._ImportSettings.workspaceId, "Data");
                assert.isTrue(result2.success, "Setting of workspaceId did not work");
                
                // Get the item from the server and check setting
                const item2 = await ClientItems.getObjectByUri("Test", result.itemUrl);
                assert.isTrue(item2.isSet(_CommonTypes._ExtentManager._ImportSettings.workspaceId));
                assert.equal("Data", item2.get(_CommonTypes._ExtentManager._ImportSettings.workspaceId));
                
                // Now do the same setting with extentUri. Set it as 'dm:///testing' on server and retrieve the item
                // confirm that the setting was done correctly
                const result3 = await ClientItems.setProperty('Test', result.itemId, _CommonTypes._ExtentManager._ImportSettings.extentUri, "dm:///testing");
                assert.isTrue(result3.success, "Setting of extentUri did not work");
                const item3 = await ClientItems.getObjectByUri("Test", result.itemUrl);
                assert.isTrue(item3.isSet(_CommonTypes._ExtentManager._ImportSettings.extentUri));
                assert.equal("dm:///testing", item3.get(_CommonTypes._ExtentManager._ImportSettings.extentUri));
                               
                // Delete the root elements
                const result4 = await ClientItems.deleteRootElements("Test", "dm:///unittest");
                assert.isTrue(result4.success, "Deletion of all root Elements did not work");
            })

            it('Get Root Elements', async function () {
                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                const result2 = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                assert.isTrue(result.success, 'Item was not created');
                assert.isTrue(result2.success, 'Item was not created');

                const allItems =
                    (await ClientItems.getRootElements('Test', 'dm:///unittest'))
                        .rootElementsAsObjects;
                assert.equal(allItems.length, 2, "There are less or more items in the root elements");
                for (let n in allItems) {
                    const item = allItems[n];
                    assert.isTrue(item.uri === "dm:///unittest#" + result.itemId
                        || item.uri === "dm:///unittest#" + result2.itemId);
                }

                const result3 = 
                    await ClientItems.deleteRootElements("Test", "dm:///unittest");
                assert.isTrue(result3.success, "Deletion of all root Elements did not work");
            });
            
            it('Set Id', async function () {
                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                assert.isTrue(result.success, 'Item was not created');

                const newResult = await ClientItems.setId('Test', result.itemUrl, 'newId');
                
                const property = await ClientItems.getItemWithNameAndId('Test', newResult.newUri);
                assert.isTrue(property.id === 'newId');

                const result2 = await ClientItems.deleteRootElements("Test", "dm:///unittest");
                assert.isTrue(result2.success, "Deletion of all root Elements did not work");
            });

            it('Get Elements', async function () {
                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                const result2 = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                assert.isTrue(result.success, 'Item was not created');
                assert.isTrue(result2.success, 'Item was not created');

                const allItems = await ClientItems.getElements('dm:///unittest');
                assert.equal(allItems.length, 2, "There are less or more items in the root elements");
                for (let n in allItems) {
                    const item = allItems[n];
                    assert.isTrue(item.uri === "dm:///unittest#" + result.itemId
                        || item.uri === "dm:///unittest#" + result2.itemId);
                }

                const result3 = await ClientItems.deleteRootElements("Test", "dm:///unittest");
                assert.isTrue(result3.success, "Deletion of all root Elements did not work");
            });

            it('Get Elements as Item', async function () {
                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                const result2 = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                assert.isTrue(result.success, 'Item was not created');
                assert.isTrue(result2.success, 'Item was not created');

                const allItems = await ClientItems.getElementsAsItem('dm:///unittest');
                assert.equal(allItems.length, 2, "There are less or more items in the root elements");
                for (let n in allItems) {
                    const item = allItems[n];
                    assert.isTrue(item.uri === "dm:///unittest#" + result.itemId
                        || item.uri === "dm:///unittest#" + result2.itemId);
                }

                const result3 = await ClientItems.deleteRootElements("Test", "dm:///unittest");
                assert.isTrue(result3.success, "Deletion of all root Elements did not work");
            });
            
            it('Get Container', async () => {
                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                const subChild = await ClientItems.createItemAsChild(
                    "Test",
                    "dm:///unittest#" + result.itemId,
                    {property: "packagedElement"}
                );

                const subSubChild = await ClientItems.createItemAsChild(
                    "Test",
                    "dm:///unittest#" + subChild.itemId,
                    {property: "packagedElement"}
                );
                
                const extentContainer = await ClientItems.getContainer(
                    "Test", 
                    "dm:///unittest#" + result.itemId
                );
                
                // Should only be extent and the workspace. First item as the extent
                assert.isTrue(extentContainer.length === 2, "Test 1: Length should be 2");
                assert.isTrue(extentContainer[0].ententType === EntentType.Extent,
                    "Test 2: First item should be Extent");
                assert.isTrue(extentContainer[1].ententType === EntentType.Workspace, 
                    "Test 3: First item should be Workspace");

                const extentContainer2 = await ClientItems.getContainer(
                    "Test",
                    "dm:///unittest#" + result.itemId,
                    true
                );

                // Should only be extent and the workspace. First item as the extent
                assert.isTrue(extentContainer2.length === 3, "Test 4: Length should be 3");
                assert.isTrue(extentContainer2[0].ententType === EntentType.Item,
                    "Test 5: First item should be Item");
                assert.isTrue(extentContainer2[0].uri === "dm:///unittest#" + result.itemId)
                assert.isTrue(extentContainer2[1].ententType === EntentType.Extent,
                    "Test 6: First item should be Extent");
                assert.isTrue(extentContainer2[2].ententType === EntentType.Workspace,
                    "Test 7: First item should be Workspace");

                const extentContainer3 = await ClientItems.getContainer(
                    "Test",
                    "dm:///unittest#" + subSubChild.itemId,
                    true
                );

                // Should only be extent and the workspace. First item as the extent
                assert.isTrue(extentContainer3.length === 5, "Test 8: Length should be 3");
                assert.isTrue(extentContainer3[0].ententType === EntentType.Item,
                    "Test 9: First item should be Item");
                assert.isTrue(extentContainer3[0].uri === "dm:///unittest#" + subSubChild.itemId, "Test 9a")
                assert.isTrue(extentContainer3[1].ententType === EntentType.Item,
                    "Test 10: First item should be Item");
                assert.isTrue(extentContainer3[1].uri === "dm:///unittest#" + subChild.itemId, "Test 10a")
                assert.isTrue(extentContainer3[2].ententType === EntentType.Item,
                    "Test 11: First item should be Item");
                assert.isTrue(extentContainer3[2].uri === "dm:///unittest#" + result.itemId, "Test 11a")
                assert.isTrue(extentContainer3[3].ententType === EntentType.Extent,
                    "Test 12: First item should be Extent");
                assert.isTrue(extentContainer3[4].ententType === EntentType.Workspace,
                    "Test 13: First item should be Workspace");

                const extentContainer4 = await ClientItems.getContainer(
                    "Test",
                    "dm:///unittest#" + subSubChild.itemId
                );

                // Should only be extent and the workspace. First item as the extent
                assert.isTrue(extentContainer4.length === 4, "Test 14: Length should be 4");
                assert.isTrue(extentContainer4[0].ententType === EntentType.Item,
                    "Test 17 First item should be Item");
                assert.isTrue(extentContainer4[0].uri === "dm:///unittest#" + subChild.itemId, 
                    "Test 18")
                assert.isTrue(extentContainer4[1].ententType === EntentType.Item,
                    "Test 19: First item should be Item");
                assert.isTrue(extentContainer4[1].uri === "dm:///unittest#" + result.itemId, 
                    "Test 20")
                assert.isTrue(extentContainer4[2].ententType === EntentType.Extent,
                    "Test 21: First item should be Extent");
                assert.isTrue(extentContainer4[3].ententType === EntentType.Workspace,
                    "Test 22: First item should be Workspace");
            });

            it('Set and get multiple properties', async function () {

                const element = new Mof.DmObject();
                element.set('name', 'Brenn');
                element.set('age', 40);
                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {properties: element}
                );

                let property = await ClientItems.getProperty('Test', result.itemId, 'name');
                assert.equal(property, 'Brenn', 'Name is not set');
                property = await ClientItems.getProperty('Test', result.itemId, 'age');
                assert.equal(property.toString(), '40', 'Age is not set');

                const element2 = new Mof.DmObject();
                element2.set('prename', 'Martin');
                element2.set('zip', 12345);

                await ClientItems.setProperties('Test', result.itemId, element2);

                property = await ClientItems.getProperty('Test', result.itemId, 'prename');
                assert.equal(property, 'Martin', 'Martin is not set');
                property = await ClientItems.getProperty('Test', result.itemId, 'zip');
                assert.equal(property.toString(), '12345', 'Zip is not set');

                const properties = await ClientItems.getObjectByUri('Test', result.itemId);
                assert.isTrue(properties !== undefined && properties !== null, 'properties are not set');
                assert.equal(properties.get('name'), 'Brenn', 'name is not correctly set');
                assert.equal(properties.get('prename'), 'Martin', 'prename is not correctly set');
                assert.equal(properties.get('age').toString(), '40', 'age is not correctly set');
                assert.equal(properties.get('zip').toString(), '12345', 'zip is not correctly set');

                const result3 = await ClientItems.deleteRootElements("Test", "dm:///unittest");
                assert.isTrue(result3.success, "Deletion of all root Elements did not work");
            });

            it('Set Reference Property', async () => {
                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );

                const result2 = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );
                
                await ClientItems.setProperty("Test", result.itemId, "name", "item1");
                await ClientItems.setProperty("Test", result2.itemId, "name", "item2");
                
                let reference = await ClientItems.getProperty("Test", result.itemId, "reference");
                assert.isTrue(reference === undefined || reference === null, "Not set item should be undefined");
                
                const resultSetProperty = await ClientItems.setPropertyReference("Test", result.itemId,
                    {
                        property: "reference",
                        workspaceId: "Test",
                        referenceUri: result2.itemId
                    });
                
                assert.isTrue(resultSetProperty.success === true, "Setting should be a success story");

                reference = await ClientItems.getProperty("Test", result.itemId, "reference");
                assert.isTrue(reference !== undefined, "Item is still undefined");
                assert.isTrue((reference as Mof.DmObject).get("name") === "item2", "Name is not correctly set");                
            });
            
            it('Add Items to Packages and Extent', async () => {
                // First, create a new item in the extent
                const result = 
                    await ClientItems.addToContainer("Test", "dm:///unittest",
                        {
                            metaClass: _CommonTypes._Default.__Package_Uri
                        });
                assert.isTrue(result.success === true, "Adding item to container should be successful");
                assert.isTrue(result.itemId !== undefined, "Item ID should be defined");
                
                const packageItem = await ClientItems.getObjectByUri(result.workspace, result.itemUri);
                assert.isTrue(packageItem !== undefined, "Package item should be defined");
                assert.isTrue(packageItem.metaClass.uri === _CommonTypes._Default.__Package_Uri, "Package item should have correct meta class");
                
                // Now add another child item... This should be then in the property of packaged item
                const result2 = 
                    await ClientItems.addToContainer("Test", packageItem.uri,
                        {
                            metaClass: _Actions.__ClearCollectionAction_Uri
                        });
                assert.isTrue(result2.success === true, "Adding child item to package should be successful");
                assert.isTrue(result2.itemId !== undefined, "Child item ID should be defined");
                
                const actionItem = await ClientItems.getObjectByUri(result.workspace, result2.itemUri);
                assert.isTrue(actionItem !== undefined, "Action item should be defined");
                assert.isTrue(actionItem.metaClass.uri === _Actions.__ClearCollectionAction_Uri, "Action item should have correct meta class");
                
                // Now check if the action item is in the package item
                const packageChildren = await ClientItems.getProperty(
                    packageItem.workspace, packageItem.uri, _CommonTypes._Default._Package.packagedElement);
                assert.isTrue(Array.isArray(packageChildren));
                assert.isTrue(packageChildren.some((child: Mof.DmObject) => child.uri === actionItem.uri), "Action item should be in package children");                
            });
            
            it ( 'Import Xmi', async () =>{
                const result = await ClientItems.createItemInExtent(
                    "Test",
                    "dm:///unittest",
                    {}
                );
                
                await ClientItems.importXmi(
                    "Test", 
                    "dm:///unittest#" + result.itemId, 
                    "child",
                    false,
                    "<item p1:type=\"dm:///types.internal.datenmeister/#IssueMeister.Issue\" state=\"Closed\" name=\"Yes\" xmlns:p1=\"http://www.omg.org/spec/XMI/20131001\" />"
                );
                
                const child = await ClientItems.getProperty(
                    "Test",
                    "dm:///unittest#" + result.itemId,
                    "child"
                );
                
                const asDmObject = child[0] as Mof.DmObject;
                assert.isTrue(asDmObject !== undefined);
                assert.isTrue(asDmObject.get("state", Mof.ObjectType.String) === "Closed");
            });

            after(async function () {
                await ClientExtent.deleteExtent({
                    workspace: "Test",
                    extentUri: "dm:///unittest",
                    skipIfNotExisting: true
                });

                await ClientExtent.deleteExtent({
                    workspace: "Test",
                    extentUri: "dm:///newexisting",
                    skipIfNotExisting: true
                });

                await ClientWorkspace.deleteWorkspace("Test");
            });
        });
    });
}