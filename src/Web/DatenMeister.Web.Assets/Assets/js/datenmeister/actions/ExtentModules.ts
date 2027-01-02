import * as ApiConnection from "../ApiConnection.js";
import * as Actions from "../client/Actions.js";
import {moveItemInExtentDown, moveItemInExtentUp} from "../client/Actions.Items.js";
import * as ClientExtents from "../client/Extents.js";
import * as ClientForms from "../client/Forms.js";
import * as ClientItems from "../client/Items.js";
import * as FormActions from "../FormActions.js";
import {IFormNavigation} from "../forms/Interfaces.js";
import { SubmitMethod } from "../forms/Forms.js";
import * as _DatenMeister from "../models/DatenMeister.class.js";
import * as Mof from "../Mof.js";
import * as MofArray from "../MofArray.js";
import * as MofSync from "../MofSync.js";
import * as Navigator from "../Navigator.js";
import * as Settings from "../Settings.js";
import _StoreExtentAction = _Actions._StoreExtentAction;
import _ObjectForm = _DatenMeister._Forms._FormTypes._ObjectForm;
import _RowForm = _DatenMeister._Forms._FormTypes._RowForm;
import _ActionFieldData = _DatenMeister._Forms._FieldTypes._ActionFieldData;
import TableForm from "../forms/TableForm.js";
import * as DomPopup from "../DomHelper.Popup.js"
import {_Forms} from "../models/DatenMeister.class.js";
import { _Actions } from "../models/DatenMeister.Actions.Types.js"
import _FormTypes = _Forms._FormTypes;

export function loadModules() {
    FormActions.addModule(new ExtentPropertiesUpdateAction());
    FormActions.addModule(new ExtentCreateNewItemAction());
    FormActions.addModule(new ExtentClearAction());
    FormActions.addModule(new ExtentDeleteAction());
    FormActions.addModule(new ExtentNavigateToAction());
    FormActions.addModule(new ExtentNavigateInPopupAction());
    FormActions.addModule(new ExtentPropertiesAction());
    FormActions.addModule(new ExtentsListViewItemAction());
    FormActions.addModule(new ExtentsListDeleteItemAction());
    FormActions.addModule(new ExtentsListMoveUpItemAction());
    FormActions.addModule(new ExtentsListMoveDownItemAction());
    FormActions.addModule(new ExtentsStoreAction());
    FormActions.addModule(new ExtentXmiExportNavigate());
    FormActions.addModule(new ExtentXmiExport());
    FormActions.addModule(new ExtentXmiImportNavigate());
    FormActions.addModule(new ExtentXmiImport());
}

class ExtentPropertiesUpdateAction extends FormActions.ItemFormActionModuleBase {
    
 
    constructor() {
        super("Extent.Properties.Update");
        this.actionVerb = "Update Extent Properties";
    }

    async loadObject(): Promise<Mof.DmObjectWithSync> {

        let p = new URLSearchParams(window.location.search);

        const workspace = p.get('workspace');
        const extentUri = p.get('extent');

        if (workspace === null || extentUri === null) {
            throw new Error("No workspace or extent given");
        }
        
        return await ClientExtents.getProperties(workspace, extentUri);
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {

        let p = new URLSearchParams(window.location.search);

        if (!p.has("extent") || !p.has("workspace")) {
            alert('There is no extent given');
        } else {
            const workspace = p.get('workspace');
            const extentUri = p.get('extent');
            if (workspace === null || extentUri === null) {
                throw new Error("No workspace or extent given");
            }

            await ClientExtents.setProperties(workspace, extentUri, element);
            Navigator.navigateToExtentItems(workspace, extentUri);
        }
    }
}

enum ButtonType
{
    Save,
    SaveAndReturn,
    SaveAndCreateNext
}

class ExtentCreateNewItemAction extends FormActions.ItemFormActionModuleBase
{
    private isForExtent = false;
    private workspace: string;
    private itemUri: string;
    private metaClass?: string;
    private property?: string;
    private metaclassWorkspace?: string;
    private isList: boolean = true;
    
    constructor() {
        super("Extent.CreateNewItem");
        this.actionVerb = "Create";        
        this.actionVerb = "Save";
    }

    loadParameterFromUrl() {
        let p = new URLSearchParams(window.location.search);
        const workspace = p.get('workspace');
        const itemUri = p.get('item');
        const metaClass = p.get('metaclass');
        const property = p.get('property');
        const metaclassWorkspace = p.get('metaclassworkspace');
        if (workspace === null || itemUri === null) {
            throw new Error('Not all parameters are set correctly (workspace, item, metaclass, metaclassworkspace)');
        }

        this.workspace = workspace;
        this.itemUri = itemUri;
        this.metaClass = metaClass === null ? undefined : metaClass;
        this.property = property === null ? undefined : property;
        this.metaclassWorkspace = metaclassWorkspace === null ? undefined : metaclassWorkspace;

        const isListParameter = p.get('islist');
        if (isListParameter !== null && isListParameter !== undefined) {
            this.isList = isListParameter === 'true';
        }

        this.isForExtent =
            this.property === null || this.property === undefined || this.property === "";
    }

    /**
     * We are loading the default object for the given metaclass and 
     * adds a button to the form to allow the creation of that item and forwarding to 
     * the creation of another item
     * @param metaClass Url of the metaclass to which the form shall be created
     * @returns The form to be used for the item creation. 
     */
    override async loadForm(metaClass:string): Promise<Mof.DmObject> {
        
        this.loadParameterFromUrl();
        
        // Gets the form
        const form = await ClientForms.getDefaultObjectForMetaClass(
            metaClass, "ViewMode.DataManipulation");
        if(form === undefined) {
            throw "The form for the given metaclass could not be found";
        }

        /**
         * Override the isNewItem flag in the form.
         * This is required to create an action, which is a new item, but we need to include references and other
         * properties, which are not available by default for new items.
         * For the actionhandler, we know that it is just working on the temporary objects and does not
         * require copying it into the final object.
         */
        form.set(_DatenMeister._Forms._FormTypes._Form.hideReferencingItems, true);
        
        // Tries to find the first tab and its fields
        const tabs = form.get(_ObjectForm.tab, Mof.ObjectType.Array);
        const firstTab = tabs[0] as Mof.DmObject;
        if(firstTab === undefined){
            throw "The form does not contain any tabs";
        }
        
        const fields = firstTab.get(_RowForm.field, Mof.ObjectType.Array);

        for (const button of [
            {name: 'SaveAndCreateNext', title: 'Save and Create Next'},
            {name: 'SaveAndReturn', title: 'Save and Return'}
        ]) {
            const parameter = new Mof.DmObject();
            parameter.set('name', button.name);

            const actionButton = new Mof.DmObject(_DatenMeister._Forms._FieldTypes.__ActionFieldData_Uri);
            actionButton.set(_ActionFieldData.title, button.title);
            actionButton.set(_ActionFieldData.parameter, parameter);
            actionButton.set(_ActionFieldData.actionName, this.actionName);
            fields.push(actionButton);
        }

        return form;
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {

        let buttonType = ButtonType.Save;
        const name =parameter?.get('name', Mof.ObjectType.String); 
        if(name === 'SaveAndCreateNext') {
            buttonType = ButtonType.SaveAndCreateNext;
        } else if (name === 'SaveAndReturn') {
            buttonType = ButtonType.SaveAndReturn;
        }
        
        if(this.isForExtent) {
            await this.extentCreateItem(element, buttonType);
        }
        else {
            await this.extentCreateItemInProperty(element, buttonType);
        }
    }

    /**
     * Creates a new item in an extent
     * @param element Element which shall be created
     * @param buttonType the clicked button for that method
     */
    async extentCreateItem(element: Mof.DmObject, buttonType?: ButtonType) {

        const newItem = await ClientItems.createItemInExtent(
            this.workspace, this.itemUri,
            {
                metaClass: this.metaClass === null ? "" : this.metaClass,
                properties: element
            }
        );

        if (buttonType === ButtonType.Save) {
            // If user has clicked on the save button (without closing), the form shall just be updated
            Navigator.navigateToItemByUrl(this.workspace, newItem.itemId);
        } else if (buttonType === ButtonType.SaveAndReturn) {
            Navigator.navigateToExtentItems(this.workspace, this.itemUri);
        } else if (buttonType === ButtonType.SaveAndCreateNext) {
            // Recreate a new item, because user clicked on the userdefined item
            Navigator.navigateToCreateNewItemInExtent(this.workspace, this.itemUri, this.metaClass);
        } else {
            alert('Unknown buttontype' + buttonType);
        }
    }

    /**
     * Creates a new item as a child of a property
     * @param element Elements information which will be added
     * @param buttonType the clicked button for that method  
     */
    async extentCreateItemInProperty(element: Mof.DmObject, buttonType?: ButtonType) {
        const result = await ClientItems.createItemAsChild(this.workspace, this.itemUri,
            {
                metaClass: (this.metaClass === undefined || this.metaClass === null) ? "" : this.metaClass,
                property: this.property ?? null,
                asList: this.isList,
                properties: element
            }
        );

        if (buttonType === ButtonType.SaveAndReturn) {
            // Recreate a new item, because user clicked on the userdefined item            
            Navigator.navigateToItemByUrl(this.workspace, this.itemUri);
        } else if (buttonType === ButtonType.SaveAndCreateNext) {
            Navigator.navigateToCreateItemInProperty(this.workspace, this.itemUri, this.metaClass, this.metaclassWorkspace, this.property ?? "", this.isList);
        } else if (buttonType === ButtonType.Save) {
            // If user has clicked on the save button (without closing), the form shall just be updated            
            Navigator.navigateToItemByUrl(result.workspace, result.itemUri);
        } else {
            alert('Unknown buttontype' + buttonType);
        }
    }
}

class ExtentClearAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Extent.Clear");
        this.actionVerb = "Clear Item";
        this.requiresConfirmation = true;
        this.skipSaving = true;
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {

        let extentUri = element.get('uri');
        let workspaceId = element.get('workspaceId');
        
        await ClientExtents.clearExtent(
            {
                workspace: workspaceId, 
                extentUri: extentUri
            }
        );

        Navigator.navigateToExtentProperties(workspaceId, extentUri);
    }
}
    
class ExtentDeleteAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Extent.Delete");
        this.actionVerb = "Delete Extent";
        this.requiresConfirmation = true;
        this.skipSaving = true;
    }
    
    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {

        let extentUri = element.get('uri');
        let workspaceId = element.get('workspaceId');
        const deleteParameter = {
            workspace: workspaceId,
            extentUri: extentUri
        }

        await ApiConnection.deleteRequest(
            Settings.baseUrl + "api/extent/delete",
            deleteParameter
        );
        
        Navigator.navigateToWorkspace(workspaceId);
    }
}

class ExtentNavigateToAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Extent.NavigateTo");
        this.skipSaving = true;
    }
    
    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {

        let extentUri = element.get('uri');
        let workspaceId = element.get('workspaceId');
        Navigator.navigateToExtentItems(workspaceId, extentUri);
    }
}

class ExtentNavigateInPopupAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Extent.NavigateInPopup");
        this.skipSaving = true;
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {

        let extentUri = element.get('uri');
        let workspaceId = element.get('workspaceId');
        
        const clientAction1 = new Mof.DmObject(_Actions._ClientActions.__RenderFormClientAction_Uri);
        clientAction1.set(_Actions._ClientActions._RenderFormClientAction.dataUri, extentUri);
        clientAction1.set(_Actions._ClientActions._RenderFormClientAction.dataWorkspaceId, workspaceId);
        clientAction1.set(_Actions._ClientActions._RenderFormClientAction.formAutoGenerate, true);
        clientAction1.set(_Actions._ClientActions._RenderFormClientAction.formType, _FormTypes._FormType.Collection);
                
        DomPopup.createPopupWindowWithClientActions([clientAction1]);
    }
}

class ExtentPropertiesAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Extent.Properties");
        this.skipSaving = true;
    }
    
    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {

        let extentUri = element.get('uri');
        let workspaceId = element.get('workspaceId');

        document.location.href =
            Settings.baseUrl +
            "ItemAction/Extent.Properties.Navigate/" +
            encodeURIComponent("dm:///forms.internal.datenmeister/#DatenMeister.Extent.Properties") +
            "?workspace=" +
            encodeURIComponent(workspaceId) +
            "&extent=" +
            encodeURIComponent(extentUri);
    }
}


class ExtentsListViewItemAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("ExtentsList.ViewItem");
        this.skipSaving = true;
    }
    
    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {
        Navigator.navigateToItemByUrl(
            form.workspace,
            element.uri);
    }
}


interface IDeleteCallbackData {
    success: boolean;
}

class ExtentsListDeleteItemAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("ExtentsList.DeleteItem");
        this.actionVerb = "Delete Item";
        this.skipSaving = true;
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {

        const data = await ClientItems.deleteItem(form.workspace, element.uri);
        const success = data.success;
        if (success) {
            document.location.reload();
        } else {
            alert('Deletion was not successful.');
        }
    }
}


class ExtentsListMoveUpItemAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("ExtentsList.MoveUpItem");
        this.actionVerb = "Move Up";
        this.skipSaving = true;
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {
        await moveItemInExtentUp(form.workspace, element.extentUri, element.uri);

        // Now reorder the collection and move the selected item up...
        const asCollectionForm = form as TableForm;
        if (asCollectionForm.elements !== undefined) {
            MofArray.moveItemInArrayUpByUri(asCollectionForm.elements, form.workspace, element.uri);
            await asCollectionForm.refreshForm();
        } else {
            document.location.reload();
        }
    }
}


class ExtentsListMoveDownItemAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("ExtentsList.MoveDownItem");
        this.actionVerb = "Move Down";
        this.skipSaving = true;
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {
        await moveItemInExtentDown(form.workspace, element.extentUri, element.uri);
        
        // Now reorder the collection and move the selected item up...
        const asCollectionForm = form as TableForm;
        if (asCollectionForm.elements !== undefined) {
            MofArray.moveItemInArrayDownByUri(asCollectionForm.elements, form.workspace, element.uri);
            await asCollectionForm.refreshForm();
        } else {
            document.location.reload();
        }
    }
}

class ExtentsStoreAction extends FormActions.ItemFormActionModuleBase{
    constructor() {
        super("Extent.Store");
        this.actionVerb = "Store Extent";
        this.skipSaving = true;
    }
    
    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {
        const action = new Mof.DmObject(_Actions.__StoreExtentAction_Uri);
        action.set(_StoreExtentAction.workspaceId, element.get(_DatenMeister._Management._Extent.workspaceId));
        action.set(_StoreExtentAction.extentUri, element.get(_DatenMeister._Management._Extent.uri));

        const actionParams: Actions.ExecuteActionParams =
            {
                parameter: action
            };

        await Actions.executeActionDirectly("Execute", actionParams);
        
        alert('Extent has been stored.');
    }
}

class ExtentXmiExportNavigate extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Extent.ExportXmi.Navigate");
        this.skipSaving = true;
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {
        Navigator.navigateToAction(
            "Extent.ExportXmi",
            "dm:///forms.internal.datenmeister/#DatenMeister.Export.Xmi",
            {
                workspace: element.get(_DatenMeister._Management._Extent.workspaceId),
                extentUri: element.get(_DatenMeister._Management._Extent.uri)
            }
        );
    }
}

class ExtentXmiExport extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Extent.ExportXmi");
    }
    
    async loadObject(): Promise<Mof.DmObjectWithSync>
    {
        let p = new URLSearchParams(window.location.search);

        if (!p.has("extentUri") || !p.has("workspace")) {
            alert('There is no workspace and extentUri given');
            throw 'There is no workspace and extentUri given';
        } else {
            const workspace = p.get('workspace');
            const extentUri = p.get('extentUri');
            if(workspace === null || extentUri === null) {
                throw new Error('workspace or extentUri is undefined');
            }

            // Export the Xmi and stores it into the element
            const exportedXmi = await ClientExtents.exportXmi(workspace, extentUri);
            const result = await MofSync.createTemporaryDmObject(_DatenMeister._CommonTypes._Default.__XmiExportContainer_Uri);            
            result.set(_DatenMeister._CommonTypes._Default._XmiExportContainer.xmi, exportedXmi.xmi);
            return result;
        }
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {
        alert('Nothing to do');
    }
}

class ExtentXmiImportNavigate extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Extent.ImportXmi.Navigate");
        this.skipSaving = true;
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {
        Navigator.navigateToAction(
            "Extent.ImportXmi",
            "dm:///forms.internal.datenmeister/#DatenMeister.Import.Xmi",
            {
                workspace: element.get(_DatenMeister._Management._Extent.workspaceId),
                extentUri: element.get(_DatenMeister._Management._Extent.uri)
            }
        );
    }
}

class ExtentXmiImport extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Extent.ImportXmi");
        this.actionVerb = "Perform Import";
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {
        alert('Now, we do the import');
        let p = new URLSearchParams(window.location.search);

        if (!p.has("extentUri") || !p.has("workspace")) {
            alert('There is no workspace and extentUri given');
            throw 'There is no workspace and extentUri given';
        } else {
            const workspace = p.get('workspace');
            const extentUri = p.get('extentUri');
            if (workspace === undefined || extentUri === undefined || workspace === null || extentUri === null) {
                throw "The workspace or extentUri is undefined via Query Parameter of Url";
            }

            // Export the Xmi and stores it into the element
            const importedXmi =
                await ClientExtents.importXmi(
                    workspace,
                    extentUri,
                    element.get(_DatenMeister._CommonTypes._Default._XmiExportContainer.xmi, Mof.ObjectType.String) ?? "");

            if (importedXmi.success) {
                Navigator.navigateToExtentItems(workspace, extentUri);
            } else {
                alert('Something failed');
            }
        }
    }
}