namespace DatenMeister.Core.Interfaces;

public static class WorkspaceNames
{
    public const string WorkspaceManagement = "Management";
    public const string WorkspaceData = "Data";
    public const string WorkspaceTemporary = "TemporaryData";

    public const string WorkspaceTemporaryAnnotation =
        "Workspace for temporary data which is not expected to be stored";
    public const string WorkspaceTypes = "Types";
    public const string WorkspaceUml = "UML";
    public const string WorkspaceMof = "MOF";
    public const string WorkspaceViews = "Views";

    public const string UriExtentUml = "dm:///uml.types.internal.datenmeister/";
    public const string UriExtentMof = "dm:///mof.types.internal.datenmeister/";
    public const string UriExtentPrimitiveTypes = "dm:///primitives.types.internal.datenmeister/";

    public const string UriExtentInternalTypes = "dm:///types.internal.datenmeister/";
    public const string UriExtentInternalTypesAlternative = "dm:///_internal/types/internal";
    
    public const string UriExtentUserTypes = "dm:///types.user.datenmeister/";

    public const string UriTemporaryExtent = "dm:///temp.datenmeister/";


    /// <summary>
    /// Defines the uri of the view to the view extents
    /// </summary>
    public const string UriExtentInternalForm = "dm:///forms.internal.datenmeister/";

    /// <summary>
    /// Defines the uri of the user views
    /// </summary>
    public const string UriExtentUserForm = "dm:///forms.user.datenmeister/";

    /// <summary>
    /// Gets the uri of the extent which contains the workspaces
    /// </summary>
    public const string UriExtentWorkspaces = "dm:///workspaces.internal.datenmeister/";

    /// <summary> 
    /// Gets the uri of the extent which contains the workspaces
    /// </summary>
    public const string UriExtentSettings = "dm:///settings.internal.datenmeister/";


    public const string StandardUmlNamespace = "http://www.omg.org/spec/UML/20131001";
    public const string StandardUmlNamespaceAlternative = "http://www.omg.org/spec/UML/20131001/UML.xmi";


    public const string StandardPrimitiveTypeNamespace = "http://www.omg.org/spec/PrimitiveTypes/20131001";

    public const string StandardPrimitiveTypeNamespaceAlternative =
        "http://www.omg.org/spec/UML/20131001/PrimitiveTypes.xmi";
}