namespace DatenMeister.Actions.ActionHandler.Checker;

/// <summary>
/// Holds the runtime state for the checker subsystem. It is stored in the
/// <c>ScopeStorage</c> so that the <c>CheckExtentsActionHandler</c> can
/// retrieve the registered checker instances at execution time.
/// </summary>
public class CheckerLogicState
{
    /// <summary>
    /// The list of checker implementations that are available for extent
    /// comparison. Each registered checker is consulted in order until one
    /// claims responsibility for a given checker configuration.
    /// </summary>
    public List<IChecker> RegisteredCheckers { get; set; } = new();

    /// <summary>
    /// Defaults the default checker logic state including some basic checkers.
    /// </summary>
    /// <returns>The created checker state</returns>
    public static CheckerLogicState CreateDefault()
    {
        var checkerState = new CheckerLogicState();
        checkerState.RegisteredCheckers.Add(new MasterIsCompleteChecker());
        checkerState.RegisteredCheckers.Add(new DerivedIsCompleteChecker());
        checkerState.RegisteredCheckers.Add(new PropertyIsEqualChecker());
        return checkerState;
    }
}