using DatenMeister.Actions.Model;
using DatenMeister.Core.Interfaces.MOF.Reflection;

namespace DatenMeister.Actions.ActionHandler.Checker;

/// <summary>
/// Verifies that all elements in the master extent are also present in the derived extent.
/// Reports any master element whose identity is not found in the derived extent as a finding.
/// </summary>
public class DerivedIsCompleteChecker : IChecker
{
    public bool IsResponsible(IElement checkerConfig)
    {
        return checkerConfig.getMetaClass()?.equals(
            _Actions.TheOne.Checker.__DerivedIsCompleteChecker) == true;
    }

    public async Task Check(CheckerParameter parameters)
    {
        var checkerName = parameters.CheckerName;
        var importance = parameters.Importance;
        var masterExtent = parameters.MasterCollection;
        var derivedExtent = parameters.DerivedCollection;
        var reportExtent = parameters.ReportCollection;

        // Build a set of derived element IDs for quick lookup
        var derivedIds = new HashSet<string>();
        foreach (var element in derivedExtent.OfType<IElement>())
        {
            var id = element.getOrDefault<string>(parameters.DerivedKeyId);
            if (!string.IsNullOrEmpty(id))
            {
                derivedIds.Add(id);
            }
        }

        // Find master elements that are missing from the derived extent
        foreach (var element in masterExtent.OfType<IElement>())
        {
            var id = element.getOrDefault<string>(parameters.MasterKeyId);
            if (string.IsNullOrEmpty(id))
            {
                continue;
            }

            if (!derivedIds.Contains(id))
            {
                var entry = ReportHelper.CreateWrapper(reportExtent);
                entry.checkerName = checkerName;
                entry.importance = importance;
                entry.masterObject = id;
                entry.derivedObject = null;
                entry.message = $"Element with id '{id}' exists in the master extent but is missing from the derived extent.";
                entry.issueType = "MissingInDerived";
                entry.created = DateTime.UtcNow.ToString("o");
                ReportHelper.Add(reportExtent, entry);
            }
        }

        await Task.CompletedTask;
    }
}
