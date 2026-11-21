using DatenMeister.Actions.Model;
using DatenMeister.Core.Interfaces.MOF.Reflection;

namespace DatenMeister.Actions.ActionHandler.Checker;

/// <summary>
/// Verifies that all elements in the derived extent are also present in the master extent.
/// Reports any derived element whose identity is not found in the master as a finding.
/// </summary>
public class MasterIsCompleteChecker : IChecker
{
    public bool IsResponsible(IElement checkerConfig)
    {
        return checkerConfig.getMetaClass()?.equals(
            _Actions.TheOne.Checker.__MasterIsCompleteChecker) == true;
    }

    public async Task Check(CheckerParameter parameters)
    {
        var checkerName = parameters.CheckerName;
        var importance = parameters.Importance;
        var masterExtent = parameters.MasterCollection;
        var derivedExtent = parameters.DerivedCollection;
        var reportExtent = parameters.ReportCollection;

        // Build a set of master element IDs for quick lookup
        var masterIds = new HashSet<string>();
        foreach (var element in masterExtent.OfType<IElement>())
        {
            var id = element.getOrDefault<string>(parameters.MasterKeyId);
            if (!string.IsNullOrEmpty(id))
            {
                masterIds.Add(id);
            }
        }

        // Find derived elements that are missing from the master
        foreach (var element in derivedExtent.OfType<IElement>())
        {
            var id = element.getOrDefault<string>(parameters.DerivedKeyId);
            if (string.IsNullOrEmpty(id))
            {
                continue;
            }

            if (!masterIds.Contains(id))
            {
                var entry = ReportHelper.CreateWrapper(reportExtent);
                entry.checkerName = checkerName;
                entry.importance = importance;
                entry.masterObject = null;
                entry.derivedObject = id;
                entry.message = $"Element with id '{id}' exists in the derived extent but is missing from the master extent.";
                entry.issueType = "MissingInMaster";
                entry.created = DateTime.UtcNow.ToString("o");
                ReportHelper.Add(reportExtent, entry);
            }
        }

        await Task.CompletedTask;
    }
}
