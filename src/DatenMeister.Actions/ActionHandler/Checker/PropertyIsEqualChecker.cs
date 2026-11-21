using DatenMeister.Actions.Model;
using DatenMeister.Core.Interfaces.MOF.Reflection;

namespace DatenMeister.Actions.ActionHandler.Checker;

/// <summary>
/// Verifies that a specified property of each matched pair of elements (master and derived)
/// is equal. Reports any mismatch as a finding with the differing values.
/// The property IDs are retrieved via the CheckerParameter helper getters.
/// </summary>
public class PropertyIsEqualChecker : IChecker
{
    public bool IsResponsible(IElement checkerConfig)
    {
        return checkerConfig.getMetaClass()?.equals(
            _Actions.TheOne.Checker.__PropertyIsEqualChecker) == true;
    }

    public async Task Check(CheckerParameter parameters)
    {
        var checkerName = parameters.CheckerName;
        var importance = parameters.Importance;
        var masterPropertyId = parameters.MasterPropertyId;
        var derivedPropertyId = parameters.DerivedPropertyId;
        var masterExtent = parameters.MasterCollection;
        var derivedExtent = parameters.DerivedCollection;
        var reportExtent = parameters.ReportCollection;

        if (string.IsNullOrEmpty(masterPropertyId) || string.IsNullOrEmpty(derivedPropertyId))
        {
            return;
        }

        // Build a dictionary of derived elements keyed by id for quick lookup
        var derivedMap = new Dictionary<string, IElement>();
        foreach (var element in derivedExtent.OfType<IElement>())
        {
            var id = element.getOrDefault<string>(parameters.DerivedKeyId);
            if (!string.IsNullOrEmpty(id))
            {
                derivedMap[id] = element;
            }
        }

        // Compare each master element's property with its derived counterpart
        foreach (var masterElement in masterExtent.OfType<IElement>())
        {
            var id = masterElement.getOrDefault<string>(parameters.MasterKeyId);
            if (string.IsNullOrEmpty(id))
            {
                continue;
            }

            if (!derivedMap.TryGetValue(id, out var derivedElement))
            {
                continue;
            }

            var masterValue = masterElement.getOrDefault<string>(masterPropertyId);
            var derivedValue = derivedElement.getOrDefault<string>(derivedPropertyId);

            if (masterValue != derivedValue)
            {
                var entry = ReportHelper.CreateWrapper(reportExtent);
                entry.checkerName = checkerName;
                entry.importance = importance;
                entry.masterObject = id;
                entry.derivedObject = id;
                entry.message = $"Property mismatch for element '{id}': master '{masterPropertyId}' is '{masterValue}', derived '{derivedPropertyId}' is '{derivedValue}'.";
                entry.issueType = "PropertyMismatch";
                entry.created = DateTime.UtcNow.ToString("o");
                ReportHelper.Add(reportExtent, entry);
            }
        }

        await Task.CompletedTask;
    }
}
