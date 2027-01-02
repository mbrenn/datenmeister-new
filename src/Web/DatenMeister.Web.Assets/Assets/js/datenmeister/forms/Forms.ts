import * as Mof from "../Mof.js";
import * as _DatenMeister from "../models/DatenMeister.class.js"
import * as Settings from "../Settings.js";

export namespace FormModel {
    export function createEmptyFormObject() {
        const form = new Mof.DmObject();
        form.metaClass =
            {
                id: _DatenMeister._Forms._FormTypes.__ObjectForm_Uri,
                uri:  _DatenMeister._Forms._FormTypes.__ObjectForm_Uri,
                workspace: Settings.WorkspaceTypes
            };
        
        const detailForm = new Mof.DmObject();
        detailForm.metaClass =
            {
                id: _DatenMeister._Forms._FormTypes.__RowForm_Uri,
                uri: _DatenMeister._Forms._FormTypes.__RowForm_Uri,
                workspace: Settings.WorkspaceTypes
            };

        form.set('tab', [detailForm]);

        return form;
    }
}



// Defines the possible viewmode of a form
export enum FormMode
{
    // The user can not edit the fields and just views the information
    ViewMode,
    // The user can edit the fields and submit these changes
    EditMode
}
