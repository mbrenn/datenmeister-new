using DatenMeister.Core.Functions.Queries;
using DatenMeister.Core.Interfaces.MOF.Common;
using DatenMeister.Core.Interfaces.MOF.Identifiers;
using DatenMeister.Core.Interfaces.MOF.Reflection;
using DatenMeister.Core.Models.EMOF;

namespace DatenMeister.Core.EMOF.Implementation.Hooks.Library;

/// <summary>
/// Resolves by using the name including all composites
/// </summary>
public class NameResolveHook : IResolveHook
{
    public object? Resolve(ResolveHookParameters hookParameters)
    {
        var fullName =
            hookParameters.QueryString["name"];

        if (fullName == null)
        {
            return hookParameters.CurrentItem;
        }

        var items = hookParameters.CurrentItem switch
        {
            IExtent extent => extent.elements(),
            IReflectiveCollection collection => collection,
            _ => null
        };

        if (items == null)
        {
            return hookParameters.CurrentItem;
        }
        
        // Go through all items and check for the item with the right name
        return
            items
                .GetAllCompositesIncludingThemselves()
                .OfType<IObject>()
                .SingleOrDefault(
                    t => t.getOrDefault<string>(_UML._CommonStructure._NamedElement.name) == fullName);
    }
}