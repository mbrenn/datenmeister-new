using DatenMeister.Actions.Model;
using DatenMeister.Core.EMOF.Implementation;
using DatenMeister.Core.Interfaces;
using DatenMeister.Core.Interfaces.MOF.Common;
using DatenMeister.Core.Interfaces.MOF.Identifiers;
using DatenMeister.Core.Interfaces.MOF.Reflection;
using DatenMeister.Core.Provider.InMemory;
using DatenMeister.Core.Runtime.Workspaces;
using DatenMeister.Tests.Modules.Actions;
using NUnit.Framework;

namespace DatenMeister.Actions.Tests;

[TestFixture]
public class CheckerTests
{
    static IElement CreateElement(IReflectiveCollection extent, string id, Dictionary<string, object>? properties = null)
    {
        var factory = new MofFactory(extent);
        var element = factory.create(null);
        element.set("id", id);
        if (properties != null)
        {
            foreach (var (key, value) in properties)
            {
                element.set(key, value);
            }
        }
        return element;
    }

    static (IUriExtent master, IUriExtent derived, IUriExtent report) CreateExtents(ActionLogic actionLogic)
    {
        var workspaceLogic = actionLogic.WorkspaceLogic;
        var scopeStorage = actionLogic.ScopeStorage;

        var masterProvider = new InMemoryProvider();
        var derivedProvider = new InMemoryProvider();
        var reportProvider = new InMemoryProvider();

        var masterExtent = new MofUriExtent(masterProvider, "dm:///master/", scopeStorage);
        var derivedExtent = new MofUriExtent(derivedProvider, "dm:///derived/", scopeStorage);
        var reportExtent = new MofUriExtent(reportProvider, "dm:///report/", scopeStorage);

        workspaceLogic.AddExtent(workspaceLogic.GetDataWorkspace(), masterExtent);
        workspaceLogic.AddExtent(workspaceLogic.GetDataWorkspace(), derivedExtent);
        workspaceLogic.AddExtent(workspaceLogic.GetDataWorkspace(), reportExtent);

        return (masterExtent, derivedExtent, reportExtent);
    }

    static List<IElement> GetReportEntries(IReflectiveCollection reports)
    {
        var report = reports.OfType<IElement>().FirstOrDefault() ?? throw new InvalidOperationException("Report not found");
        return report.getOrDefault<IReflectiveCollection>("entries")?.OfType<IElement>().ToList() ?? new List<IElement>();
    }

    [Test]
    public async Task CheckExtentsAction_MissingReportExtent_CreatesExtentAndReportEntry()
    {
        var actionLogic = ActionSetTests.CreateActionLogic();
        actionLogic.ScopeStorage.Add(ActionSetTests.GetDefaultMapper());
        var workspaceLogic = actionLogic.WorkspaceLogic;
        var masterExtent = new MofUriExtent(new InMemoryProvider(), "dm:///master/", actionLogic.ScopeStorage);
        var derivedExtent = new MofUriExtent(new InMemoryProvider(), "dm:///derived/", actionLogic.ScopeStorage);
        workspaceLogic.AddExtent(workspaceLogic.GetDataWorkspace(), masterExtent);
        workspaceLogic.AddExtent(workspaceLogic.GetDataWorkspace(), derivedExtent);
        derivedExtent.elements().add(CreateElement(derivedExtent.elements(), "elem1"));

        const string reportUrl = "dm:///new-report/";
        Assert.That(workspaceLogic.FindExtentAndCollection(WorkspaceNames.WorkspaceData, reportUrl).Item1, Is.Null);

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__CheckExtentsAction);
        action.set(_Actions._Checker._CheckExtentsAction.masterUrl, "dm:///master/");
        action.set(_Actions._Checker._CheckExtentsAction.derivedUrl, "dm:///derived/");
        action.set(_Actions._Checker._CheckExtentsAction.reportUrl, reportUrl);
        action.set(_Actions._Checker._CheckExtentsAction.reportCreateExtent, true);
        var checkerConfig = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__MasterIsCompleteChecker);
        checkerConfig.set(_Actions._Checker._MasterIsCompleteChecker.name, "Master Completeness");
        action.set(_Actions._Checker._CheckExtentsAction.checkers, new[] { checkerConfig });

        await actionLogic.ExecuteAction(action);

        var (reportCollection, _) = workspaceLogic.FindExtentAndCollection(WorkspaceNames.WorkspaceData, reportUrl);
        Assert.That(reportCollection, Is.Not.Null);
        var report = reportCollection!.OfType<IElement>().ToList().FirstOrDefault() ?? throw new InvalidOperationException("Report not found");
        var entries = report.getOrDefault<IReflectiveCollection>("entries")?.OfType<IElement>().ToList() ?? throw new InvalidOperationException("Entries not found");
        Assert.That(entries, Has.Count.EqualTo(1));
        Assert.That(entries[0].getOrDefault<string>("derivedObject"), Is.EqualTo("elem1"));
        Assert.That(entries[0].getOrDefault<object>("issueType"), Is.EqualTo("MissingInMaster"));
    }

    #region MasterIsCompleteChecker Tests

    /// <summary>
    /// Verifies that when the derived extent contains an element (elem3) that does not exist in the
    /// master extent, the checker creates a single report entry with issue type MissingInMaster.
    /// </summary>
    [Test]
    public void MasterIsCompleteChecker_DerivedElementMissingFromMaster_CreatesReportEntry()
    {
        // Arrange
        var actionLogic = ActionSetTests.CreateActionLogic();
        var (masterExtent, derivedExtent, reportExtent) = CreateExtents(actionLogic);

        var masterCol = masterExtent.elements();
        var derivedCol = derivedExtent.elements();
        var reportCol = reportExtent.elements();

        masterCol.add(CreateElement(masterCol, "elem1"));
        masterCol.add(CreateElement(masterCol, "elem2"));

        derivedCol.add(CreateElement(derivedCol, "elem1"));
        derivedCol.add(CreateElement(derivedCol, "elem2"));
        derivedCol.add(CreateElement(derivedCol, "elem3"));

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__CheckExtentsAction);
        Assert.IsNotNull(action);
        action.set(_Actions._Checker._CheckExtentsAction.masterUrl, "dm:///master/");
        action.set(_Actions._Checker._CheckExtentsAction.derivedUrl, "dm:///derived/");
        action.set(_Actions._Checker._CheckExtentsAction.reportUrl, "dm:///report/");

        var checkerConfig = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__MasterIsCompleteChecker);
        Assert.IsNotNull(checkerConfig);
        checkerConfig.set(_Actions._Checker._MasterIsCompleteChecker.name, "Master Completeness");
        checkerConfig.set(_Actions._Checker._MasterIsCompleteChecker.importance, "High");
        action.set(_Actions._Checker._CheckExtentsAction.checkers, new[] { checkerConfig });

        // Act
        actionLogic.ExecuteAction(action).Wait();

        // Assert
        var reportEntries = GetReportEntries(reportCol);
        Assert.That(reportEntries, Has.Count.EqualTo(1));

        var entry = reportEntries[0];
        Assert.That(entry.getOrDefault<string>("checkerName"), Is.EqualTo("Master Completeness"));
        Assert.That(entry.getOrDefault<object>("importance")?.ToString(), Is.EqualTo("High"));
        Assert.That(entry.getOrDefault<string>("derivedObject"), Is.EqualTo("elem3"));
        Assert.That(entry.getOrDefault<string>("masterObject"), Is.Null);
        Assert.That(entry.getOrDefault<object>("issueType"), Is.EqualTo("MissingInMaster"));
        Assert.That(entry.getOrDefault<string>("message"), Does.Contain("elem3"));
    }

    /// <summary>
    /// Verifies that when all derived elements have a matching counterpart in the master extent,
    /// the checker produces no report entries (no false positives).
    /// </summary>
    [Test]
    public void MasterIsCompleteChecker_AllDerivedElementsInMaster_NoReportEntry()
    {
        // Arrange
        var actionLogic = ActionSetTests.CreateActionLogic();
        var (masterExtent, derivedExtent, reportExtent) = CreateExtents(actionLogic);

        var masterCol = masterExtent.elements();
        var derivedCol = derivedExtent.elements();
        var reportCol = reportExtent.elements();

        masterCol.add(CreateElement(masterCol, "elem1"));
        masterCol.add(CreateElement(masterCol, "elem2"));
        masterCol.add(CreateElement(masterCol, "elem3"));

        derivedCol.add(CreateElement(derivedCol, "elem1"));
        derivedCol.add(CreateElement(derivedCol, "elem2"));

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__CheckExtentsAction);
        Assert.IsNotNull(action);
        action.set(_Actions._Checker._CheckExtentsAction.masterUrl, "dm:///master/");
        action.set(_Actions._Checker._CheckExtentsAction.derivedUrl, "dm:///derived/");
        action.set(_Actions._Checker._CheckExtentsAction.reportUrl, "dm:///report/");

        var checkerConfig = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__MasterIsCompleteChecker);
        Assert.IsNotNull(checkerConfig);
        checkerConfig.set(_Actions._Checker._MasterIsCompleteChecker.name, "Master Completeness");
        checkerConfig.set(_Actions._Checker._MasterIsCompleteChecker.importance, "Low");
        action.set(_Actions._Checker._CheckExtentsAction.checkers, new[] { checkerConfig });

        // Act
        actionLogic.ExecuteAction(action).Wait();

        // Assert
        var reportEntries = GetReportEntries(reportCol);
        Assert.That(reportEntries, Has.Count.EqualTo(0));
    }

    #endregion

    #region DerivedIsCompleteChecker Tests

    /// <summary>
    /// Verifies that when the master extent contains an element (elem3) that does not exist in the
    /// derived extent, the checker creates a single report entry with issue type MissingInDerived.
    /// </summary>
    [Test]
    public void DerivedIsCompleteChecker_MasterElementMissingFromDerived_CreatesReportEntry()
    {
        // Arrange
        var actionLogic = ActionSetTests.CreateActionLogic();
        var (masterExtent, derivedExtent, reportExtent) = CreateExtents(actionLogic);

        var masterCol = masterExtent.elements();
        var derivedCol = derivedExtent.elements();
        var reportCol = reportExtent.elements();

        masterCol.add(CreateElement(masterCol, "elem1"));
        masterCol.add(CreateElement(masterCol, "elem2"));
        masterCol.add(CreateElement(masterCol, "elem3"));

        derivedCol.add(CreateElement(derivedCol, "elem1"));
        derivedCol.add(CreateElement(derivedCol, "elem2"));

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__CheckExtentsAction);
        Assert.IsNotNull(action);
        action.set(_Actions._Checker._CheckExtentsAction.masterUrl, "dm:///master/");
        action.set(_Actions._Checker._CheckExtentsAction.derivedUrl, "dm:///derived/");
        action.set(_Actions._Checker._CheckExtentsAction.reportUrl, "dm:///report/");

        var checkerConfig = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__DerivedIsCompleteChecker);
        Assert.IsNotNull(checkerConfig);
        checkerConfig.set(_Actions._Checker._DerivedIsCompleteChecker.name, "Derived Completeness");
        checkerConfig.set(_Actions._Checker._DerivedIsCompleteChecker.importance, "Critical");
        action.set(_Actions._Checker._CheckExtentsAction.checkers, new[] { checkerConfig });

        // Act
        actionLogic.ExecuteAction(action).Wait();

        // Assert
        var reportEntries = GetReportEntries(reportCol);
        Assert.That(reportEntries, Has.Count.EqualTo(1));

        var entry = reportEntries[0];
        Assert.That(entry.getOrDefault<string>("checkerName"), Is.EqualTo("Derived Completeness"));
        Assert.That(entry.getOrDefault<object>("importance")?.ToString(), Is.EqualTo("Critical"));
        Assert.That(entry.getOrDefault<string>("masterObject"), Is.EqualTo("elem3"));
        Assert.That(entry.getOrDefault<string>("derivedObject"), Is.Null);
        Assert.That(entry.getOrDefault<object>("issueType"), Is.EqualTo("MissingInDerived"));
        Assert.That(entry.getOrDefault<string>("message"), Does.Contain("elem3"));
    }

    /// <summary>
    /// Verifies that when all master elements have a matching counterpart in the derived extent,
    /// the checker produces no report entries (no false positives).
    /// </summary>
    [Test]
    public void DerivedIsCompleteChecker_AllMasterElementsInDerived_NoReportEntry()
    {
        // Arrange
        var actionLogic = ActionSetTests.CreateActionLogic();
        var (masterExtent, derivedExtent, reportExtent) = CreateExtents(actionLogic);

        var masterCol = masterExtent.elements();
        var derivedCol = derivedExtent.elements();
        var reportCol = reportExtent.elements();

        masterCol.add(CreateElement(masterCol, "elem1"));
        masterCol.add(CreateElement(masterCol, "elem2"));

        derivedCol.add(CreateElement(derivedCol, "elem1"));
        derivedCol.add(CreateElement(derivedCol, "elem2"));
        derivedCol.add(CreateElement(derivedCol, "elem3"));

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__CheckExtentsAction);
        Assert.IsNotNull(action);
        action.set(_Actions._Checker._CheckExtentsAction.masterUrl, "dm:///master/");
        action.set(_Actions._Checker._CheckExtentsAction.derivedUrl, "dm:///derived/");
        action.set(_Actions._Checker._CheckExtentsAction.reportUrl, "dm:///report/");

        var checkerConfig = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__DerivedIsCompleteChecker);
        Assert.IsNotNull(checkerConfig);
        checkerConfig.set(_Actions._Checker._DerivedIsCompleteChecker.name, "Derived Completeness");
        checkerConfig.set(_Actions._Checker._DerivedIsCompleteChecker.importance, "Medium");
        action.set(_Actions._Checker._CheckExtentsAction.checkers, new[] { checkerConfig });

        // Act
        actionLogic.ExecuteAction(action).Wait();

        // Assert
        var reportEntries = GetReportEntries(reportCol);
        Assert.That(reportEntries, Has.Count.EqualTo(0));
    }

    /// <summary>
    /// Verifies that when multiple master elements (elem2 and elem4) are missing from the derived
    /// extent, the checker creates a separate report entry for each missing element.
    /// </summary>
    [Test]
    public void DerivedIsCompleteChecker_MultipleMissingElements_CreatesMultipleReportEntries()
    {
        // Arrange
        var actionLogic = ActionSetTests.CreateActionLogic();
        var (masterExtent, derivedExtent, reportExtent) = CreateExtents(actionLogic);

        var masterCol = masterExtent.elements();
        var derivedCol = derivedExtent.elements();
        var reportCol = reportExtent.elements();

        masterCol.add(CreateElement(masterCol, "elem1"));
        masterCol.add(CreateElement(masterCol, "elem2"));
        masterCol.add(CreateElement(masterCol, "elem3"));
        masterCol.add(CreateElement(masterCol, "elem4"));

        derivedCol.add(CreateElement(derivedCol, "elem1"));
        derivedCol.add(CreateElement(derivedCol, "elem3"));

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__CheckExtentsAction);
        Assert.IsNotNull(action);
        action.set(_Actions._Checker._CheckExtentsAction.masterUrl, "dm:///master/");
        action.set(_Actions._Checker._CheckExtentsAction.derivedUrl, "dm:///derived/");
        action.set(_Actions._Checker._CheckExtentsAction.reportUrl, "dm:///report/");

        var checkerConfig = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__DerivedIsCompleteChecker);
        Assert.IsNotNull(checkerConfig);
        checkerConfig.set(_Actions._Checker._DerivedIsCompleteChecker.name, "Derived Completeness");
        checkerConfig.set(_Actions._Checker._DerivedIsCompleteChecker.importance, "High");
        action.set(_Actions._Checker._CheckExtentsAction.checkers, new[] { checkerConfig });

        // Act
        actionLogic.ExecuteAction(action).Wait();

        // Assert
        var reportEntries = GetReportEntries(reportCol);
        Assert.That(reportEntries, Has.Count.EqualTo(2));

        var missingObjects = reportEntries.Select(e => e.getOrDefault<string>("masterObject")).ToList();
        Assert.That(missingObjects, Contains.Item("elem2"));
        Assert.That(missingObjects, Contains.Item("elem4"));
    }

    #endregion

    #region PropertyIsEqualChecker Tests

    /// <summary>
    /// Verifies that when a matched pair of elements (same ID) has differing property values
    /// (master.name vs derived.label), the checker creates a report entry with issue type
    /// PropertyMismatch containing both the master and derived values in the message.
    /// </summary>
    [Test]
    public void PropertyIsEqualChecker_PropertyMismatch_CreatesReportEntry()
    {
        // Arrange
        var actionLogic = ActionSetTests.CreateActionLogic();
        var (masterExtent, derivedExtent, reportExtent) = CreateExtents(actionLogic);

        var masterCol = masterExtent.elements();
        var derivedCol = derivedExtent.elements();
        var reportCol = reportExtent.elements();

        masterCol.add(CreateElement(masterCol, "elem1", new Dictionary<string, object> { ["name"] = "Master One" }));
        masterCol.add(CreateElement(masterCol, "elem2", new Dictionary<string, object> { ["name"] = "Master Two" }));

        derivedCol.add(CreateElement(derivedCol, "elem1", new Dictionary<string, object> { ["label"] = "Master One" }));
        derivedCol.add(CreateElement(derivedCol, "elem2", new Dictionary<string, object> { ["label"] = "Different Two" }));

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__CheckExtentsAction);
        Assert.IsNotNull(action);
        action.set(_Actions._Checker._CheckExtentsAction.masterUrl, "dm:///master/");
        action.set(_Actions._Checker._CheckExtentsAction.derivedUrl, "dm:///derived/");
        action.set(_Actions._Checker._CheckExtentsAction.reportUrl, "dm:///report/");

        var checkerConfig = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__PropertyIsEqualChecker);
        Assert.IsNotNull(checkerConfig);
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.name, "Name Comparison");
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.importance, "Medium");
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.masterPropertyId, "name");
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.derivedPropertyId, "label");
        action.set(_Actions._Checker._CheckExtentsAction.checkers, new[] { checkerConfig });

        // Act
        actionLogic.ExecuteAction(action).Wait();

        // Assert
        var reportEntries = GetReportEntries(reportCol);
        Assert.That(reportEntries, Has.Count.EqualTo(1));

        var entry = reportEntries[0];
        Assert.That(entry.getOrDefault<string>("checkerName"), Is.EqualTo("Name Comparison"));
        Assert.That(entry.getOrDefault<object>("importance")?.ToString(), Is.EqualTo("Medium"));
        Assert.That(entry.getOrDefault<string>("masterObject"), Is.EqualTo("elem2"));
        Assert.That(entry.getOrDefault<string>("derivedObject"), Is.EqualTo("elem2"));
        Assert.That(entry.getOrDefault<object>("issueType"), Is.EqualTo("PropertyMismatch"));
        Assert.That(entry.getOrDefault<string>("message"), Does.Contain("elem2"));
        Assert.That(entry.getOrDefault<string>("message"), Does.Contain("Master Two"));
        Assert.That(entry.getOrDefault<string>("message"), Does.Contain("Different Two"));
    }

    /// <summary>
    /// Verifies that when all matched pairs have equal property values, the checker produces
    /// no report entries (no false positives).
    /// </summary>
    [Test]
    public void PropertyIsEqualChecker_AllPropertiesMatch_NoReportEntry()
    {
        // Arrange
        var actionLogic = ActionSetTests.CreateActionLogic();
        var (masterExtent, derivedExtent, reportExtent) = CreateExtents(actionLogic);

        var masterCol = masterExtent.elements();
        var derivedCol = derivedExtent.elements();
        var reportCol = reportExtent.elements();

        masterCol.add(CreateElement(masterCol, "elem1", new Dictionary<string, object> { ["name"] = "One" }));
        masterCol.add(CreateElement(masterCol, "elem2", new Dictionary<string, object> { ["name"] = "Two" }));

        derivedCol.add(CreateElement(derivedCol, "elem1", new Dictionary<string, object> { ["label"] = "One" }));
        derivedCol.add(CreateElement(derivedCol, "elem2", new Dictionary<string, object> { ["label"] = "Two" }));

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__CheckExtentsAction);
        Assert.IsNotNull(action);
        action.set(_Actions._Checker._CheckExtentsAction.masterUrl, "dm:///master/");
        action.set(_Actions._Checker._CheckExtentsAction.derivedUrl, "dm:///derived/");
        action.set(_Actions._Checker._CheckExtentsAction.reportUrl, "dm:///report/");

        var checkerConfig = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__PropertyIsEqualChecker);
        Assert.IsNotNull(checkerConfig);
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.name, "Name Comparison");
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.importance, "Low");
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.masterPropertyId, "name");
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.derivedPropertyId, "label");
        action.set(_Actions._Checker._CheckExtentsAction.checkers, new[] { checkerConfig });

        // Act
        actionLogic.ExecuteAction(action).Wait();

        // Assert
        var reportEntries = GetReportEntries(reportCol);
        Assert.That(reportEntries, Has.Count.EqualTo(0));
    }

    /// <summary>
    /// Verifies that when a master element has no matching derived pair (elem2 exists only in master),
    /// the property checker skips it silently and produces no report entry, since property comparison
    /// requires both sides to be present.
    /// </summary>
    [Test]
    public void PropertyIsEqualChecker_MasterElementWithoutDerivedPair_Skipped()
    {
        // Arrange
        var actionLogic = ActionSetTests.CreateActionLogic();
        var (masterExtent, derivedExtent, reportExtent) = CreateExtents(actionLogic);

        var masterCol = masterExtent.elements();
        var derivedCol = derivedExtent.elements();
        var reportCol = reportExtent.elements();

        masterCol.add(CreateElement(masterCol, "elem1", new Dictionary<string, object> { ["name"] = "One" }));
        masterCol.add(CreateElement(masterCol, "elem2", new Dictionary<string, object> { ["name"] = "Two" }));

        derivedCol.add(CreateElement(derivedCol, "elem1", new Dictionary<string, object> { ["label"] = "One" }));

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__CheckExtentsAction);
        Assert.IsNotNull(action);
        action.set(_Actions._Checker._CheckExtentsAction.masterUrl, "dm:///master/");
        action.set(_Actions._Checker._CheckExtentsAction.derivedUrl, "dm:///derived/");
        action.set(_Actions._Checker._CheckExtentsAction.reportUrl, "dm:///report/");

        var checkerConfig = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__PropertyIsEqualChecker);
        Assert.IsNotNull(checkerConfig);
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.name, "Name Comparison");
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.importance, "High");
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.masterPropertyId, "name");
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.derivedPropertyId, "label");
        action.set(_Actions._Checker._CheckExtentsAction.checkers, new[] { checkerConfig });

        // Act
        actionLogic.ExecuteAction(action).Wait();

        // Assert
        var reportEntries = GetReportEntries(reportCol);
        Assert.That(reportEntries, Has.Count.EqualTo(0));
    }

    /// <summary>
    /// Verifies that when the checker configuration omits masterPropertyId and derivedPropertyId,
    /// the checker returns early without creating any report entries, since it cannot determine
    /// which properties to compare.
    /// </summary>
    [Test]
    public void PropertyIsEqualChecker_MissingPropertyIds_ReturnsEarly()
    {
        // Arrange
        var actionLogic = ActionSetTests.CreateActionLogic();
        var (masterExtent, derivedExtent, reportExtent) = CreateExtents(actionLogic);

        var masterCol = masterExtent.elements();
        var derivedCol = derivedExtent.elements();
        var reportCol = reportExtent.elements();

        masterCol.add(CreateElement(masterCol, "elem1", new Dictionary<string, object> { ["name"] = "One" }));
        derivedCol.add(CreateElement(derivedCol, "elem1", new Dictionary<string, object> { ["label"] = "Different" }));

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__CheckExtentsAction);
        Assert.IsNotNull(action);
        action.set(_Actions._Checker._CheckExtentsAction.masterUrl, "dm:///master/");
        action.set(_Actions._Checker._CheckExtentsAction.derivedUrl, "dm:///derived/");
        action.set(_Actions._Checker._CheckExtentsAction.reportUrl, "dm:///report/");

        var checkerConfig = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__PropertyIsEqualChecker);
        Assert.IsNotNull(checkerConfig);
        checkerConfig.set(_Actions._Checker._PropertyIsEqualChecker.name, "Name Comparison");
        action.set(_Actions._Checker._CheckExtentsAction.checkers, new[] { checkerConfig });

        // Act
        actionLogic.ExecuteAction(action).Wait();

        // Assert
        var reportEntries = GetReportEntries(reportCol);
        Assert.That(reportEntries, Has.Count.EqualTo(0));
    }

    #endregion

    #region Combined Checkers Tests

    /// <summary>
    /// Verifies that when all three checkers run in a single action, each checker independently
    /// processes the extents and contributes its own report entries: MasterIsCompleteChecker finds
    /// elem3 missing in master, DerivedIsCompleteChecker finds elem4 missing in derived, and
    /// PropertyIsEqualChecker finds a property mismatch on elem2.
    /// </summary>
    [Test]
    public void CombinedCheckers_MultipleCheckers_RunInSequence()
    {
        // Arrange
        var actionLogic = ActionSetTests.CreateActionLogic();
        var (masterExtent, derivedExtent, reportExtent) = CreateExtents(actionLogic);

        var masterCol = masterExtent.elements();
        var derivedCol = derivedExtent.elements();
        var reportCol = reportExtent.elements();

        masterCol.add(CreateElement(masterCol, "elem1", new Dictionary<string, object> { ["name"] = "A" }));
        masterCol.add(CreateElement(masterCol, "elem2", new Dictionary<string, object> { ["name"] = "B" }));
        masterCol.add(CreateElement(masterCol, "elem4", new Dictionary<string, object> { ["name"] = "D" }));

        derivedCol.add(CreateElement(derivedCol, "elem1", new Dictionary<string, object> { ["label"] = "A" }));
        derivedCol.add(CreateElement(derivedCol, "elem2", new Dictionary<string, object> { ["label"] = "B-Modified" }));
        derivedCol.add(CreateElement(derivedCol, "elem3", new Dictionary<string, object> { ["label"] = "C" }));

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__CheckExtentsAction);
        Assert.IsNotNull(action);
        action.set(_Actions._Checker._CheckExtentsAction.masterUrl, "dm:///master/");
        action.set(_Actions._Checker._CheckExtentsAction.derivedUrl, "dm:///derived/");
        action.set(_Actions._Checker._CheckExtentsAction.reportUrl, "dm:///report/");

        var masterChecker = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__MasterIsCompleteChecker);
        Assert.IsNotNull(masterChecker);
        masterChecker.set(_Actions._Checker._MasterIsCompleteChecker.name, "Master Check");
        masterChecker.set(_Actions._Checker._MasterIsCompleteChecker.importance, "High");

        var derivedChecker = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__DerivedIsCompleteChecker);
        Assert.IsNotNull(derivedChecker);
        derivedChecker.set(_Actions._Checker._DerivedIsCompleteChecker.name, "Derived Check");
        derivedChecker.set(_Actions._Checker._DerivedIsCompleteChecker.importance, "High");

        var propertyChecker = InMemoryObject.CreateEmpty(_Actions.TheOne.Checker.__PropertyIsEqualChecker);
        Assert.IsNotNull(propertyChecker);
        propertyChecker.set(_Actions._Checker._PropertyIsEqualChecker.name, "Property Check");
        propertyChecker.set(_Actions._Checker._PropertyIsEqualChecker.importance, "Medium");
        propertyChecker.set(_Actions._Checker._PropertyIsEqualChecker.masterPropertyId, "name");
        propertyChecker.set(_Actions._Checker._PropertyIsEqualChecker.derivedPropertyId, "label");

        action.set(_Actions._Checker._CheckExtentsAction.checkers,
            new[] { masterChecker, derivedChecker, propertyChecker });

        // Act
        actionLogic.ExecuteAction(action).Wait();

        // Assert
        var reportEntries = GetReportEntries(reportCol);
        Assert.That(reportEntries, Has.Count.EqualTo(3));

        var issueTypes = reportEntries.Select(e => e.getOrDefault<object>("issueType").ToString()).ToList();
        Assert.That(issueTypes, Contains.Item("MissingInMaster"));
        Assert.That(issueTypes, Contains.Item("MissingInDerived"));
        Assert.That(issueTypes, Contains.Item("PropertyMismatch"));

        var missingInMaster = reportEntries.First(e => (e.getOrDefault<object>("issueType").ToString()) == "MissingInMaster");
        Assert.That(missingInMaster.getOrDefault<string>("derivedObject"), Is.EqualTo("elem3"));

        var missingInDerived = reportEntries.First(e => (e.getOrDefault<object>("issueType").ToString()) == "MissingInDerived");
        Assert.That(missingInDerived.getOrDefault<string>("masterObject"), Is.EqualTo("elem4"));

        var propertyMismatch = reportEntries.First(e => (e.getOrDefault<object>("issueType").ToString()) == "PropertyMismatch");
        Assert.That(propertyMismatch.getOrDefault<string>("masterObject"), Is.EqualTo("elem2"));
    }

    #endregion
}
