using DatenMeister.Core.Interfaces.MOF.Reflection;
using DatenMeister.Core.Models;
using DatenMeister.Reports.Html;

namespace DatenMeister.Reports.Generic;

/// <summary>
/// Evaluates report log-entry nodes using a format-specific report creator.
/// </summary>
/// <typeparam name="T">The type of report creator used to render the entry.</typeparam>
public abstract class GenericReportLogEntry<T> : IGenericReportEvaluator<T> where T : GenericReportCreator
{
    /// <inheritdoc />
    public bool IsRelevant(IElement element)
    {
        var metaClass = element.getMetaClass();
        return metaClass?.equals(_Reports.TheOne.Elements.__ReportLogEntry) == true;
    }

    /// <inheritdoc />
    public void Evaluate(ReportLogic reportLogic, T reportCreator, IElement reportNode)
    {
        var cssClass = 
            reportNode.getOrDefault<string>(_Reports._Elements._ReportLogEntry.cssClass);
        
        WriteLogEntry(reportCreator, cssClass);
    }

    /// <summary>
    /// Returns the creation text using the current local time and environment user name.
    /// </summary>
    /// <returns>The formatted creation time and user name.</returns>
    public string GetLogEntryText()
    {
        return 
            $"Created: {DateTime.Now:yyyy-MM-dd HH:mm:ss} by {Environment.UserName}";
    }
    
    /// <summary>
    /// Writes the log entry in the report creator's output format.
    /// </summary>
    /// <param name="report">The report creator receiving the entry.</param>
    /// <param name="cssClass">The CSS class to be used for the log entry.</param>
    public abstract void WriteLogEntry(T report, string cssClass);
}