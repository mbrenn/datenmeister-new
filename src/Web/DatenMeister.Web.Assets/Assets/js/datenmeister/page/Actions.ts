import * as Settings from '../Settings.js'
import * as SIC from '../controls/SelectItemControl.js'
import * as Mof from '../Mof.js'
import * as _DatenMeister from '../models/DatenMeister.class.js'
import { _Actions } from "../models/DatenMeister.Actions.Types.js"
import * as FormActions from '../FormActions.js'
import { loadDefaultModules } from "../actions/DefaultLoader.js"
import * as PathQueryDebugControl from "../controls/PathQueryDebugControl.js"
import * as ElementsTreeView from "../controls/ElementsTreeView.js"

loadDefaultModules();

function attachItemSelectedAlert(control: SIC.SelectItemControl) {
    control.itemSelected.addListener(x => {
        if (x === undefined) {
            alert('No item selected');
        } else {
            alert("Uri:" + x.uri + ", Extent:" + x.extentUri + ", Workspace: " + x.workspace);
        }
    });
}

export async function pageTestTreeView()
{
    const config = {
        workspace: "Types",
        extentUri: Settings.UriExtentInternalTypes
    };
    const treeView = new ElementsTreeView.ElementsTreeView();
    treeView.addEventToNavigateToItem();
    treeView.init("#test_tree_view", config);
}

export async function pageTestFormFields() {
    const action = new Mof.DmObject(_DatenMeister._Forms.__NavigateToFieldsForTestAction_Uri);
    await FormActions.executeActionOnServer(action);
}

export async function pageDebugQueryElements() {
    const control = new PathQueryDebugControl.Control();
    control.init($("#debug_query_elements"));
}

export async function pageOpenSelectItemControl() {
    const selectItemControl = $("#selectitemcontrol");
    selectItemControl.empty();
    const control = new SIC.SelectItemControl();
    attachItemSelectedAlert(control);
    await control.initAsync(selectItemControl);
}

export async function pageOpenSelectItemControlFullBreadcrumb() {
    const selectItemControl = $("#selectitemcontrol");
    selectItemControl.empty();
    const control = new SIC.SelectItemControl();
    attachItemSelectedAlert(control);

    const settings = new SIC.ContainerSettings();
    settings.browseSettings.showExtentInBreadcrumb = true;
    settings.browseSettings.showWorkspaceInBreadcrumb = true;

    await control.initAsync(selectItemControl, settings);
}

export async function pageOpenSelectItemControlWithWorkspace() {
    const selectItemControl = $("#selectitemcontrol");
    selectItemControl.empty();
    const control = new SIC.SelectItemControl();
    attachItemSelectedAlert(control);

    await control.setWorkspaceById("Types");
    await control.initAsync(selectItemControl);
}

export async function pageOpenSelectItemControlWithExtent() {
    const selectItemControl = $("#selectitemcontrol");
    selectItemControl.empty();
    const control = new SIC.SelectItemControl();
    attachItemSelectedAlert(control);

    await control.setExtentByUri("Types", Settings.UriExtentInternalTypes);
    await control.initAsync(selectItemControl);
}

export async function pageOpenSelectItemControlWithItem() {
    const selectItemControl = $("#selectitemcontrol");
    selectItemControl.empty();
    const control = new SIC.SelectItemControl();
    attachItemSelectedAlert(control);

    await control.setItemByUri("Types", Settings.UriExtentInternalTypes + "#DatenMeister.Modules.ZipCodeExample.Model.ZipCode");
    await control.initAsync(selectItemControl);
}

export async function openNavigateToExtentPropertiesViaClientNavigation() {
    const navigate = new Mof.DmObject();
    navigate.setMetaClassByUri(_Actions._ClientActions.__NavigateToExtentClientAction_Uri);
    navigate.set(_Actions._ClientActions._NavigateToExtentClientAction.workspaceId, "TemporaryData");
    navigate.set(_Actions._ClientActions._NavigateToExtentClientAction.extentUri, Settings.UriTemporaryExtent);

    await FormActions.executeClientAction(navigate);
}