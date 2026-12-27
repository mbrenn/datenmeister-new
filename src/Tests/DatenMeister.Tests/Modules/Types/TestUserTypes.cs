using DatenMeister.Core.EMOF.Implementation;
using DatenMeister.Core.Interfaces;
using DatenMeister.Core.Interfaces.MOF.Reflection;
using DatenMeister.Core.Models.EMOF;
using DatenMeister.Core.Runtime.Workspaces;
using DatenMeister.Integration.DotNet;
using NUnit.Framework;

namespace DatenMeister.Tests.Modules.Types;

[TestFixture]
public class TestUserTypes
{
    [Test]
    public async Task TestThatUserTypesAreAutomaticallyCreated()
    {
        await using var dm = await DatenMeisterTests.GetDatenMeisterScope();

        var userTypeExtent = dm.WorkspaceLogic.FindExtent(WorkspaceNames.WorkspaceTypes, WorkspaceNames.UriExtentUserTypes);
        Assert.That(userTypeExtent, Is.Not.Null);
    }

    [Test]
    public async Task TestThatUserTypesAreSurvived()
    {
        await using (var dm = await DatenMeisterTests.GetDatenMeisterScope())
        {
            var userTypeExtent =
                dm.WorkspaceLogic.FindExtent(WorkspaceNames.WorkspaceTypes, WorkspaceNames.UriExtentUserTypes);
            Assert.That(userTypeExtent, Is.Not.Null);

            var factory = new MofFactory(userTypeExtent!);
            var classElement = factory.create(_UML.TheOne.StructuredClassifiers.__Class);
            classElement.set(_UML._StructuredClassifiers._Class.name, "TestClass");
            userTypeExtent!.elements().add(classElement);

            await dm.UnuseDatenMeister();
        }

        await using (var dm = await DatenMeisterTests.GetDatenMeisterScope(false))
        {
            var userTypeExtent =
                dm.WorkspaceLogic.FindExtent(WorkspaceNames.WorkspaceTypes, WorkspaceNames.UriExtentUserTypes);
            Assert.That(userTypeExtent, Is.Not.Null);

            // Check that the created class is still existing
            var foundElement = userTypeExtent!.elements().OfType<IElement>().FirstOrDefault();
            Assert.That(foundElement, Is.Not.Null);
            Assert.That(foundElement!.get(_UML._StructuredClassifiers._Class.name), Is.EqualTo("TestClass"));
        }
    }
}