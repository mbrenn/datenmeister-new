using DatenMeister.Reports.Generic;

namespace DatenMeister.Reports.Adoc;

/// <summary>
/// Renders a report log entry as an AsciiDoc paragraph.
/// </summary>
public class AdocLogEntry : GenericReportLogEntry<AdocReportCreator>
{
    /// <inheritdoc />
    public override void WriteLogEntry(AdocReportCreator reportCreator, string _)
    {
        reportCreator.TextWriter.WriteLine($"{GetLogEntryText()}");
        reportCreator.TextWriter.WriteLine(string.Empty);
    }
}