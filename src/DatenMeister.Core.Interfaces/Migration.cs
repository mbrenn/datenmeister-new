using DatenMeister.Core.Runtime.Workspaces;

namespace DatenMeister.Core.Interfaces;

public static class Migration
{
    /// <summary>
    /// Stores a list of migration helpers supporting the move of namespaces and classed
    /// </summary>
    private static List<Func<string, string?>> MigrationHelpers { get; set; } =
        [MigrateDatenMeisterToDm, MigrateInternalTypeWorkspace, IgnoreMofTags];

    private static readonly ReaderWriterLockSlim LockSlim = new();

    /// <summary> 
    /// Performs the migration for the resolving
    /// </summary>
    /// <param name="uri">Uri to be checked</param>
    /// <returns>The migrated uri</returns>
    public static string? MigrateUriForResolver(string? uri)
    {
        if (uri == null) return null;

        try
        {
            LockSlim.EnterReadLock();

            foreach (var migrationHelper in MigrationHelpers)
            {
                uri = migrationHelper(uri);
                if (uri == null) return null;
            }

            return uri;
        }
        finally
        {
            LockSlim.ExitReadLock();
        }
    }

    /// <summary>
    /// Converts a given URI from the "datenmeister://" format to the "dm://" format
    /// if it matches the predefined internal prefix.
    /// </summary>
    /// <param name="uri">The URI to be processed and potentially migrated.</param>
    /// <returns>The modified URI with the updated prefix or the original URI if no migration is needed.</returns>
    private static string MigrateDatenMeisterToDm(string uri)
    {
        const string prefix = "datenmeister:///_internal";
        if (uri.StartsWith(prefix))
        {
            return "dm:///_internal" + uri.Substring(prefix.Length);
        }

        return uri;
    }

    /// <summary>
    /// Conversts the type workspace URI from the alternative format to the standard format.
    /// </summary>
    /// <param name="uri">Uri to be converted</param>
    /// <returns>Converted or non-converted uri</returns>
    private static string MigrateInternalTypeWorkspace(string uri)
    {
        if (uri.StartsWith(WorkspaceNames.UriExtentInternalTypesAlternative))
        {
            return WorkspaceNames.UriExtentInternalTypes
                   + uri.Substring(WorkspaceNames.UriExtentInternalTypesAlternative.Length);
        }

        return uri;
    }

    /// <summary>
    /// Ignores specific URIs matching predefined MOF tag addresses by converting them to null.
    /// </summary>
    /// <param name="uri">The URI to be checked and potentially ignored.</param>
    /// <returns>The original URI if it does not match the ignored MOF tag, otherwise null.</returns>
    private static string? IgnoreMofTags(string uri)
    {
        const string ignore = "http://www.omg.org/spec/MOF/20131001#Tag";
        if (uri == ignore) return null;

        return uri;
    }

    /// <summary>
    /// Adds a converter which converts the first parameter to the second parameter fitting to that function
    /// </summary>
    /// <param name="from">The uri to be converted</param>
    /// <param name="to">The uri to be converted to</param>
    public static void AddConverter(string from, string to)
    {
        try
        {
            LockSlim.EnterWriteLock();
            MigrationHelpers.Add(uri => uri == from ? to : uri);
        }
        finally
        {
            LockSlim.ExitWriteLock();
        }
    }
}