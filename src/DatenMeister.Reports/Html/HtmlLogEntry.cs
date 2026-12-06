using DatenMeister.HtmlEngine;
using DatenMeister.Reports.Generic;

namespace DatenMeister.Reports.Html;

/// <summary>
/// Renders a report log entry as an HTML paragraph.
/// </summary>
public class HtmlLogEntry : GenericReportLogEntry<HtmlReportCreator>
{
    /// <inheritdoc />
    public override void WriteLogEntry(HtmlReportCreator report, string cssClass)
    {
        var htmlParagraph = new HtmlParagraph(GetLogEntryText());

        // Gets the cssClass
        if (!string.IsNullOrEmpty(cssClass))
        {
            htmlParagraph.CssClass = cssClass;
        }

        // Creates the paragraph
        report.HtmlReporter.Add(htmlParagraph);
    }
}