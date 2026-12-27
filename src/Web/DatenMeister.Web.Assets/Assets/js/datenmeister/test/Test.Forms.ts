import * as ClientExtent from "../client/Extents.js";
import * as ClientWorkspace from "../client/Workspace.js";
import * as ClientItems from "../client/Items.js";
import * as ClientForms from "../client/Forms.js";
import * as Mof from "../Mof.js";

import '../../node_modules/chai/register-assert.js';
declare var assert: Chai.AssertStatic;

export function includeTests() {
    describe('Forms', () => {

        let itemUri;

        before(async function () {
            await ClientWorkspace.createWorkspace(
                "Test",
                "Annotation",
                { skipIfExisting: true });

            await ClientExtent.createXmi(
                {
                    extentUri: "dm:///unittest",
                    filePath: "./unittest.xmi",
                    workspace: "Test",
                    skipIfExisting: true
                });

            await ClientItems.deleteRootElements("Test", "dm:///unittest");

            const createdItem = await ClientItems.createItemInExtent('Test', 'dm:///unittest', {});
            itemUri = 'dm:///unittest#' + createdItem.itemId;
            await ClientItems.setProperty(
                'Test', itemUri, 'name', 'NamedElement');

            const createdChild = await ClientItems.createItemAsChild('Test', itemUri, { property: 'packagedElement' });
            const childItem = 'dm:///unittest#' + createdChild.itemId;
            await ClientItems.setProperty(
                'Test', childItem, 'name', 'ChildElement');
        });

        it('Load Default Form for Extents', async () => {
            const form = await ClientForms.getCollectionFormForExtent('Test', 'dm:///unittest', '');
            assert.isTrue(form !== undefined, 'Form was not found');

            const tab = form?.get('tab');
            assert.isTrue(tab !== undefined, 'tabs are not defined');
            assert.isTrue(Array.isArray(tab), 'Tabs is not an array');
            const firstTab = tab[0]
            assert.isTrue(firstTab !== undefined, 'First tab is not defined');

            const fields = firstTab.get('field');
            assert.isTrue(fields !== undefined, 'fields are not defined');
            assert.isTrue(Array.isArray(fields), 'fields is not an array');

            // Check, if any of the field has a name 
            let found = false;
            for (let n in fields) {
                const field = fields[n] as Mof.DmObject;
                if (field.get('name') === 'name') {
                    found = true;
                }
            }

            assert.isTrue(found, 'Field with name was not found');
        });

        it('Load Default Form for Detail', async () => {
            const form = await ClientForms.getObjectFormForItem('Test', itemUri, '');
            assert.isTrue(form !== undefined, 'Form was not found');

            const tab = form?.get('tab');
            assert.isTrue(tab !== undefined, 'tabs are not defined');
            assert.isTrue(Array.isArray(tab), 'Tabs is not an array');
            const firstTab = tab[0]
            assert.isTrue(firstTab !== undefined, 'First tab is not defined');

            const fields = firstTab.get('field');
            assert.isTrue(fields !== undefined, 'fields are not defined');
            assert.isTrue(Array.isArray(fields), 'fields is not an array');

            // Check, if any of the field has a name 
            let found = false;
            for (let n in fields) {
                const field = fields[n] as Mof.DmObject;
                if (field.get('name') === 'name') {
                    found = true;
                }
            }
            assert.isTrue(found, 'Field with name was not found');

            // Check, if we have a metaclass 
            found = false;
            for (let n in fields) {
                const field = fields[n] as Mof.DmObject;
                if (field.metaClass.uri === 'dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.MetaClassElementFieldData') {
                    found = true;
                }
            }

            assert.isTrue(found, 'Fields do not contain a metaclass');

        });

        it('Create Collection Form For Extent', async() => 
        {
            const result =
                await ClientForms.createCollectionFormForExtent("Types", "dm:///types.internal.datenmeister/");
            assert.isTrue(result !== undefined, "Result is undefined");
            assert.isTrue(result.createdForm !== undefined, "createdForm is undefined");
            assert.isTrue(result.createdForm.workspace !== undefined, "workspace is undefined");

            const foundForm = await ClientItems.getItemWithNameAndId(result.createdForm.workspace ?? "", result.createdForm.uri);

            assert.isTrue(foundForm !== undefined, "Form was not found");
            assert.isTrue(foundForm.workspace === "Management", "Form is not in management");
            assert.isTrue(foundForm.metaClassName === "CollectionForm", "Form is not Collection Form");

            await ClientItems.deleteItem(result.createdForm.workspace ?? "", result.createdForm.uri);
        });


        it('Create Object Form For Extent', async () => {
            const result =
                await ClientForms.createObjectFormForItem("Management", "dm:///forms.internal.datenmeister/#ImportManagerFindExtent");
            assert.isTrue(result !== undefined, "Result is undefined");
            assert.isTrue(result.createdForm !== undefined, "createdForm is undefined");
            assert.isTrue(result.createdForm.workspace !== undefined, "workspace is undefined");

            const foundForm = await ClientItems.getItemWithNameAndId(result.createdForm.workspace ?? "", result.createdForm.uri);

            assert.isTrue(foundForm !== undefined, "Form was not found");
            assert.isTrue(foundForm.workspace === "Management", "Form is not in management");
            assert.isTrue(foundForm.metaClassName === "ObjectForm", "Form is not ObjectForm Form");

            await ClientItems.deleteItem(result.createdForm.workspace ?? "", result.createdForm.uri);
        });

        it('Load ViewModes', async () => {
            const viewModes = await ClientForms.getViewModes();
            let found = false;
            for (let n in viewModes.viewModes) {
                const v = viewModes.viewModes[n];
                if (v.get('id') === "ViewMode.Default") {
                    found = true;
                }
            }

            assert.isTrue(found, "The Default viewMode was not found");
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
    })
}