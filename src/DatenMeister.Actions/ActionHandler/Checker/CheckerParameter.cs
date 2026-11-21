using DatenMeister.Actions.Model;
using DatenMeister.Core.Interfaces.MOF.Common;
using DatenMeister.Core.Interfaces.MOF.Reflection;

namespace DatenMeister.Actions.ActionHandler.Checker;

/// <summary>
/// Wraps the checker configuration element, the three extent collections
/// (master, derived, and report), and provides helper getters for common
/// properties such as name, importance, and property IDs.
/// </summary>
public class CheckerParameter(
    IElement checkerConfig,
    IReflectiveCollection masterCollection,
    string masterKeyId, 
    IReflectiveCollection derivedCollection,
    string derivedKeyId,
    IReflectiveCollection reportCollection)
{
    /// <summary>
    /// The checker configuration element from the action definition.
    /// </summary>
    public IElement CheckerConfig { get; } = checkerConfig;

    /// <summary>
    /// The golden master extent containing the authoritative data.
    /// </summary>
    public IReflectiveCollection MasterCollection { get; } = masterCollection;

    /// <summary>
    /// The derived extent to be compared against the master.
    /// </summary>
    public IReflectiveCollection DerivedCollection { get; } = derivedCollection;

    /// <summary>
    /// The extent where report entries (findings and issues) are stored.
    /// </summary>
    public IReflectiveCollection ReportCollection { get; } = reportCollection;

    public string MasterKeyId { get; } = masterKeyId;
    
    public string DerivedKeyId { get; } = derivedKeyId;
    
    /// <summary>
    /// Gets the checker name from the configuration, defaulting to an empty string if not set.
    /// </summary>
    public string CheckerName => CheckerConfig.getOrDefault<string?>(_Actions._Checker._CheckerBase.name) ?? string.Empty;

    /// <summary>
    /// Gets the importance level from the configuration, defaulting to "High" if not set.
    /// </summary>
    public _Actions._Checker.___ReportEntryImportance Importance =>
        CheckerConfig.getOrDefault<_Actions._Checker.___ReportEntryImportance>(
            _Actions._Checker._CheckerBase.importance);

    /// <summary>
    /// Gets the master property ID from the configuration (used by PropertyIsEqualChecker).
    /// Returns null if not configured.
    /// </summary>
    public string? MasterPropertyId => CheckerConfig.getOrDefault<string>(_Actions._Checker._PropertyIsEqualChecker.masterPropertyId);

    /// <summary>
    /// Gets the derived property ID from the configuration (used by PropertyIsEqualChecker).
    /// Returns null if not configured.
    /// </summary>
    public string? DerivedPropertyId => CheckerConfig.getOrDefault<string>(_Actions._Checker._PropertyIsEqualChecker.derivedPropertyId);
}
