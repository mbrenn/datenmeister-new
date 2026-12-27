using BurnSystems.Logging;
using DatenMeister.Core.EMOF.Implementation;
using DatenMeister.Core.Helper;
using DatenMeister.Core.Interfaces;
using DatenMeister.Core.Interfaces.MOF.Reflection;
using DatenMeister.Core.Interfaces.Workspace;
using DatenMeister.Core.Models;
using DatenMeister.Core.Models.EMOF;
using DatenMeister.Core.Runtime.Workspaces;
using DatenMeister.Core.TypeIndexAssembly;
using DatenMeister.Core.Uml.Helper;
using DatenMeister.Forms.FormFactory;

namespace DatenMeister.Forms.Fields;

public class FieldFromPropertyType(IWorkspaceLogic workspaceLogic) : FormFactoryBase, IFieldFactory
{
    /// <summary>
    /// Defines if the a non-composite property shall be shown as a drop-down referencing all available
    /// instances..
    /// As an alternative, the property is shown as a 'free-flowing' textfield. 
    /// </summary>
    private const bool ConfigurationShowDropDownForNonComposites = false;
    
    #region CachedTypes

    private class CachedTypesDefinition
    {
        /// <summary>
        /// Caches the boolean type
        /// </summary>
        internal IElement? BooleanType;

        /// <summary>
        /// Caches the datatime type
        /// </summary>
        internal IElement? DateTimeType;

        /// <summary>
        /// The cached real type
        /// </summary>
        internal IElement? RealType;

        /// <summary>
        /// The cached integer type
        /// </summary>
        internal IElement? IntegerType;

        /// <summary>
        /// The cached string type
        /// </summary>
        internal IElement? StringType;

        /// <summary>
        /// The cached unlimited natural type
        /// </summary>
        internal IElement? UnlimitedNaturalType;
    }

    CachedTypesDefinition CachedTypes { get; } = new();
    
    #endregion

    /// <summary>
    /// Defines the typeindex logic
    /// </summary>
    private readonly TypeIndexLogic _typeIndexLogic = new(workspaceLogic);
    
    /// <summary>
    /// Stores the logger itself
    /// </summary>
    private static readonly ILogger Logger = new ClassLogger(typeof(FieldFromPropertyType));
        
    public void CreateField(
        FieldFactoryParameter parameter,
        FormCreationContext context,
        FormCreationResultOneForm result)
    {
        // We do not need to create the field twice
        if (result.IsMainContentCreated)
            return;
        
        var property = parameter.Property;
        var propertyName = string.IsNullOrEmpty(parameter.PropertyName) 
            ? property?.getOrDefault<string>(_UML._Classification._Property.name) ?? string.Empty
            : parameter.PropertyName;
        
        var factory = context.Global.Factory;
        
        var foundClassModel = _typeIndexLogic.FindClassModelByMetaClass(parameter.MetaClass);
        var attributeModel = foundClassModel?.FindAttribute(propertyName);
        if (attributeModel == null)
        {
            return;
        }

        var propertyTypeUrl = attributeModel.TypeUrl;
        
        if (property == null && string.IsNullOrEmpty(propertyName) || string.IsNullOrEmpty(propertyTypeUrl))
            return;
        
        var coreUriResolver = new CoreUriResolver(workspaceLogic);
        if (coreUriResolver.Resolve(propertyTypeUrl, ResolveType.IncludeTypeWorkspace) is not IElement propertyType)
        {
            IElement? newPropertyType = null;
            if (propertyTypeUrl.StartsWith(WorkspaceNames.UriExtentUml))
            {
                newPropertyType = workspaceLogic.GetWorkspace(WorkspaceNames.WorkspaceUml)
                    ?.ResolveElement(propertyTypeUrl, ResolveType.IncludeAll);
            }
            
            if(newPropertyType == null)
            {
                Logger.Warn("Url for property type could not be resolved: " + propertyTypeUrl);
                return;
            }
            
            propertyType = newPropertyType;
        }

        // Checks, if the property is an enumeration.
        var propertyIsCollection = attributeModel.IsMultiple == true;
        var isReadOnly = context.IsReadOnly;

        CachedTypes.StringType ??= _PrimitiveTypes.TheOne.__String;
        CachedTypes.IntegerType ??= _PrimitiveTypes.TheOne.__Integer;
        CachedTypes.BooleanType ??= _PrimitiveTypes.TheOne.__Boolean;
        CachedTypes.RealType ??= _PrimitiveTypes.TheOne.__Real;
        CachedTypes.UnlimitedNaturalType ??= _PrimitiveTypes.TheOne.__UnlimitedNatural;
        CachedTypes.DateTimeType ??= 
            coreUriResolver.Resolve(CoreTypeNames.DateTimeType, ResolveType.IncludeTypeWorkspace) as IElement;

        // Checks, if the property is an enumeration.
        var propertyTypeMetaClass = propertyType?.metaclass; // The type of the type (enum, class, struct, etc)
        if (propertyTypeMetaClass != null && propertyType != null)
        {
            if (propertyTypeMetaClass.equals(_UML.TheOne.SimpleClassifiers.__Enumeration))
            {
                result.Form = CreateFieldForEnumeration(propertyName, propertyType, context);
            }

            else if (propertyType.equals(CachedTypes.BooleanType))
            {
                // If we have a boolean and the field is not for a list form
                var checkbox = factory.create(_Forms.TheOne.FieldTypes.__CheckboxFieldData);
                checkbox.set(_Forms._FieldTypes._CheckboxFieldData.name, propertyName);
                checkbox.set(_Forms._FieldTypes._CheckboxFieldData.title, propertyName);
                checkbox.set(_Forms._FieldTypes._CheckboxFieldData.isReadOnly, isReadOnly);
                result.Form = checkbox;
            }

            else if (propertyType.equals(CachedTypes.DateTimeType))
            {
                var dateTimeField = factory.create(_Forms.TheOne.FieldTypes.__DateTimeFieldData);
                dateTimeField.set(_Forms._FieldTypes._CheckboxFieldData.name, propertyName);
                dateTimeField.set(_Forms._FieldTypes._CheckboxFieldData.title, propertyName);
                dateTimeField.set(_Forms._FieldTypes._CheckboxFieldData.isReadOnly, isReadOnly);
                result.Form = dateTimeField;
            }

            else if (
                !propertyType.equals(CachedTypes.StringType) &&
                !propertyType.equals(CachedTypes.IntegerType) &&
                !propertyType.equals(CachedTypes.RealType) &&
                !propertyType.equals(CachedTypes.UnlimitedNaturalType) && 
                !propertyType.equals(CachedTypes.DateTimeType))
            {
                // If we have something else than a primitive type and it is not for a list form
                if (propertyIsCollection)
                {
                    // It can contain multiple factory
                    var elementsField = factory.create(_Forms.TheOne.FieldTypes.__SubElementFieldData);
                    elementsField.set(_Forms._FieldTypes._SubElementFieldData.name, propertyName);
                    elementsField.set(_Forms._FieldTypes._SubElementFieldData.title, propertyName);
                    elementsField.set(_Forms._FieldTypes._SubElementFieldData.isReadOnly,
                        parameter.IsInTable || context.IsReadOnly);

                    elementsField.set(
                        _Forms._FieldTypes._SubElementFieldData.includeSpecializationsForDefaultTypes, true);
                    elementsField.set(_Forms._FieldTypes._SubElementFieldData.isReadOnly, isReadOnly);

                    if (!parameter.IsInTable)
                    {
                        var clonedContext = context.Clone();
                        var enumerationListForm =
                            FormCreation.CreateTableForm(
                                new TableFormFactoryParameter
                                {
                                    Extent = parameter.Extent,
                                    ExtentTypes = parameter.ExtentTypes,
                                    MetaClass = propertyType,
                                    ParentMetaClass = parameter.MetaClass,
                                    ParentPropertyName = parameter.PropertyName
                                }, clonedContext).Forms.FirstOrDefault();

                        if (enumerationListForm != null)
                            elementsField.set(_Forms._FieldTypes._SubElementFieldData.form, enumerationListForm);
                    }

                    result.Form = elementsField;
                }
                else if (parameter.IsInTable)
                {
                    var referenceField = factory.create(_Forms.TheOne.FieldTypes.__ReferenceFieldData);
                    referenceField.set(_Forms._FieldTypes._TextFieldData.name, propertyName);
                    referenceField.set(_Forms._FieldTypes._TextFieldData.title, propertyName);
                    result.Form = referenceField;
                }
                else if (ConfigurationShowDropDownForNonComposites && !attributeModel.IsComposite)
                {
                    // Gets the workspace of the object
                    var workspace = parameter.Extent?.GetWorkspace();
                    
                    var dropDownByQueryData = factory.create(_Forms.TheOne.FieldTypes.__DropDownByQueryData);
                    var queryStatement = factory.create(_DataViews.TheOne.__QueryStatement);
                    
                    IElement queryByExtent;
                    if (workspace != null)
                    {
                        queryByExtent = factory.create(_DataViews.TheOne.Source.__SelectByWorkspaceNode);
                        queryByExtent.set(_DataViews._Source._SelectByWorkspaceNode.workspaceId, workspace.id);
                    }
                    else
                    {
                        queryByExtent = factory.create(_DataViews.TheOne.Source.__SelectFromAllWorkspacesNode);    
                    }
                    
                    var queryFlatten = factory.create(_DataViews.TheOne.Row.__RowFlattenNode);
                    var queryByMetaClass = factory.create(_DataViews.TheOne.Row.__RowFilterByMetaclassNode);
                        
                    queryStatement.AddCollectionItem(_DataViews._QueryStatement.nodes, queryByExtent);
                    queryStatement.AddCollectionItem(_DataViews._QueryStatement.nodes, queryByMetaClass);
                    queryStatement.AddCollectionItem(_DataViews._QueryStatement.nodes, queryFlatten);
                    queryStatement.set(_DataViews._QueryStatement.resultNode, queryByMetaClass);
                        
                    dropDownByQueryData.set(_Forms._FieldTypes._DropDownByQueryData.query, queryStatement);
                        
                    queryFlatten.set(_DataViews._Row._RowFlattenNode.input, queryByExtent);
                        
                    queryByMetaClass.set(_DataViews._Row._RowFilterByMetaclassNode.input, queryFlatten);
                    queryByMetaClass.set(_DataViews._Row._RowFilterByMetaclassNode.metaClass, propertyType);
                    queryByMetaClass.set(_DataViews._Row._RowFilterByMetaclassNode.includeInherits, false);
                        
                    dropDownByQueryData.set(_Forms._FieldTypes._SubElementFieldData.name, propertyName);
                    dropDownByQueryData.set(_Forms._FieldTypes._SubElementFieldData.title, propertyName);

                    result.Form = dropDownByQueryData;
                }
                // ReSharper disable HeuristicUnreachableCode
#pragma warning disable CS0162 // Unreachable code detected
                else if (!attributeModel.IsComposite)
                {
                    // It can just contain one element (or is in list view)
                    var reference = factory.create(_Forms.TheOne.FieldTypes.__ReferenceFieldData);
                    reference.set(_Forms._FieldTypes._ReferenceFieldData.name, propertyName);
                    reference.set(_Forms._FieldTypes._ReferenceFieldData.title, propertyName);
                    reference.set(_Forms._FieldTypes._ReferenceFieldData.isReadOnly, isReadOnly);
                    reference.set(_Forms._FieldTypes._ReferenceFieldData.isEnumeration, propertyIsCollection);
                    reference.set(
                        _Forms._FieldTypes._ReferenceFieldData.metaClassFilter,
                        new[] { propertyType });

                    result.Form = reference;
                }
                else
                {
                    // It can just contain one element (or is in list view)
                    var composite = factory.create(_Forms.TheOne.FieldTypes.__CompositeFieldData);
                    composite.set(_Forms._FieldTypes._CompositeFieldData.name, propertyName);
                    composite.set(_Forms._FieldTypes._CompositeFieldData.title, propertyName);
                    composite.set(_Forms._FieldTypes._CompositeFieldData.isReadOnly, isReadOnly);
                    composite.set(_Forms._FieldTypes._CompositeFieldData.isEnumeration, propertyIsCollection);
                    composite.set(
                        _Forms._FieldTypes._ReferenceFieldData.metaClassFilter,
                        new[] { propertyType });

                    result.Form = composite;
                }
#pragma warning restore CS0162 // Unreachable code detected
                // ReSharper restore HeuristicUnreachableCode
            }
        }

        if (propertyType == null)
        {
            // If we have something else than a primitive type and it is not for a list form
            var element = factory.create(propertyIsCollection
                ? _Forms.TheOne.FieldTypes.__SubElementFieldData
                : _Forms.TheOne.FieldTypes.__AnyDataFieldData);

            // It can just contain one element
            element.set(_Forms._FieldTypes._SubElementFieldData.name, propertyName);
            element.set(_Forms._FieldTypes._SubElementFieldData.title, propertyName);
            element.set(_Forms._FieldTypes._SubElementFieldData.isReadOnly, isReadOnly);
            element.set(_Forms._FieldTypes._SubElementFieldData.isEnumeration, propertyIsCollection);

            result.Form = element;
        }

        else if (result.Form == null)
        {
            // Per default, assume some kind of text
            var column = factory.create(_Forms.TheOne.FieldTypes.__TextFieldData);
            column.set(_Forms._FieldTypes._TextFieldData.name, propertyName);
            column.set(_Forms._FieldTypes._TextFieldData.title, propertyName);
            column.set(_Forms._FieldTypes._TextFieldData.isReadOnly, isReadOnly);

            // If propertyType is an integer, the field can be smaller
            if (propertyType.equals(CachedTypes.IntegerType)
                || propertyType.equals(CachedTypes.UnlimitedNaturalType))
            {
                column.set(_Forms._FieldTypes._TextFieldData.width, 10);
            }

            result.Form = column;
        }

        if (result.Form != null)
        {
            result.IsManaged = true;
            result.IsMainContentCreated = true;
        }
    }

    /// <summary>
    /// Creates a field for the given enumeration
    /// </summary>
    /// <param name="propertyName">Name of the property being used to add title and name</param>
    /// <param name="propertyType">Type of the enumeration</param>
    /// <param name="context">The used creation mode</param>
    /// <returns>The created element of the enumeration</returns>
    private IElement CreateFieldForEnumeration(
        string propertyName,
        IElement propertyType,
        FormCreationContext context)
    {
        var factory = context.Global.Factory;
        var isReadOnly = context.IsReadOnly;
        // If we have an enumeration (C#: Enum) and the field is not for a list form
        var comboBox = factory.create(_Forms.TheOne.FieldTypes.__DropDownFieldData);
        comboBox.set(_Forms._FieldTypes._DropDownFieldData.name, propertyName);
        comboBox.set(_Forms._FieldTypes._DropDownFieldData.title, propertyName);
        comboBox.set(_Forms._FieldTypes._DropDownFieldData.isReadOnly, isReadOnly);

        var values = EnumerationMethods.GetEnumValues(propertyType);
        comboBox.set(
            _Forms._FieldTypes._DropDownFieldData.values,
            values.Select(x =>
            {
                var data = factory.create(_Forms.TheOne.FieldTypes.__ValuePair);
                data.set(_Forms._FieldTypes._ValuePair.name, x);
                data.set(_Forms._FieldTypes._ValuePair.value, x);
                return data;
            }).ToList());
        return comboBox;
    }
}