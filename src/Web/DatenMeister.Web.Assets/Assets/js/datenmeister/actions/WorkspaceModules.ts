import * as FormActions from "../FormActions.js"
import * as Mof from "../Mof.js";
import * as MofSync from "../MofSync.js";
import * as ActionClient from "../client/Actions.js";
import {IFormNavigation} from "../forms/Interfaces.js";
import {SubmitMethod} from "../forms/Forms.js";
import * as Settings from "../Settings.js";
import * as _DatenMeister from "../models/DatenMeister.class.js";
import { _Actions } from "../models/DatenMeister.Actions.Types.js"
import * as ItemClient from "../client/Items.js";
import * as FormClient from "../client/Forms.js";
import * as Navigator from "../Navigator.js";

export function loadModules() {
    FormActions.addModule(new WorkspaceExtentXmiCreateNavigateAction());
    FormActions.addModule(new WorkspaceExtentLoadOrCreateNavigateAction());
    FormActions.addModule(new WorkspaceExtentLoadOrCreateAction());
    FormActions.addModule(new WorkspaceExtentLoadOrCreateStep2Action());
    FormActions.addModule(new WorkspaceExtentXmiCreateAction());
}

class WorkspaceExtentXmiCreateNavigateAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Workspace.Extent.Xmi.Create.Navigate");
        this.skipSaving = true;
    }
    
    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {

        const workspaceId = parameter?.get('workspaceId') ?? "";

        document.location.href =
            Settings.baseUrl + "ItemAction/Workspace.Extent.Xmi.Create?metaClass=" +
            encodeURIComponent(_DatenMeister._ExtentLoaderConfigs.__XmiStorageLoaderConfig_Uri) +
            "&workspaceId=" + encodeURIComponent(workspaceId);
    }
}

class WorkspaceExtentLoadOrCreateNavigateAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Workspace.Extent.LoadOrCreate.Navigate");
        this.skipSaving = true;
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {
        const workspaceId = parameter?.get('workspaceId') ?? "";
        document.location.href =
            Settings.baseUrl + "ItemAction/Workspace.Extent.LoadOrCreate?workspaceId=" + encodeURIComponent(workspaceId);
    }
}

class WorkspaceExtentLoadOrCreateAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Workspace.Extent.LoadOrCreate");
        this.actionHeading = 'Create/Load Extent - Select Extent Type';
        this.actionVerb = "Choose Extent Type";
    }
    
    async loadForm(): Promise<Mof.DmObject>{
        return await FormClient.getForm("dm:///forms.internal.datenmeister/#WorkspacesAndExtents.Extent.SelectType");
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {

        let p = new URLSearchParams(window.location.search);
        const workspaceIdParameter = p?.get('workspaceId') ?? "";
        const extentType = await ItemClient.getProperty(element.workspace, element.uri, "extentType") as Mof.DmObject;

        if (extentType === null || extentType === undefined) {
            alert('No Extent Type has been selected');
        } else {
            document.location.href = Settings.baseUrl +
                "ItemAction/Workspace.Extent.LoadOrCreate.Step2" +
                "?metaClass=" + encodeURIComponent(extentType.uri) +
                (workspaceIdParameter !== undefined
                    ? ("&workspaceId=" + encodeURIComponent(workspaceIdParameter))
                    : "");
        }
    }
}

class WorkspaceExtentLoadOrCreateStep2Action extends FormActions.ItemFormActionModuleBase {

    constructor() {
        super("Workspace.Extent.LoadOrCreate.Step2");
        this.actionVerb = "Create/Load Extent";
    }

    async loadObject(): Promise<Mof.DmObjectWithSync> {
        let p = new URLSearchParams(window.location.search);
        const workspaceId= p.get("workspaceId");
        const metaClassUri = p.get("metaClass");
        if(workspaceId === null) throw new Error("WorkspaceId is undefined");
        if(metaClassUri === null) throw new Error("MetaClassUri is undefined");

        const result =
            await MofSync.createTemporaryDmObject(metaClassUri);
        result.set("workspaceId", workspaceId);

        return Promise.resolve(result);
    }
    
    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {
        const extentCreationParameter = new Mof.DmObject();
        extentCreationParameter.set('configuration', element);
        extentCreationParameter.setMetaClassByUri(
            _Actions.__LoadExtentAction_Uri, 
            'Types'
        );

        const result = await ActionClient.executeActionDirectly(
            "Execute",
            {
                parameter: extentCreationParameter
            }
        );

        if (result.success) {
            if (result.resultAsDmObject === undefined) throw Error("Result is not set");
            Navigator.navigateToExtentItems(result.resultAsDmObject.get("workspaceId"), result.resultAsDmObject.get("extentUri"));
        } else {
            alert('Extent was not created successfully:\r\n\r\r\n' + result.reason + "\r\n\r\n" + result.stackTrace);
        }
    }
}


class WorkspaceExtentXmiCreateAction extends FormActions.ItemFormActionModuleBase {
    constructor() {
        super("Workspace.Extent.Xmi.Create");
        this.actionVerb = "Create Xmi Extent";
    }
    
    async loadObject(): Promise<Mof.DmObjectWithSync> {
        let p = new URLSearchParams(window.location.search);
        
        const result = await MofSync.createTemporaryDmObject(_DatenMeister._ExtentLoaderConfigs.__XmiStorageLoaderConfig_Uri);
        result.set("workspaceId", p.get('workspaceId'));

        return Promise.resolve(result);
    }

    async execute(form: IFormNavigation, element: Mof.DmObject, parameter?: Mof.DmObject, submitMethod?: SubmitMethod): Promise<void> {

        const extentCreationParameter = new Mof.DmObject();
        extentCreationParameter.set('configuration', element);
        extentCreationParameter.setMetaClassByUri(
            _Actions.__LoadExtentAction_Uri,'Types');

        const result = await ActionClient.executeActionDirectly(
            "Execute",
            {
                parameter: extentCreationParameter
            }
        );

        if (result.success) {
            let workspace= element.get("workspaceId");
            if(workspace === undefined || workspace === null || workspace === "")
            {
                workspace = Settings.WorkspaceData;
            }
            
            Navigator.navigateToExtentItems(workspace, element.get("extentUri"));
        } else {
            alert(result.reason);
        }
    }
}