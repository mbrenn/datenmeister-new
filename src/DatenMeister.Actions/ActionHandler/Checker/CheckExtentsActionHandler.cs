using BurnSystems.Logging;
using DatenMeister.Actions.Model;
using DatenMeister.Core.Interfaces;
using DatenMeister.Core.Interfaces.MOF.Common;
using DatenMeister.Core.Interfaces.MOF.Reflection;
using DatenMeister.Core.Models;
using DatenMeister.Core.Provider.InMemory;
using DatenMeister.Core.Runtime.Workspaces;
using DatenMeister.Extent.Manager.ExtentStorage;

namespace DatenMeister.Actions.ActionHandler.Checker;

/// <summary>
/// Action handler that orchestrates the comparison of two extents using
/// registered checkers. Each checker verifies a specific criterion and
/// reports findings to the report extent.
/// </summary>
public class CheckExtentsActionHandler : IActionHandler
{
    /// <summary>
    /// Logger for this class
    /// </summary>
    private static readonly ILogger Logger = new ClassLogger(typeof(CheckExtentsActionHandler));
    
    public bool IsResponsible(IElement node)
    {
        return node.getMetaClass()?.equals(
            _Actions.TheOne.Checker.__CheckExtentsAction) == true;
    }

    public async Task<IElement?> Evaluate(ActionLogic actionLogic, IElement action, string? actionVerb)
    {
        var workspaceLogic = actionLogic.WorkspaceLogic;
        var scopeStorage = actionLogic.ScopeStorage;
        var masterWorkspace = action.getOrDefault<string?>(_Actions._Checker._CheckExtentsAction.masterWorkspace)
                              ?? WorkspaceNames.WorkspaceData;
        var masterUrl = action.getOrDefault<string>(_Actions._Checker._CheckExtentsAction.masterUrl);
        var masterId = action.getOrDefault<string?>(_Actions._Checker._CheckExtentsAction.masterId) ?? "id";
        var derivedWorkspace = action.getOrDefault<string?>(_Actions._Checker._CheckExtentsAction.derivedWorkspace)
                               ?? WorkspaceNames.WorkspaceData;
        var derivedId = action.getOrDefault<string?>(_Actions._Checker._CheckExtentsAction.derivedId) ?? "id";
        var derivedUrl = action.getOrDefault<string>(_Actions._Checker._CheckExtentsAction.derivedUrl);
        var reportWorkspace = action.getOrDefault<string?>(_Actions._Checker._CheckExtentsAction.reportWorkspace)
                              ?? WorkspaceNames.WorkspaceData;
        var reportUrl = action.getOrDefault<string>(_Actions._Checker._CheckExtentsAction.reportUrl);
        var reportCreateExtent = action.getOrDefault<bool>(_Actions._Checker._CheckExtentsAction.reportCreateExtent);
        var checkers = action.getOrDefault<IReflectiveCollection?>(_Actions._Checker._CheckExtentsAction.checkers);
        if (checkers == null)
        {
            Logger.Info("No checkers specified");
            return null;
        }

        var (masterCollection, _) = workspaceLogic.FindExtentAndCollection(masterWorkspace, masterUrl);
        if (masterCollection == null)
        {
            throw new InvalidOperationException($"Master extent not found at '{masterWorkspace}:{masterUrl}'.");
        }

        var (derivedCollection, _) = workspaceLogic.FindExtentAndCollection(derivedWorkspace, derivedUrl);
        if (derivedCollection == null)
        {
            throw new InvalidOperationException($"Derived extent not found at '{derivedWorkspace}:{derivedUrl}'.");
        }

        var (reportCollection, _) = workspaceLogic.FindExtentAndCollection(reportWorkspace, reportUrl);
        if (reportCollection == null)
        {
            if (reportCreateExtent)
            {
                // User wants to create an extent
                var inMemoryConfig =
                    new ExtentLoaderConfigs.InMemoryLoaderConfig_Wrapper(InMemoryObject.TemporaryFactory)
                    {
                        name = "Report",
                        extentUri = reportUrl,
                        workspaceId = reportWorkspace
                    };

                var extentManager = new ExtentManager(workspaceLogic, scopeStorage);
                var result  = await extentManager.LoadExtent(inMemoryConfig.GetWrappedElement());
                if (result.LoadingState is not ExtentLoadingState.Loaded and not ExtentLoadingState.LoadedReadOnly)
                {
                    throw new InvalidOperationException(
                        $"Temporary Extent for {reportUrl} (State: {result.LoadingState}) could not be created: {result.FailLoadingMessage}.");
                }
                
                reportCollection = result.Extent?.elements() ?? throw new InvalidOperationException("Should not happen");
            }
            else
            {
                throw new InvalidOperationException($"Report extent not found at '{reportWorkspace}:{reportUrl}'.");
            }
        }
        
        var reportLog = ReportHelper.CreateLogWrapper(reportCollection);
        reportLog.extentUriMaster = masterUrl;
        reportLog.extentUriDerived = derivedUrl;
        reportLog.created = DateTime.Now;
        reportCollection.add(reportLog.GetWrappedElement());
        
        // Walks through the checkers
        var checkerLogicState = actionLogic.ScopeStorage.Get<CheckerLogicState>();

        foreach (var checkerConfig in checkers.OfType<IElement>())
        {
            var parameters = new CheckerParameter(
                checkerConfig,
                masterCollection, masterId,
                derivedCollection, derivedId,
                reportLog.GetWrappedElement());

            foreach (var checker in checkerLogicState.RegisteredCheckers
                         .Where(checker => checker.IsResponsible(checkerConfig)))
            {
                await checker.Check(parameters);
            }
        }

        return null;
    }
}
