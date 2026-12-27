// Created by DatenMeister.SourcecodeGenerator.TypeScriptInterfaceGenerator Version 1.3.0.0
export namespace _CommonTypes
{
        export class _DateTime
        {
        }

        export const __DateTime_Uri = "dm:///types.internal.datenmeister/#DateTime";
        export namespace _Default
        {
                export class _Package
                {
                    static _name_ = "name";
                    static packagedElement = "packagedElement";
                    static preferredType = "preferredType";
                    static preferredPackage = "preferredPackage";
                    static defaultViewMode = "defaultViewMode";
                }

                export const __Package_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.DefaultTypes.Package";
                export class _XmiExportContainer
                {
                    static xmi = "xmi";
                }

                export const __XmiExportContainer_Uri = "dm:///types.internal.datenmeister/#1c21ea5b-a9ce-4793-b2f9-590ab2c4e4f1";
                export class _XmiImportContainer
                {
                    static xmi = "xmi";
                    static property = "property";
                    static addToCollection = "addToCollection";
                }

                export const __XmiImportContainer_Uri = "dm:///types.internal.datenmeister/#73c8c24e-6040-4700-b11d-c60f2379523a";
        }

        export namespace _ExtentManager
        {
                export class _ImportSettings
                {
                    static filePath = "filePath";
                    static extentUri = "extentUri";
                    static workspaceId = "workspaceId";
                }

                export const __ImportSettings_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentManager.ImportSettings";
                export class _ImportException
                {
                    static message = "message";
                }

                export const __ImportException_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentManager.ImportException";
        }

        export namespace _OSIntegration
        {
                export class _CommandLineApplication
                {
                    static _name_ = "name";
                    static applicationPath = "applicationPath";
                }

                export const __CommandLineApplication_Uri = "dm:///types.internal.datenmeister/#CommonTypes.OSIntegration.CommandLineApplication";
                export class _EnvironmentalVariable
                {
                    static _name_ = "name";
                    static value = "value";
                }

                export const __EnvironmentalVariable_Uri = "dm:///types.internal.datenmeister/#OSIntegration.EnvironmentalVariable";
        }

}

export namespace _DataViews
{
        export class _DataView
        {
            static _name_ = "name";
            static workspaceId = "workspaceId";
            static uri = "uri";
            static viewNode = "viewNode";
        }

        export const __DataView_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.DataViews.DataView";
        export class _ViewNode
        {
            static _name_ = "name";
        }

        export const __ViewNode_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.DataViews.ViewNode";
        export namespace _ComparisonMode
        {
            export const Equal = "Equal";
            export const NotEqual = "NotEqual";
            export const Contains = "Contains";
            export const DoesNotContain = "DoesNotContain";
            export const GreaterThan = "GreaterThan";
            export const GreaterOrEqualThan = "GreaterOrEqualThan";
            export const LighterThan = "LighterThan";
            export const LighterOrEqualThan = "LighterOrEqualThan";
            export const RegexMatch = "RegexMatch";
            export const RegexNoMatch = "RegexNoMatch";
        }

        export enum ___ComparisonMode
        {
            Equal,
            NotEqual,
            Contains,
            DoesNotContain,
            GreaterThan,
            GreaterOrEqualThan,
            LighterThan,
            LighterOrEqualThan,
            RegexMatch,
            RegexNoMatch
        }

        export class _QueryStatement
        {
            static nodes = "nodes";
            static resultNode = "resultNode";
            static _name_ = "name";
        }

        export const __QueryStatement_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.DataViews.QueryStatement";
        export namespace _Row
        {
                export class _RowFilterByFreeTextAnywhere
                {
                    static freeText = "freeText";
                    static input = "input";
                    static propertyName = "propertyName";
                    static _name_ = "name";
                }

                export const __RowFilterByFreeTextAnywhere_Uri = "dm:///types.internal.datenmeister/#5f66ff9a-0a68-4c87-856b-5921c7cae628";
                export class _RowFilterByPropertyValueNode
                {
                    static input = "input";
                    static property = "property";
                    static value = "value";
                    static comparisonMode = "comparisonMode";
                    static _name_ = "name";
                }

                export const __RowFilterByPropertyValueNode_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.DataViews.FilterByPropertyValueNode";
                export class _RowOrderByNode
                {
                    static input = "input";
                    static propertyName = "propertyName";
                    static orderDescending = "orderDescending";
                    static _name_ = "name";
                }

                export const __RowOrderByNode_Uri = "dm:///types.internal.datenmeister/#e6948145-e1b7-4542-84e5-269dab1aa4c9";
                export class _RowFilterOnPositionNode
                {
                    static input = "input";
                    static amount = "amount";
                    static position = "position";
                    static _name_ = "name";
                }

                export const __RowFilterOnPositionNode_Uri = "dm:///types.internal.datenmeister/#d705b34b-369f-4b44-9a00-013e1daa759f";
                export class _RowFlattenNode
                {
                    static input = "input";
                    static _name_ = "name";
                }

                export const __RowFlattenNode_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.DataViews.FlattenNode";
                export class _RowFilterByMetaclassNode
                {
                    static input = "input";
                    static metaClass = "metaClass";
                    static includeInherits = "includeInherits";
                    static _name_ = "name";
                }

                export const __RowFilterByMetaclassNode_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.DataViews.FilterByMetaclassNode";
        }

        export namespace _Column
        {
                export class _ColumnFilterIncludeOnlyNode
                {
                    static columnNamesComma = "columnNamesComma";
                    static input = "input";
                    static _name_ = "name";
                }

                export const __ColumnFilterIncludeOnlyNode_Uri = "dm:///types.internal.datenmeister/#00d223b8-4335-4ee3-9359-92354e2d669d";
                export class _ColumnFilterExcludeNode
                {
                    static columnNamesComma = "columnNamesComma";
                    static input = "input";
                    static _name_ = "name";
                }

                export const __ColumnFilterExcludeNode_Uri = "dm:///types.internal.datenmeister/#abca8647-18d7-4322-a803-2e3e1cd123d7";
        }

        export namespace _Source
        {
                export class _SelectByExtentNode
                {
                    static extentUri = "extentUri";
                    static workspaceId = "workspaceId";
                    static _name_ = "name";
                }

                export const __SelectByExtentNode_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.DataViews.SelectByExtentNode";
                export class _SelectByPathNode
                {
                    static workspaceId = "workspaceId";
                    static path = "path";
                    static _name_ = "name";
                }

                export const __SelectByPathNode_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.DataViews.SelectByPathNode";
                export class _DynamicSourceNode
                {
                    static nodeName = "nodeName";
                    static _name_ = "name";
                }

                export const __DynamicSourceNode_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.DataViews.DynamicSourceNode";
                export class _SelectByWorkspaceNode
                {
                    static workspaceId = "workspaceId";
                    static _name_ = "name";
                }

                export const __SelectByWorkspaceNode_Uri = "dm:///types.internal.datenmeister/#a7276e99-351c-4aed-8ff1-a4b5ee45b0db";
                export class _SelectFromAllWorkspacesNode
                {
                    static _name_ = "name";
                }

                export const __SelectFromAllWorkspacesNode_Uri = "dm:///types.internal.datenmeister/#a890d5ec-2686-4f18-9f9f-7037c7fe226a";
        }

        export namespace _Node
        {
                export class _ReferenceViewNode
                {
                    static workspaceId = "workspaceId";
                    static itemUri = "itemUri";
                    static _name_ = "name";
                }

                export const __ReferenceViewNode_Uri = "dm:///types.internal.datenmeister/#e80d4c64-a68e-44a7-893d-1a5100a80370";
        }

        export class _ValueItem
        {
            static value = "value";
        }

        export const __ValueItem_Uri = "dm:///types.internal.datenmeister/#4394a28a-0def-4030-b5d0-7a1b5b01c91b";
        export namespace _Transformation
        {
                export class _SelectByFullNameNode
                {
                    static input = "input";
                    static path = "path";
                    static _name_ = "name";
                }

                export const __SelectByFullNameNode_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.DataViews.SelectByFullNameNode";
                export class _SelectByProperty
                {
                    static input = "input";
                    static propertyName = "propertyName";
                    static _name_ = "name";
                }

                export const __SelectByProperty_Uri = "dm:///types.internal.datenmeister/#2a5ac57c-e5d2-498b-b575-7b07354e2645";
        }

}

export namespace _Reports
{
        export class _ReportDefinition
        {
            static _name_ = "name";
            static title = "title";
            static elements = "elements";
        }

        export const __ReportDefinition_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Reports.ReportDefinition";
        export class _ReportInstanceSource
        {
            static _name_ = "name";
            static workspaceId = "workspaceId";
            static path = "path";
        }

        export const __ReportInstanceSource_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Reports.ReportInstanceSource";
        export class _ReportInstance
        {
            static _name_ = "name";
            static reportDefinition = "reportDefinition";
            static sources = "sources";
        }

        export const __ReportInstance_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Reports.ReportInstance";
        export class _AdocReportInstance
        {
            static _name_ = "name";
            static reportDefinition = "reportDefinition";
            static sources = "sources";
        }

        export const __AdocReportInstance_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Reports.Adoc.AdocReportInstance";
        export class _HtmlReportInstance
        {
            static cssFile = "cssFile";
            static cssStyleSheet = "cssStyleSheet";
            static _name_ = "name";
            static reportDefinition = "reportDefinition";
            static sources = "sources";
        }

        export const __HtmlReportInstance_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Reports.Html.HtmlReportInstance";
        export namespace _DescendentMode
        {
            export const None = "None";
            export const Inline = "Inline";
            export const PerPackage = "PerPackage";
        }

        export enum ___DescendentMode
        {
            None,
            Inline,
            PerPackage
        }

        export class _SimpleReportConfiguration
        {
            static _name_ = "name";
            static showDescendents = "showDescendents";
            static rootElement = "rootElement";
            static showRootElement = "showRootElement";
            static showMetaClasses = "showMetaClasses";
            static showFullName = "showFullName";
            static form = "form";
            static descendentMode = "descendentMode";
            static typeMode = "typeMode";
            static workspaceId = "workspaceId";
        }

        export const __SimpleReportConfiguration_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Reports.Simple.SimpleReportConfiguration";
        export namespace _Elements
        {
                export class _ReportElement
                {
                    static _name_ = "name";
                }

                export const __ReportElement_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Reports.ReportElement";
                export class _ReportHeadline
                {
                    static title = "title";
                    static _name_ = "name";
                }

                export const __ReportHeadline_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Reports.ReportHeadline";
                export class _ReportParagraph
                {
                    static paragraph = "paragraph";
                    static cssClass = "cssClass";
                    static viewNode = "viewNode";
                    static evalProperties = "evalProperties";
                    static evalParagraph = "evalParagraph";
                    static _name_ = "name";
                }

                export const __ReportParagraph_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Reports.ReportParagraph";
                export class _ReportTable
                {
                    static cssClass = "cssClass";
                    static viewNode = "viewNode";
                    static form = "form";
                    static evalProperties = "evalProperties";
                    static _name_ = "name";
                }

                export const __ReportTable_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Reports.ReportTable";
                export namespace _ReportTableForTypeMode
                {
                    export const PerType = "PerType";
                    export const AllTypes = "AllTypes";
                }

                export enum ___ReportTableForTypeMode
                {
                    PerType,
                    AllTypes
                }

                export class _ReportLoop
                {
                    static viewNode = "viewNode";
                    static elements = "elements";
                    static _name_ = "name";
                }

                export const __ReportLoop_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Reports.ReportLoop";
                export class _ReportLogEntry
                {
                    static cssClass = "cssClass";
                    static _name_ = "name";
                }

                export const __ReportLogEntry_Uri = "dm:///types.internal.datenmeister/#4ffffe96-09fa-427f-ae28-269074b1f31e";
        }

}

export namespace _ExtentLoaderConfigs
{
        export class _ExtentLoaderConfig
        {
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __ExtentLoaderConfig_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentLoaderConfigs.ExtentLoaderConfig";
        export class _ExcelLoaderConfig
        {
            static fixRowCount = "fixRowCount";
            static fixColumnCount = "fixColumnCount";
            static filePath = "filePath";
            static sheetName = "sheetName";
            static offsetRow = "offsetRow";
            static offsetColumn = "offsetColumn";
            static countRows = "countRows";
            static countColumns = "countColumns";
            static hasHeader = "hasHeader";
            static tryMergedHeaderCells = "tryMergedHeaderCells";
            static onlySetColumns = "onlySetColumns";
            static idColumnName = "idColumnName";
            static skipEmptyRowsCount = "skipEmptyRowsCount";
            static columns = "columns";
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __ExcelLoaderConfig_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentLoaderConfigs.ExcelLoaderConfig";
        export class _ExcelReadOnlyLoaderConfig
        {
            static fixRowCount = "fixRowCount";
            static fixColumnCount = "fixColumnCount";
            static filePath = "filePath";
            static sheetName = "sheetName";
            static offsetRow = "offsetRow";
            static offsetColumn = "offsetColumn";
            static countRows = "countRows";
            static countColumns = "countColumns";
            static hasHeader = "hasHeader";
            static tryMergedHeaderCells = "tryMergedHeaderCells";
            static onlySetColumns = "onlySetColumns";
            static idColumnName = "idColumnName";
            static skipEmptyRowsCount = "skipEmptyRowsCount";
            static columns = "columns";
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __ExcelReadOnlyLoaderConfig_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentLoaderConfigs.ExcelReferenceLoaderConfig";
        export class _ExcelConvertToXmiOnceConfig
        {
            static xmiFilePath = "xmiFilePath";
            static fixRowCount = "fixRowCount";
            static fixColumnCount = "fixColumnCount";
            static filePath = "filePath";
            static sheetName = "sheetName";
            static offsetRow = "offsetRow";
            static offsetColumn = "offsetColumn";
            static countRows = "countRows";
            static countColumns = "countColumns";
            static hasHeader = "hasHeader";
            static tryMergedHeaderCells = "tryMergedHeaderCells";
            static onlySetColumns = "onlySetColumns";
            static idColumnName = "idColumnName";
            static skipEmptyRowsCount = "skipEmptyRowsCount";
            static columns = "columns";
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __ExcelConvertToXmiOnceConfig_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentLoaderConfigs.ExcelImportLoaderConfig";
        export class _ExcelFullSyncLoaderConfig
        {
            static fixRowCount = "fixRowCount";
            static fixColumnCount = "fixColumnCount";
            static filePath = "filePath";
            static sheetName = "sheetName";
            static offsetRow = "offsetRow";
            static offsetColumn = "offsetColumn";
            static countRows = "countRows";
            static countColumns = "countColumns";
            static hasHeader = "hasHeader";
            static tryMergedHeaderCells = "tryMergedHeaderCells";
            static onlySetColumns = "onlySetColumns";
            static idColumnName = "idColumnName";
            static skipEmptyRowsCount = "skipEmptyRowsCount";
            static columns = "columns";
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __ExcelFullSyncLoaderConfig_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentLoaderConfigs.ExcelExtentLoaderConfig";
        export class _InMemoryLoaderConfig
        {
            static isLinkedList = "isLinkedList";
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __InMemoryLoaderConfig_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentLoaderConfigs.InMemoryLoaderConfig";
        export class _XmlReferenceLoaderConfig
        {
            static filePath = "filePath";
            static keepNamespaces = "keepNamespaces";
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __XmlReferenceLoaderConfig_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentLoaderConfigs.XmlReferenceLoaderConfig";
        export class _ExtentFileLoaderConfig
        {
            static filePath = "filePath";
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __ExtentFileLoaderConfig_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentLoaderConfigs.ExtentFileLoaderConfig";
        export class _XmiStorageLoaderConfig
        {
            static filePath = "filePath";
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __XmiStorageLoaderConfig_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentLoaderConfigs.XmiStorageLoaderConfig";
        export class _CsvExtentLoaderConfig
        {
            static settings = "settings";
            static filePath = "filePath";
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __CsvExtentLoaderConfig_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentLoaderConfigs.CsvExtentLoaderConfig";
        export class _CsvSettings
        {
            static encoding = "encoding";
            static hasHeader = "hasHeader";
            static separator = "separator";
            static columns = "columns";
            static metaclassUri = "metaclassUri";
            static trimCells = "trimCells";
        }

        export const __CsvSettings_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ExtentLoaderConfigs.CsvSettings";
        export class _ExcelHierarchicalColumnDefinition
        {
            static _name_ = "name";
            static metaClass = "metaClass";
            static property = "property";
        }

        export const __ExcelHierarchicalColumnDefinition_Uri = "dm:///types.internal.datenmeister/#ExtentLoaderConfigs.ExcelHierarchicalColumnDefinition";
        export class _ExcelHierarchicalLoaderConfig
        {
            static hierarchicalColumns = "hierarchicalColumns";
            static skipElementsForLastLevel = "skipElementsForLastLevel";
            static fixRowCount = "fixRowCount";
            static fixColumnCount = "fixColumnCount";
            static filePath = "filePath";
            static sheetName = "sheetName";
            static offsetRow = "offsetRow";
            static offsetColumn = "offsetColumn";
            static countRows = "countRows";
            static countColumns = "countColumns";
            static hasHeader = "hasHeader";
            static tryMergedHeaderCells = "tryMergedHeaderCells";
            static onlySetColumns = "onlySetColumns";
            static idColumnName = "idColumnName";
            static skipEmptyRowsCount = "skipEmptyRowsCount";
            static columns = "columns";
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __ExcelHierarchicalLoaderConfig_Uri = "dm:///types.internal.datenmeister/#ExtentLoaderConfigs.ExcelHierarchicalLoaderConfig";
        export class _ExcelColumn
        {
            static header = "header";
            static _name_ = "name";
        }

        export const __ExcelColumn_Uri = "dm:///types.internal.datenmeister/#6ff62c94-2eaf-4bd3-aa98-16e3d9b0be0a";
        export class _EnvironmentalVariableLoaderConfig
        {
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __EnvironmentalVariableLoaderConfig_Uri = "dm:///types.internal.datenmeister/#10151dfc-f18b-4a58-9434-da1be1e030a3";
        export namespace _ExtentLoaderImportType
        {
            export const NoSync = "NoSync";
            export const ReadOnlySync = "ReadOnlySync";
            export const BidirectionalSync = "BidirectionalSync";
        }

        export enum ___ExtentLoaderImportType
        {
            NoSync,
            ReadOnlySync,
            BidirectionalSync
        }

}

export namespace _Forms
{
        export class _SortingOrder
        {
            static _name_ = "name";
            static isDescending = "isDescending";
        }

        export const __SortingOrder_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.SortingOrder";
        export class _DefaultTypeForNewElement
        {
            static _name_ = "name";
            static metaClass = "metaClass";
            static parentProperty = "parentProperty";
        }

        export const __DefaultTypeForNewElement_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.DefaultTypeForNewElement";
        export class _ViewMode
        {
            static _name_ = "name";
            static id = "id";
            static defaultExtentType = "defaultExtentType";
        }

        export const __ViewMode_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.ViewModes.ViewMode";
        export class _NavigateToFieldsForTestAction
        {
            static _name_ = "name";
            static isDisabled = "isDisabled";
        }

        export const __NavigateToFieldsForTestAction_Uri = "dm:///types.internal.datenmeister/#ba1403c9-20cd-487d-8147-3937889deeb0";
        export namespace _FormTypes
        {
                export namespace _FormType
                {
                    export const Object = "Object";
                    export const Collection = "Collection";
                    export const Row = "Row";
                    export const Table = "Table";
                    export const ObjectExtension = "ObjectExtension";
                    export const CollectionExtension = "CollectionExtension";
                    export const RowExtension = "RowExtension";
                    export const TableExtension = "TableExtension";
                    export const Decoupled = "Decoupled";
                }

                export enum ___FormType
                {
                    Object,
                    Collection,
                    Row,
                    Table,
                    ObjectExtension,
                    CollectionExtension,
                    RowExtension,
                    TableExtension,
                    Decoupled
                }

                export class _Form
                {
                    static _name_ = "name";
                    static title = "title";
                    static isReadOnly = "isReadOnly";
                    static isAutoGenerated = "isAutoGenerated";
                    static hideMetaInformation = "hideMetaInformation";
                    static originalUri = "originalUri";
                    static originalWorkspace = "originalWorkspace";
                    static creationProtocol = "creationProtocol";
                    static hideReferencingItems = "hideReferencingItems";
                }

                export const __Form_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.Form";
                export class _RowForm
                {
                    static buttonApplyText = "buttonApplyText";
                    static allowNewProperties = "allowNewProperties";
                    static defaultWidth = "defaultWidth";
                    static defaultHeight = "defaultHeight";
                    static field = "field";
                    static _name_ = "name";
                    static title = "title";
                    static isReadOnly = "isReadOnly";
                    static isAutoGenerated = "isAutoGenerated";
                    static hideMetaInformation = "hideMetaInformation";
                    static originalUri = "originalUri";
                    static originalWorkspace = "originalWorkspace";
                    static creationProtocol = "creationProtocol";
                    static hideReferencingItems = "hideReferencingItems";
                }

                export const __RowForm_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.RowForm";
                export class _TableForm
                {
                    static property = "property";
                    static metaClass = "metaClass";
                    static includeDescendents = "includeDescendents";
                    static noItemsWithMetaClass = "noItemsWithMetaClass";
                    static inhibitNewItems = "inhibitNewItems";
                    static inhibitDeleteItems = "inhibitDeleteItems";
                    static inhibitEditItems = "inhibitEditItems";
                    static defaultTypesForNewElements = "defaultTypesForNewElements";
                    static fastViewFilters = "fastViewFilters";
                    static field = "field";
                    static sortingOrder = "sortingOrder";
                    static viewNode = "viewNode";
                    static autoGenerateFields = "autoGenerateFields";
                    static duplicatePerType = "duplicatePerType";
                    static dataUrl = "dataUrl";
                    static inhibitNewUnclassifiedItems = "inhibitNewUnclassifiedItems";
                    static _name_ = "name";
                    static title = "title";
                    static isReadOnly = "isReadOnly";
                    static isAutoGenerated = "isAutoGenerated";
                    static hideMetaInformation = "hideMetaInformation";
                    static originalUri = "originalUri";
                    static originalWorkspace = "originalWorkspace";
                    static creationProtocol = "creationProtocol";
                    static hideReferencingItems = "hideReferencingItems";
                }

                export const __TableForm_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.TableForm";
                export class _CollectionForm
                {
                    static tab = "tab";
                    static autoTabs = "autoTabs";
                    static field = "field";
                    static _name_ = "name";
                    static title = "title";
                    static isReadOnly = "isReadOnly";
                    static isAutoGenerated = "isAutoGenerated";
                    static hideMetaInformation = "hideMetaInformation";
                    static originalUri = "originalUri";
                    static originalWorkspace = "originalWorkspace";
                    static creationProtocol = "creationProtocol";
                    static hideReferencingItems = "hideReferencingItems";
                }

                export const __CollectionForm_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.CollectionForm";
                export class _ObjectForm
                {
                    static tab = "tab";
                    static autoTabs = "autoTabs";
                    static _name_ = "name";
                    static title = "title";
                    static isReadOnly = "isReadOnly";
                    static isAutoGenerated = "isAutoGenerated";
                    static hideMetaInformation = "hideMetaInformation";
                    static originalUri = "originalUri";
                    static originalWorkspace = "originalWorkspace";
                    static creationProtocol = "creationProtocol";
                    static hideReferencingItems = "hideReferencingItems";
                }

                export const __ObjectForm_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.ObjectForm";
                export class _FormAssociation
                {
                    static _name_ = "name";
                    static formType = "formType";
                    static metaClass = "metaClass";
                    static extentType = "extentType";
                    static viewModeId = "viewModeId";
                    static parentMetaClass = "parentMetaClass";
                    static parentProperty = "parentProperty";
                    static form = "form";
                    static debugActive = "debugActive";
                    static workspaceId = "workspaceId";
                    static extentUri = "extentUri";
                    static includeGeneralization = "includeGeneralization";
                }

                export const __FormAssociation_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.FormAssociation";
        }

        export namespace _FieldTypes
        {
                export class _FieldData
                {
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __FieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.FieldData";
                export class _DropDownByQueryData
                {
                    static query = "query";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __DropDownByQueryData_Uri = "dm:///types.internal.datenmeister/#8bb3e235-beed-4eb7-a95e-b5cfa4417bd2";
                export class _DropDownByCollection
                {
                    static defaultWorkspace = "defaultWorkspace";
                    static collection = "collection";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __DropDownByCollection_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.DropDownByCollection";
                export class _UriReferenceFieldData
                {
                    static defaultWorkspace = "defaultWorkspace";
                    static defaultExtent = "defaultExtent";
                }

                export const __UriReferenceFieldData_Uri = "dm:///types.internal.datenmeister/#26a9c433-ead8-414b-9a8e-bb5a1a8cca00";
                export class _FullNameFieldData
                {
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __FullNameFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.FullNameFieldData";
                export class _CheckboxListTaggingFieldData
                {
                    static values = "values";
                    static separator = "separator";
                    static containsFreeText = "containsFreeText";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __CheckboxListTaggingFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.CheckboxListTaggingFieldData";
                export class _NumberFieldData
                {
                    static format = "format";
                    static isInteger = "isInteger";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __NumberFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.NumberFieldData";
                export class _DropDownFieldData
                {
                    static values = "values";
                    static valuesByEnumeration = "valuesByEnumeration";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __DropDownFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.DropDownFieldData";
                export class _ValuePair
                {
                    static value = "value";
                    static _name_ = "name";
                }

                export const __ValuePair_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.ValuePair";
                export class _MetaClassElementFieldData
                {
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __MetaClassElementFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.MetaClassElementFieldData";
                export class _ReferenceFieldData
                {
                    static isSelectionInline = "isSelectionInline";
                    static defaultWorkspace = "defaultWorkspace";
                    static defaultItemUri = "defaultItemUri";
                    static showAllChildren = "showAllChildren";
                    static showWorkspaceSelection = "showWorkspaceSelection";
                    static showExtentSelection = "showExtentSelection";
                    static metaClassFilter = "metaClassFilter";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __ReferenceFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.ReferenceFieldData";
                export class _SubElementFieldData
                {
                    static metaClass = "metaClass";
                    static form = "form";
                    static allowOnlyExistingElements = "allowOnlyExistingElements";
                    static defaultTypesForNewElements = "defaultTypesForNewElements";
                    static includeSpecializationsForDefaultTypes = "includeSpecializationsForDefaultTypes";
                    static defaultWorkspaceOfNewElements = "defaultWorkspaceOfNewElements";
                    static defaultExtentOfNewElements = "defaultExtentOfNewElements";
                    static actionName = "actionName";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __SubElementFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.SubElementFieldData";
                export class _TextFieldData
                {
                    static lineHeight = "lineHeight";
                    static width = "width";
                    static shortenTextLength = "shortenTextLength";
                    static supportClipboardCopy = "supportClipboardCopy";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __TextFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.TextFieldData";
                export class _EvalTextFieldData
                {
                    static evalCellProperties = "evalCellProperties";
                    static lineHeight = "lineHeight";
                    static width = "width";
                    static shortenTextLength = "shortenTextLength";
                    static supportClipboardCopy = "supportClipboardCopy";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __EvalTextFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.EvalTextFieldData";
                export class _SeparatorLineFieldData
                {
                    static Height = "Height";
                }

                export const __SeparatorLineFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.SeparatorLineFieldData";
                export class _FileSelectionFieldData
                {
                    static defaultExtension = "defaultExtension";
                    static isSaving = "isSaving";
                    static initialPathToDirectory = "initialPathToDirectory";
                    static filter = "filter";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __FileSelectionFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.FileSelectionFieldData";
                export class _AnyDataFieldData
                {
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __AnyDataFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.AnyDataFieldData";
                export class _CheckboxFieldData
                {
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __CheckboxFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.CheckboxFieldData";
                export class _ActionFieldData
                {
                    static actionName = "actionName";
                    static parameter = "parameter";
                    static buttonText = "buttonText";
                    static bindingKey = "bindingKey";
                    static bindingKeyModifierCtrl = "bindingKeyModifierCtrl";
                    static bindingKeyModifierShift = "bindingKeyModifierShift";
                    static bindingKeyModifierAlt = "bindingKeyModifierAlt";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __ActionFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.ActionFieldData";
                export class _DateTimeFieldData
                {
                    static hideDate = "hideDate";
                    static hideTime = "hideTime";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __DateTimeFieldData_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Forms.DateTimeFieldData";
                export class _MergedFieldsInCellData
                {
                    static fields = "fields";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __MergedFieldsInCellData_Uri = "dm:///types.internal.datenmeister/#b11ab14e-b620-486e-b795-fb559479674b";
                export class _CompositeFieldData
                {
                    static metaclass = "metaclass";
                    static isAttached = "isAttached";
                    static _name_ = "name";
                    static title = "title";
                    static isEnumeration = "isEnumeration";
                    static defaultValue = "defaultValue";
                    static isReadOnly = "isReadOnly";
                }

                export const __CompositeFieldData_Uri = "dm:///types.internal.datenmeister/#3769ef41-6cb7-4cc5-99e9-4de89198e644";
        }

}

export namespace _AttachedExtent
{
        export class _AttachedExtentConfiguration
        {
            static _name_ = "name";
            static referencedWorkspace = "referencedWorkspace";
            static referencedExtent = "referencedExtent";
            static referenceType = "referenceType";
            static referenceProperty = "referenceProperty";
        }

        export const __AttachedExtentConfiguration_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.AttachedExtent.AttachedExtentConfiguration";
}

export namespace _Management
{
        export namespace _ExtentLoadingState
        {
            export const Unknown = "Unknown";
            export const Unloaded = "Unloaded";
            export const Loaded = "Loaded";
            export const Failed = "Failed";
            export const LoadedReadOnly = "LoadedReadOnly";
        }

        export enum ___ExtentLoadingState
        {
            Unknown,
            Unloaded,
            Loaded,
            Failed,
            LoadedReadOnly
        }

        export class _Extent
        {
            static _name_ = "name";
            static uri = "uri";
            static workspaceId = "workspaceId";
            static count = "count";
            static totalCount = "totalCount";
            static type = "type";
            static extentType = "extentType";
            static isModified = "isModified";
            static alternativeUris = "alternativeUris";
            static autoEnumerateType = "autoEnumerateType";
            static state = "state";
            static failMessage = "failMessage";
            static properties = "properties";
            static loadingConfiguration = "loadingConfiguration";
        }

        export const __Extent_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ManagementProvider.Extent";
        export class _Workspace
        {
            static id = "id";
            static annotation = "annotation";
            static extents = "extents";
        }

        export const __Workspace_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ManagementProvider.Workspace";
        export class _CreateNewWorkspaceModel
        {
            static id = "id";
            static annotation = "annotation";
        }

        export const __CreateNewWorkspaceModel_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.ManagementProvider.FormViewModels.CreateNewWorkspaceModel";
        export class _ExtentTypeSetting
        {
            static _name_ = "name";
            static rootElementMetaClasses = "rootElementMetaClasses";
        }

        export const __ExtentTypeSetting_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Runtime.ExtentTypeSetting";
        export class _ExtentProperties
        {
            static _name_ = "name";
            static uri = "uri";
            static workspaceId = "workspaceId";
            static count = "count";
            static totalCount = "totalCount";
            static type = "type";
            static extentType = "extentType";
            static isModified = "isModified";
            static alternativeUris = "alternativeUris";
            static autoEnumerateType = "autoEnumerateType";
            static state = "state";
            static failMessage = "failMessage";
            static properties = "properties";
            static loadingConfiguration = "loadingConfiguration";
        }

        export const __ExtentProperties_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Runtime.ExtentProperties";
        export class _ExtentPropertyDefinition
        {
            static _name_ = "name";
            static title = "title";
            static metaClass = "metaClass";
        }

        export const __ExtentPropertyDefinition_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Runtime.ExtentPropertyDefinition";
        export class _ExtentSettings
        {
            static extentTypeSettings = "extentTypeSettings";
            static propertyDefinitions = "propertyDefinitions";
        }

        export const __ExtentSettings_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.Runtime.ExtentSettings";
}

export namespace _FastViewFilters
{
        export namespace _ComparisonType
        {
            export const Equal = "Equal";
            export const GreaterThan = "GreaterThan";
            export const LighterThan = "LighterThan";
            export const GreaterOrEqualThan = "GreaterOrEqualThan";
            export const LighterOrEqualThan = "LighterOrEqualThan";
        }

        export enum ___ComparisonType
        {
            Equal,
            GreaterThan,
            LighterThan,
            GreaterOrEqualThan,
            LighterOrEqualThan
        }

        export class _PropertyComparisonFilter
        {
            static Property = "Property";
            static ComparisonType = "ComparisonType";
            static Value = "Value";
        }

        export const __PropertyComparisonFilter_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.FastViewFilter.PropertyComparisonFilter";
        export class _PropertyContainsFilter
        {
            static Property = "Property";
            static Value = "Value";
        }

        export const __PropertyContainsFilter_Uri = "dm:///types.internal.datenmeister/#DatenMeister.Models.FastViewFilter.PropertyContainsFilter";
}

export namespace _DynamicRuntimeProvider
{
        export class _DynamicRuntimeLoaderConfig
        {
            static runtimeClass = "runtimeClass";
            static configuration = "configuration";
            static _name_ = "name";
            static extentUri = "extentUri";
            static workspaceId = "workspaceId";
            static dropExisting = "dropExisting";
        }

        export const __DynamicRuntimeLoaderConfig_Uri = "dm:///types.internal.datenmeister/#DynamicRuntimeProvider.DynamicRuntimeLoaderConfig";
        export namespace _Examples
        {
                export class _NumberProviderSettings
                {
                    static _name_ = "name";
                    static start = "start";
                    static end = "end";
                }

                export const __NumberProviderSettings_Uri = "dm:///types.internal.datenmeister/#f264ab67-ab6a-4462-8088-d3d6c9e2763a";
                export class _NumberRepresentation
                {
                    static binary = "binary";
                    static octal = "octal";
                    static decimal = "decimal";
                    static hexadecimal = "hexadecimal";
                }

                export const __NumberRepresentation_Uri = "dm:///types.internal.datenmeister/#DatenMeister.DynamicRuntimeProviders.Examples.NumberRepresentation";
        }

}

export namespace _Verifier
{
        export class _VerifyEntry
        {
            static workspaceId = "workspaceId";
            static itemUri = "itemUri";
            static category = "category";
            static message = "message";
        }

        export const __VerifyEntry_Uri = "dm:///types.internal.datenmeister/#d19d742f-9bba-4bef-b310-05ef96153768";
}

