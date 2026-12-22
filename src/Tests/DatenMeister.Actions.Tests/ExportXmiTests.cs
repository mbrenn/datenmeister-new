using DatenMeister.Actions.Model;
using DatenMeister.Core.Helper;
using DatenMeister.Core.Provider.InMemory;
using DatenMeister.Tests;
using NUnit.Framework;

namespace DatenMeister.Actions.Tests;

[TestFixture]
public class ExportXmiTests
{
    [Test]
    public async Task TestExportXmi()
    {
        var actionLogic = ActionSetTests.CreateActionLogic();
        ActionSetTests.CreateExtents(actionLogic);

        var temporaryStorage = DatenMeisterTests.GetPathForTemporaryStorage("export.xmi");

        var action = InMemoryObject.CreateEmpty(_Actions.TheOne.__ExportToXmiAction)
            .SetProperties(new Dictionary<string, object>
            {
                [_Actions._ExportToXmiAction.sourcePath] = "dm:///source/",
                [_Actions._ExportToXmiAction.filePath] = temporaryStorage,

            });

        await actionLogic.ExecuteAction(action);

        Assert.That(File.Exists(temporaryStorage), Is.True);

        var fileContent = File.ReadAllText(temporaryStorage);
        Assert.That(fileContent.Contains("source1.2"), Is.True);

        File.Delete(temporaryStorage);
    }
}