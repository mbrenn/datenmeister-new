using DatenMeister.Core.Interfaces.MOF.Reflection;

namespace DatenMeister.Core.Interfaces;

/// <summary>
/// Defines a MOF object which is created on the fly to reference
/// to a specific object which could not be looked up. This supports usages
/// of DatenMeister with typed instances but without having the full MOF database in memory
/// </summary>
public class MofObjectShadow(string uri) : IElement, IKnowsUri
{
    /// <summary>
    /// Gets the uri, which describes the given element
    /// </summary>
    public string Uri { get; set; } = uri;

    public bool equals(object? other)
    {
        if (other is IKnowsUri knowsUri)
        {
            return Migration.MigrateUriForResolver(knowsUri.Uri) == Migration.MigrateUriForResolver(Uri);
        }
        
        return false;
    }

    public object? get(string property) => null;

    public T getOrDefault<T>(string property) => default!;

    public void set(string property, object? value)
    {
        throw new NotImplementedException("This is just a shadow object which cannot store data");
    }

    public bool isSet(string property) => false;

    public void unset(string property)
    {
        throw new NotImplementedException("This is just a shadow object which cannot store data");
    }

    public IElement? metaclass => getMetaClass();

    public IElement? getMetaClass() => null;

    public IElement? container() => null;

    public override string ToString()
        => $"Shadow: {Uri}";

    public override int GetHashCode()
    {
        return Uri.GetHashCode();
    }
}