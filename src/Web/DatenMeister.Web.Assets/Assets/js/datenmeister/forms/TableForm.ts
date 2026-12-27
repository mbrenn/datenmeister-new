import * as InterfacesForms from "./Interfaces.js";
import * as SIC from "../controls/SelectItemControl.js";
import * as Mof from "../Mof.js";
import * as FieldFactory from "./FieldFactory.js";
import {IFormConfiguration} from "./IFormConfiguration.js";
import * as Navigator from '../Navigator.js'
import * as _DatenMeister from "../models/DatenMeister.class.js";
import * as burnJsPopup from "../../burnsystems/burnJsPopup.js"
import * as ClientItem from "../client/Items.js"
import * as ContextMenu from "./TableForm.ContextMenus.js"
import {TableState} from "./TableState.js"
import _FieldData = _DatenMeister._Forms._FieldTypes._FieldData;
import {debugElementToDom} from "../DomHelper.js";
import { Context } from "mocha";
import * as Settings from "../Settings.js";

export interface MenuItemData
{
    cellKeyTitle?: string;
    onCreateDom: (popupResult: burnJsPopup.PopupResult, jQuery: JQuery) => void;
    onSubmitForm?: () => void;
    requireConfirmation?: boolean;

    /**
     * Allows a menuitem to change the button text which is shown as the table header and 
     * allows to replace the '...' in case one of the Menue Items would like to add its own
     * button Text
     * @param query Reflects the button itself
     * @returns true, if the button text was changed
     */
    callbackButtonText?: (query: JQuery) => boolean;
}

export class TableFormParameter {
    shortenFullText: boolean = true;
    allowSortingOfColumn: boolean = true;
    allowFilteringOnProperty: boolean = true;
    allowFreeTextFiltering: boolean = true;
    showFilterQuery: boolean = true;

    /**
     * Flag, whether the settings buttons are shown or not
     */
    showSettingsButtons: boolean = true;

    /**
     * Flag, whether the column settings buttons are shown or not
     */
    showColumnSettingsButtons: boolean = true;

    /**
     * Gets or sets a flag hiding the new buttons
     */
    hideButtonsForNewElements: boolean = false;

    /**
     * MetaClass that is used to filter only upon the items having that specific metaclass
     */
    metaClass: string; 

    hideButtonForTableExport: boolean = false;
}

class TableJQueryCaches {
    /* 
    Stores the overall div which hosts the full Table Form including all Buttons, Headline, Table, etc.
     */
    cacheContainer: JQuery;
    cacheHeadline: JQuery;

    /**
     * Stores the infotext which will contain the message 
     * that is returned from the loader
     */
    cacheLoadingInfoText: JQuery;
    
    /*
    We store the table itself in a container to allow a dedicated scrolling of the table
     */
    cacheTableContainer: JQuery;
    cacheTable: JQuery;
    cacheEmptyDiv: JQuery;
    cacheButtons: JQuery;
    /*
    Stores the empty div which gets filled to provide the type in case the user clicks on 'Create new Item'
     */
    cacheButtonsTypeSelection: JQuery;
    cacheFreeTextField: JQuery;
    /*
    Stores the option top provide some settings and also shows the query text
     */
    cacheSettings: JQuery;
    
    /*
    Stores the button which opens the form settings
     */
    cacheSettingsButton: JQuery;
    cacheQueryText: JQuery;
    cacheQueryDebugLink: JQuery;
    cacheQueryDebugOutput: JQuery;
    parentHtml: JQuery<HTMLElement>;
}

export class TableForm implements InterfacesForms.ICollectionForm, InterfacesForms.IObjectForm {
    /**
     * Flag to enable debug features like the query debug link
     */
    isDebug: boolean = false;

    /**
     * Caches the elements to allow direct manipulation without additional server round-trip
     */
    elements: Array<Mof.DmObject>;

    /**
     * To be set, if only the element's of a property shall be shown
     * the type of the element is retrieved by the tab form
     */
    element: Mof.DmObject;
    extentUri: string;
    formElement: Mof.DmObject | undefined;
    itemUrl: string;
    workspace: string;

    configuration: IFormConfiguration;
    tableParameter: TableFormParameter = new TableFormParameter();
    tableState: TableState = new TableState();
    tableCache: TableJQueryCaches = new TableJQueryCaches();

    pageNavigation: InterfacesForms.IPageNavigation;
    
    getFormElement(): Mof.DmObject {
        if (this.formElement === undefined) {
            throw new Error("Form element is undefined");
        }
        
        return this.formElement;
    }

    /**
     * This callback allows to load the items in case the user has changed the QueryFilterParameters
     */
    callbackLoadItems: (query: Mof.DmObject) => Promise<Array<Mof.DmObject>>;

    firstRun: boolean = true;
    
    constructor(configuration: IFormConfiguration) {
        this.configuration = configuration;
        this.formElement = configuration.formElement;
    }

    /**
     * Refreshes the complete form including the parent item which might contain multiple tables
     */
    async refreshForm(): Promise<void> {

        if (this.configuration.refreshForm !== undefined) {
            await this.configuration.refreshForm();
        } else {
            await this.createFormByCollection(this.tableCache.parentHtml);
        }
    }

    /**
     * Just refreshes the form and performs a reloading of items from the server
     * The query parameters are taken into consideration
     */
    async reloadTable(): Promise<void> {
        const _ = this.updateFilterQueryText();
        await this.createFormByCollection(this.tableCache.parentHtml);
    }

    async refreshTable(): Promise<void> {
        const _ = this.updateFilterQueryText();
        await this.createTable();
    }

    /**
     * Updates the informational text displayed in the table cache UI element.
     * If the provided message is null, undefined, or an empty string, the text is hidden.
     * Otherwise, the text is updated and displayed.
     *
     * @param {string} message The informational text to display. Passing null, undefined, or an empty string will hide the text.
     * @return {void}
     */
    setInfoText(message: string) {
        if (message === null || message === undefined || message === "") {
            this.tableCache.cacheLoadingInfoText.hide();
        } else {
            this.tableCache.cacheLoadingInfoText.show();
            this.tableCache.cacheLoadingInfoText.text(message);
        }
    }

    /**
     * This method just calls the createFormByCollection since a TableForm can 
     * show the extent's elements directly or just the properties of an elemnet
     * @param parent The Html to which the table shall be added
     */
    async createFormByObject(parent: JQuery<HTMLElement>) {
        const tthis = this;
        if(this.configuration.isNewItem)
        {
            parent.append($("<div><em>For new items, the table form will not be shown. </em></div>"));
            return;
        }

        // We need to get a loading mechanism in case the user wants to filter or sort. Unfortunately, the queries are not support
        this.callbackLoadItems = async (query: Mof.DmObject) => {
            // As mentioned, the queries are not supported, so we don't show them
            this.tableParameter.allowSortingOfColumn = false;
            this.tableParameter.allowFilteringOnProperty = false;

            // Loads the properties as a whole
            const property = this.getFormElement().get(_DatenMeister._Forms._FormTypes._TableForm.property, Mof.ObjectType.String);

            const result = await ClientItem.getProperty(tthis.workspace, tthis.itemUrl, property);
            if (Array.isArray(result)) {
                return result;
            }
            else {
                return [];
            }
        };

        return await this.createFormByCollection(parent);
    }

    /**
     * Creates the form by the given collection
     * @param parent The parent html element
     */
    async createFormByCollection(parent: JQuery<HTMLElement>) {
        this.tableCache.parentHtml = parent;
        const formElement = this.getFormElement();

        this.tableParameter.metaClass = (formElement.get('metaClass') as Mof.DmObject)?.uri;

        if (this.configuration.isReadOnly === undefined) {
            this.configuration.isReadOnly = true;
        }

        if (this.callbackLoadItems === undefined) {
            throw "No callbackLoadItems is set";
        }

        // Loads the data
        if (this.firstRun) {
            this.firstRun = false;

            // Check if debug mode is enabled via URL parameter
            const urlParams = new URLSearchParams(window.location.search);
            this.isDebug = urlParams.get('debug') === 'true' || urlParams.get('debug') === '1';

            this.tableCache.cacheContainer = $("<div class='dm-tableform-container'></div>");
            parent.append(this.tableCache.cacheContainer);

            this.tableCache.cacheHeadline = $("<h2><a></a></h2>");
            this.tableCache.cacheHeadline.hide();
            this.tableCache.cacheContainer.append(this.tableCache.cacheHeadline);

            this.tableCache.cacheLoadingInfoText = $("<div class='dm-tableform-loadinginfotext'></div>");
            this.tableCache.cacheLoadingInfoText.hide();
            this.tableCache.cacheContainer.append(this.tableCache.cacheLoadingInfoText);

            this.tableCache.cacheFreeTextField = $("<div class='dm-tableform-freetextform'></div>");
            this.tableCache.cacheContainer.append(this.tableCache.cacheFreeTextField);

            this.tableCache.cacheButtons = $("<div class='dm-tableform-buttons'></div>");
            this.tableCache.cacheContainer.append(this.tableCache.cacheButtons);
            this.tableCache.cacheButtonsTypeSelection = $("<div class='dm-tableform-button-typeselection'></div>");
            this.tableCache.cacheContainer.append(this.tableCache.cacheButtonsTypeSelection);

            this.tableCache.cacheSettings = $("<div class='dm-tableform-settings'><a class='btn btn-secondary'>Tableform Settings</a></div>");

            if (this.tableParameter.showSettingsButtons) {
                this.tableCache.cacheContainer.append(this.tableCache.cacheSettings);
                this.tableCache.cacheSettingsButton = $("<div class='dm-tableform-settings-button'></div>");
                this.tableCache.cacheSettings.append(this.tableCache.cacheSettingsButton);
                await this.initializeTableSettingsButton();
            }

            this.tableCache.cacheQueryText = $('<div class="dm-tableform-querytext"></div>');
            this.tableCache.cacheSettings.append(this.tableCache.cacheQueryText);

            this.tableCache.cacheQueryDebugLink = $('<a class="dm-tableform-debugquery" href="#">Debug Query</a>');
            this.tableCache.cacheQueryDebugLink.on('click', (e) => {
                e.preventDefault();
                this.ShowQueryStatementForDebug();
            });
            if (this.isDebug) {
                this.tableCache.cacheSettings.append(this.tableCache.cacheQueryDebugLink);
            }

            this.tableCache.cacheSettings.append(this.tableCache.cacheQueryDebugOutput = $("<span class=\"dm-tableform-debugquery-content\"></span>"));

            this.tableCache.cacheEmptyDiv = $("<div></div>");
            this.tableCache.cacheContainer.append(this.tableCache.cacheEmptyDiv);

            this.tableCache.cacheTableContainer = $("<div class='dm-tableform-tablecontainer'></div>");
            this.tableCache.cacheContainer.append(this.tableCache.cacheTableContainer);

            this.tableCache.cacheTable = $("<table class='table table-striped table-bordered align-top dm-tableform'></table>");
            this.tableCache.cacheTableContainer.append(this.tableCache.cacheTable);

            // Create filter for freetext
            if (this.tableParameter.allowFreeTextFiltering) {
                // Create freetext
                this.createFreeTextField();
            }

            // Initialize the table state by also creating the empty query
            this.tableState.initialize(-1);

            // Adds the filter on metaclass
            const metaClassFilter = this.formElement?.get(_DatenMeister._Forms._FormTypes._TableForm.metaClass, Mof.ObjectType.Object);
            if (metaClassFilter !== undefined) {
                this.tableState.setMetaClassFilter(metaClassFilter);
            }
        }

        this.elements = await this.callbackLoadItems(this.tableState.queryStatement);

        const headLineText = formElement.get('title') ?? formElement.get('name');
        if (headLineText === "" || headLineText === undefined) {
            this.tableCache.cacheHeadline.hide();
        } else {
            this.tableCache.cacheHeadline.show();
            const headLineLink = $("a", this.tableCache.cacheHeadline);
            headLineLink.text(headLineText);

            // Adds the link of the headline
            if (this.workspace !== undefined && this.extentUri !== undefined) {
                const link = Navigator.getLinkForNavigateToExtentItems(
                    this.workspace, this.extentUri, {metaClass: this.tableParameter.metaClass});
                if (link !== null) {
                    headLineLink.attr(
                        'href', link);
                }
            }
        }

        this.tableCache.cacheButtons.empty();

        // Evaluate the new buttons to create objects
        if (this.tableParameter.hideButtonsForNewElements) {
            this.tableCache.cacheButtons.hide();
        } else {
            this.createRefreshButton();            
            this.createButtonsForNewInstance();
        }

        // Create Query Text
        const _ = this.updateFilterQueryText();

        // Creates the table 
        if (this.elements === undefined) {
            this.elements = [];
        }

        if (!Array.isArray(this.elements)) {
            // Creates an empty table in case a non-array was given
            this.tableCache.cacheEmptyDiv.empty();
            this.tableCache.cacheEmptyDiv.text("Non-Array elements for ListForm: ");
            this.tableCache.cacheEmptyDiv.append($("<em></em>").text((this.elements as any).toString()));

        } else {
            // Creates the table            
            await this.createTable();
        }
    }

    /**
     * Creates the buttons for the new instance
     */
    private createButtonsForNewInstance() {
        const formElement = this.getFormElement();
        
        const property = formElement.get('property');
        const tthis = this;

        if (!formElement.get(_DatenMeister._Forms._FormTypes._TableForm.inhibitNewUnclassifiedItems, Mof.ObjectType.Boolean)) {
            // Creates default unclassified button
            createUnclassifiedButton();
        }

        // Goes through all the elements
        const defaultTypesForNewElements = formElement.getAsArray("defaultTypesForNewElements");
        if (defaultTypesForNewElements !== undefined) {
            for (let n in defaultTypesForNewElements) {
                const inner = defaultTypesForNewElements[n] as Mof.DmObject;
                createButton(
                    inner.get('name', Mof.ObjectType.String),
                    inner.get('metaClass', Mof.ObjectType.Object));
            }
        }

        /**
         * Creates the button to create a new item with the given metaclass and adds it to the button row
         */
        function createUnclassifiedButton() {
            // If user clicks on the button, the user has the opportunity to select the field to be created. 
            const btn = $("<btn class='btn btn-secondary'></btn>");
            const typeSelection = $("<div></div>");
            btn.text("Create new Item");
            btn.on('click', async () => {
                typeSelection.empty();
                const selectItem = new SIC.SelectItemControl();
                const settings = new SIC.ContainerSettings();
                settings.browseSettings.showWorkspaceInBreadcrumb = true;
                settings.browseSettings.showExtentInBreadcrumb = true;
                settings.setButtonText = 'Create new Item';
                selectItem.itemSelected.addListener(
                    selectedItem => {
                        if (tthis.itemUrl === undefined) {
                            document.location.href = Navigator.getLinkForNavigateToCreateNewItemInExtent(
                                tthis.workspace,
                                tthis.extentUri,
                                selectedItem === undefined ? undefined : selectedItem.uri,
                                selectedItem === undefined ? undefined : selectedItem.workspace);
                        } else {
                            document.location.href = Navigator.getLinkForNavigateToCreateItemInProperty(
                                tthis.workspace,
                                tthis.itemUrl,
                                property,
                                selectedItem === undefined ? undefined : selectedItem.uri,
                                selectedItem === undefined ? undefined : selectedItem.workspace);
                        }
                    });

                await selectItem.setWorkspaceById('Types');
                await selectItem.setExtentByUri("Types", Settings.UriExtentInternalTypes);

                await selectItem.initAsync(typeSelection, settings);
            });

            tthis.tableCache.cacheButtons.append(btn);
            tthis.tableCache.cacheButtonsTypeSelection.append(typeSelection);
        }

        /**
         * Creates the button to create a new item with the given metaclass and adds it to the button row
         * @param name - The name of the button
         * @param metaClass - The metaclass of the item to be created
         */
        function createButton(name: string, metaClass?: Mof.DmObject) {
            const metaClassUri = metaClass?.uri;
            const metaClassWorkspace = metaClass?.workspace;

            const btn = $("<btn class='btn btn-secondary'></btn>");
            btn.text("Create " + name);
            btn.on('click', () => {

                // Creates the location to the buttons
                if (property === undefined || property === null) {
                    document.location.href =
                        Navigator.getLinkForNavigateToCreateNewItemInExtent(
                            tthis.workspace,
                            tthis.extentUri,
                            metaClassUri,
                            metaClassWorkspace);
                } else {
                    document.location.href = Navigator.getLinkForNavigateToCreateItemInProperty(tthis.workspace, tthis.itemUrl, property, metaClassUri, "Types");
                }
            });

            tthis.tableCache.cacheButtons.append(btn);
        }
    }

    /**
     * Creates the free text field for filtering
     */
    private createFreeTextField() {
        const tthis = this;

        const inputField = $('<input type="text" placeholder="Filter by Text"></input>');
        inputField.on('input', async () => {
            const value = inputField.val()?.toString();
            if (value === "" || value === undefined || value === null) {
                this.tableState.removeFreeTextFilter();
            } else {
                tthis.tableState.setFreeTextFilter(value);
            }
            await tthis.reloadTable();
        });

        this.tableCache.cacheFreeTextField.append(inputField);
    }

    /**
     * Initializes the table settings button and provides the mechanism to create the table
     * @private
     */
    private async initializeTableSettingsButton()
    {
        $(".btn", this.tableCache.cacheSettings).on('click', async () => {
            const popup = burnJsPopup.createPopup();

            const table = $("<table class='table table-bordered dm-table-nofullwidth align-top dm-tableform'><th>Action</th><th>Parameter</th></table>");
            $(popup.htmlContent).append(table);
            
            const menuItems = this.getMenuItemsForTableSettings();
            menuItems.forEach(menuItem => {
                const tableRow = $("<tr><td class='dm-key'></td><td class='dm-value'></td></tr>");
                const cellKey = $(".dm-key", tableRow);
                const cellValue = $(".dm-value", tableRow);

                menuItem.onCreateDom(popup, cellValue);
                if (menuItem.cellKeyTitle !== undefined) {
                    cellKey.text(menuItem.cellKeyTitle);
                }

                table.append(tableRow);
            });

            // Add submit line
            const submitButton = $("<button class='btn btn-primary' type='button'>Close</button>");
            submitButton.on('click', () => {                
                menuItems.forEach(menuItem => {
                    if (menuItem.onSubmitForm) {
                        menuItem.onSubmitForm();
                    }
                });

                popup.closePopup();
            });
            const submitRow = $("<tr><td></td><td class='dm-value'></td></tr>").append(submitButton);


            $("td.dm-value", submitRow).append(submitButton);
            table.append(submitRow);
        });
    }


    /**
     * Creates a "Refresh" button and appends it to the cache buttons section of the table.
     * The button is set with a click event handler to invoke the table reload operation.
     *
     * @return {void} Does not return any value.
     */
    private createRefreshButton()
    {
        const tthis = this;
        const btn = $("<btn class='btn btn-secondary'>Refresh</btn>");
        btn.on('click', async() => { await tthis.reloadTable();});
        tthis.tableCache.cacheButtons.append(btn);
    }

    /**
     * Gets the menu items for the table settings
     * @private
     */
    private getMenuItemsForTableSettings() : Array<MenuItemData>
    {
        return [
            ContextMenu.createFunctionToLoadCurrentView(this),
            ContextMenu.createFunctionToStoreCurrentView(this)
        ];
    }

    /**
     * Updates the filter query text which describes the current filter settings
     */
    private async updateFilterQueryText() {
        if (this.tableParameter.showFilterQuery) {
            const queryText = await this.getSummaryOfQuery();
            this.tableCache.cacheQueryText.text(queryText);
        }
    }

    /**
    * Creates the table itself that shall be shown
    */
    private async createTable() {
        const formElement = this.getFormElement();
        if (this.tableCache?.cacheTable === undefined) return;
        this.tableCache.cacheTable.empty();

        const fields = formElement.getAsArray("field") as Mof.DmObject[];

        const headerRow = $("<tbody><tr></tr></tbody>");
        const innerRow = $("tr", headerRow);

        // Create the column headlines
        for (const field of fields) {
            // Create the column
            let cell = $("<th></th>");

            const innerTable = $("<table class='dm-tablerow-columnheader'><tr><td class='dm-tablerow-columntitle'></td><td class='dm-tablerow-columnbuttons'></td></tr></table>");
            cell.append(innerTable);

            const titleCell = $(".dm-tablerow-columntitle", innerTable);
            const titleButtons = $(".dm-tablerow-columnbuttons", innerTable);

            // Create the text of the headline
            titleCell.text(field.get(_FieldData.title) ?? field.get(_FieldData._name_));

            if (this.tableParameter.allowSortingOfColumn) {
                this.createSortingButton(field, titleButtons);
            }

            if(this.tableParameter.showColumnSettingsButtons) {
                // Create the column menu
                await this.appendColumnMenus(field, titleButtons);
            }

            innerRow.append(cell);
        }

        this.tableCache.cacheTable.append(headerRow);

        let noItemsWithMetaClass = formElement.get('noItemsWithMetaClass');
        const metaClassFilter = this.tableParameter.metaClass;

        for (const element of this.elements) {
            const elementsMetaClass = element.metaClass?.uri;

            // Check if the element may be shown
            if ((elementsMetaClass && noItemsWithMetaClass) ||
                (metaClassFilter && elementsMetaClass !== metaClassFilter)) {
                continue;
            }

            const row = $("<tr></tr>");

            for (const field of fields) {
                let cell = $("<td></td>");

                const fieldElement = FieldFactory.createField({
                    configuration: this.configuration,
                    field: field,
                    itemUrl: element.uri,
                    isReadOnly: this.configuration.isReadOnly,
                    form: this
                });

                let dom: JQuery;
                if (fieldElement === undefined) {
                    dom = $("<span></span>");
                    dom.text("Field for " + field.get("name", Mof.ObjectType.String) + " not found");
                } else {
                    dom = await fieldElement.createDom(element);
                }

                cell.append(dom);
                row.append(cell);
            }

            this.tableCache.cacheTable.append(row);
        }
    }

    /**
     * Creates a sorting button for the specified field and appends it to the title buttons.
     * The button allows toggling between ascending, descending, and no sorting states.
     *
     * @param field - The field for which the sorting button is created.
     * @param titleButtons - The jQuery element to which the sorting button will be appended.
     */
    private createSortingButton(field: Mof.DmObject, titleButtons: JQuery<HTMLElement>) {
        const fieldCanBeSorted = FieldFactory.canBeSorted(field);

        if (!fieldCanBeSorted) return;

        const fieldName = field.get(_FieldData._name_);
        const orderBy = this.tableState.getOrderBy();
        const isSorted = orderBy?.property === fieldName;
        const isSortedDescending = orderBy?.descending;

        let sortingArrow: JQuery;
        let onClick: () => Promise<void>;

        if (!isSorted) {
            // Starting point, not sorted --> Transition to Sorted
            sortingArrow = $('<span class="dm-tableform-sortbutton">⇅</span>');
            onClick = async () => {
                this.tableState.setOrderBy(fieldName, false);
                await this.reloadTable();
            };
        } else if (isSorted && !isSortedDescending) {
            // Now we are sorted, on next click, we are sorted by descnding
            sortingArrow = $('<span class="dm-tableform-sortbutton">↓</span>');
            onClick = async () => {
                this.tableState.setOrderBy(fieldName, true);
                await this.reloadTable();
            };
        } else if (isSorted && isSortedDescending) {
            // Now we are sorted descending, on next click, we switch back to unsorted
            sortingArrow = $('<span class="dm-tableform-sortbutton">↑</span>');
            
            onClick = async () => {
                this.tableState.removeOrderBy();
                await this.reloadTable();
            };            
        }
        else{
            throw new Error("Unknown sorting state");
        }

        sortingArrow.on('click', onClick);
        titleButtons.append(sortingArrow);
    }

    private async appendColumnMenus(field: Mof.DmObject, cell: JQuery<HTMLElement>) {
        const propertyMenuItems = await this.createPropertyMenuItems(field);
        if (propertyMenuItems.length === 0) {
            return;
        }

        // Now create the button
        let manualButtonContent = false;
        let contextItem = $("<div class='dm-tableform-sortbutton'></div>");
        cell.append(contextItem);

        propertyMenuItems.forEach(menuItem => {
            if (menuItem.callbackButtonText) {
                if (menuItem.callbackButtonText(contextItem)) {
                    manualButtonContent = true;
                }
            }
        });

        // If, no content-driven content is defined, add the three dots
        if (!manualButtonContent) {
            contextItem.text("...");
        }                

        // Defines the callback! 
        contextItem.on('click', () => {
            const popup = burnJsPopup.createPopup();

            const table = $("<table class='table table-bordered dm-table-nofullwidth align-top dm-tableform'><th>Action</th><th>Parameter</th></table>");
            $(popup.htmlContent).append(table);

            propertyMenuItems.forEach(menuItem => {
                const tableRow = $("<tr><td class='dm-key'></td><td class='dm-value'></td></tr>");
                const cellKey = $(".dm-key", tableRow);
                const cellValue = $(".dm-value", tableRow);

                menuItem.onCreateDom(popup, cellValue);
                if (menuItem.cellKeyTitle !== undefined) {
                    cellKey.text(menuItem.cellKeyTitle);
                }

                table.append(tableRow);
            });

            // Add submit line
            const submitButton = $("<button class='btn btn-primary' type='button'>Submit</button>");
            submitButton.on('click', () => {
                propertyMenuItems.forEach(menuItem => {
                    if (menuItem.onSubmitForm) {
                        menuItem.onSubmitForm();
                    }
                });

                popup.closePopup();
            });
            const submitRow = $("<tr><td></td><td class='dm-value'></td></tr>").append(submitButton);


            $("td.dm-value", submitRow).append(submitButton);
            table.append(submitRow);
        });
    }

    async createPropertyMenuItems(field: Mof.DmObject): Promise<MenuItemData[]> {
        let result: MenuItemData[] = [];

        if (field.metaClass !== undefined && field.metaClass !== null && 
            field.metaClass.uri !== _DatenMeister._Forms._FieldTypes.__ActionFieldData_Uri
            && field.metaClass.uri !== _DatenMeister._Forms._FieldTypes.__MetaClassElementFieldData_Uri) {

            result.push(ContextMenu.createFunctionToRemoveAllProperties(this, field));
            
            if (this.tableParameter.allowFilteringOnProperty) {
                result.push(ContextMenu.createFunctionToFilterInProperty(this, field));
            }
        }

        return result;
    }

    /**
     * Shows the query statement for debugging purposes
     */
    ShowQueryStatementForDebug() {
        debugElementToDom(this.tableState.queryStatement, this.tableCache.cacheQueryDebugOutput);
    }

    /**
     * Gets the summary text which is read by the user to understand the effective filtering
     * @returns The summary text
     */
    async getSummaryOfQuery() {
        let result = "";
        let andText = '';
        
        if(this.tableState.overrideQueryItem !== undefined && this.tableState.overrideQueryWorkspace !== undefined) {
            
            const itemResult = await ClientItem.getObjectByUri(this.tableState.overrideQueryWorkspace, this.tableState.overrideQueryItem);
            const name = itemResult.get('name', Mof.ObjectType.String) ?? "Unknown";
            result = 'Stored Query: ' + name;
            return result;
        }

        const orderBy = this.tableState.getOrderBy();
        if (orderBy !== undefined) {
            result += `Order By: ${orderBy.property}`;
            if (orderBy.descending) {
                result += ' (Descending)';
            }

            andText = ' AND ';
        }
        
        const freeTextFilter = this.tableState.getFreeTextFilter();
        if (freeTextFilter !== undefined && freeTextFilter !== "") {
            result += `${andText}Free-Textfilter: ${freeTextFilter}`;
            andText = ' AND ';
        }

        const filterByProperties = this.tableState.getFilterByProperties();
        if (filterByProperties !== undefined) {
            for (let key in filterByProperties) {
                const value = filterByProperties[key];

                result += `${andText + key} is '${value}'`;
                andText = ' AND ';
            }
        }
        
        const limitFilter = this.tableState.getLimit();
        if(limitFilter !== undefined) {
            result += `${andText}Limit: ${limitFilter}`;
            andText = ' AND ';
        }

        if (result === "") {
            return "No Filter";
        }

        return result;
    }
}

export default TableForm