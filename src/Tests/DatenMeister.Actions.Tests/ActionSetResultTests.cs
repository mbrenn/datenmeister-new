using DatenMeister.Actions.ActionHandler;
using DatenMeister.Actions.Model;
using DatenMeister.Core.Helper;
using DatenMeister.Core.Interfaces.MOF.Common;
using DatenMeister.Core.Interfaces.MOF.Reflection;
using DatenMeister.Core.Provider.InMemory;
using NUnit.Framework;

namespace DatenMeister.Actions.Tests;

[TestFixture]
public class ActionSetResultTests
{
    [Test]
    public async Task EmptySetReturnsSuccessfulActionResult()
    {
        var result = await ActionSetTests.CreateActionLogic().ExecuteActionSet(CreateSet());

        AssertResult(result, true, 0);
    }

    [Test]
    public async Task SuccessfulActionsReturnSuccessfulActionResult()
    {
        var (logic, handler) = CreateLogic();
        var first = handler.Add(ActionModelHelper.CreateSuccessActionResult());
        var second = handler.Add(null);

        var result = await logic.ExecuteActionSet(CreateSet(first, second));

        AssertResult(result, true, 2);
        Assert.That(handler.Executed, Is.EqualTo([first, second]));
    }

    [Test]
    public async Task FailedActionPropagatesReason()
    {
        var (logic, handler) = CreateLogic();
        var action = handler.Add(ActionModelHelper.CreateFailedActionResult("first failure"));

        var result = await logic.ExecuteActionSet(CreateSet(action));

        AssertResult(result, false, 1);
        Assert.That(result!.getOrDefault<string>(_Actions._ActionResult.reason), Does.Contain("first failure"));
    }

    [Test]
    public async Task FailuresAreAggregatedAndLaterActionsStillExecute()
    {
        var (logic, handler) = CreateLogic();
        var first = handler.Add(ActionModelHelper.CreateFailedActionResult("first failure"));
        var second = handler.Add(ActionModelHelper.CreateFailedActionResult("second failure"));
        var last = handler.Add(ActionModelHelper.CreateSuccessActionResult());

        var result = await logic.ExecuteActionSet(CreateSet(first, second, last));

        AssertResult(result, false, 3);
        var reason = result!.getOrDefault<string>(_Actions._ActionResult.reason);
        Assert.That(reason, Does.Contain("first failure").And.Contain("second failure"));
        Assert.That(handler.Executed, Is.EqualTo([first, second, last]));
    }

    [Test]
    public async Task DisabledFailureIsNotExecutedOrPropagated()
    {
        var (logic, handler) = CreateLogic();
        var disabled = handler.Add(ActionModelHelper.CreateFailedActionResult("disabled failure"));
        disabled.set(_Actions._Action.isDisabled, true);
        var enabled = handler.Add(ActionModelHelper.CreateSuccessActionResult());

        var result = await logic.ExecuteActionSet(CreateSet(disabled, enabled));

        AssertResult(result, true, 1);
        Assert.That(handler.Executed, Is.EqualTo([enabled]));
    }

    [Test]
    public async Task NestedFailurePropagatesAndOuterSetContinues()
    {
        var (logic, handler) = CreateLogic();
        var inner = handler.Add(ActionModelHelper.CreateFailedActionResult("nested failure"));
        var after = handler.Add(ActionModelHelper.CreateSuccessActionResult());

        var result = await logic.ExecuteActionSet(CreateSet(CreateSet(inner), after));

        AssertResult(result, false, 2);
        Assert.That(result!.getOrDefault<string>(_Actions._ActionResult.reason), Does.Contain("nested failure"));
        Assert.That(handler.Executed, Is.EqualTo([inner, after]));
    }

    private static IElement CreateSet(params IElement[] actions)
    {
        var set = InMemoryObject.CreateEmpty(_Actions.TheOne.__ActionSet);
        foreach (var action in actions)
        {
            set.get<IReflectiveCollection>(_Actions._ActionSet.action).add(action);
        }

        return set;
    }

    /// <summary>
    /// Installs the test handler before the normal handlers. Unregistered actions,
    /// including nested sets, remain the responsibility of the normal handlers.
    /// </summary>
    private static (ActionLogic logic, RecordingHandler handler) CreateLogic()
    {
        var logic = ActionSetTests.CreateActionLogic();
        var handler = new RecordingHandler();
        logic.ScopeStorage.Get<ActionLogicState>().ActionHandlers.Insert(0, handler);
        return (logic, handler);
    }

    private static void AssertResult(IElement? result, bool success, int count)
    {
        Assert.That(result, Is.Not.Null);
        Assert.That(result!.getMetaClass()?.equals(_Actions.TheOne.__ActionResult), Is.True);
        Assert.That(result.getOrDefault<bool>(_Actions._ActionResult.isSuccess), Is.EqualTo(success));
        Assert.That(result.getOrDefault<int>("numberOfActions"), Is.EqualTo(count));
    }

    /// <summary>
    /// Associates each action with a predetermined result and records execution order,
    /// allowing tests to exercise ActionLogic without performing real actions.
    /// </summary>
    private class RecordingHandler : IActionHandler
    {
        private readonly Dictionary<IElement, IElement?> _results = new();
        public List<IElement> Executed { get; } = [];

        /// <summary>
        /// Creates a distinct action and registers the result Evaluate should return for it.
        /// </summary>
        public IElement Add(IElement? result)
        {
            var action = InMemoryObject.CreateEmpty(_Actions.TheOne.__LoggingWriterAction);
            _results.Add(action, result);
            return action;
        }

        /// <summary>
        /// Intercepts only registered actions; all others use the regular handler selection.
        /// </summary>
        public bool IsResponsible(IElement node) => _results.ContainsKey(node);

        public Task<IElement?> Evaluate(ActionLogic actionLogic, IElement action, string? actionVerb)
        {
            Executed.Add(action);
            return Task.FromResult(_results[action]);
        }
    }
}