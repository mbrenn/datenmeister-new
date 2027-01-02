using Autofac;
using DatenMeister.DependencyInjection;
using DatenMeister.Integration.DotNet;
using NUnit.Framework;

namespace DatenMeister.Tests.Integration;

[TestFixture]
public class DatenMeisterScopeDisposalTests
{
    [TestCase(true)]
    [TestCase(false)]
    [NonParallelizable]
    public async Task GiveMeDisposalClearsActiveScope(bool asyncDisposal)
    {
        var settings = DatenMeisterTests.GetIntegrationSettings();
        settings.PerformSlimIntegration = true;
        var scope = await DatenMeisterTests.GetDatenMeisterScope(integrationSettings: settings);
        Assert.That(GiveMe.TryGetScope(), Is.SameAs(scope));

        if (asyncDisposal)
        {
            await scope.DisposeAsync();
        }
        else
        {
            scope.Dispose();
        }

        Assert.That(GiveMe.TryGetScope(), Is.Null);
    }

    [Test]
    public async Task AsyncDisposalRaisesBeforeDisposingBeforeScopeEnds()
    {
        using var container = new ContainerBuilder().Build();
        var scope = new DatenMeisterScope(container.BeginLifetimeScope());
        var events = new List<string>();
        scope.BeforeDisposing += (_, _) => events.Add("before");
        scope.CurrentScopeEnding += (_, _) => events.Add("ending");

        await scope.DisposeAsync();

        Assert.That(events, Is.EqualTo(new[] { "before", "ending" }));
    }

    [TestCase(true)]
    [TestCase(false)]
    public async Task DisposalWaitsForShutdownBeforeEndingScope(bool asyncDisposal)
    {
        using var container = new ContainerBuilder().Build();
        var started = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        var release = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        var ended = false;
        var scope = new DatenMeisterScope(container.BeginLifetimeScope(), async _ =>
        {
            started.SetResult();
            await release.Task;
        });
        scope.CurrentScopeEnding += (_, _) => ended = true;

        var disposal = asyncDisposal ? scope.DisposeAsync().AsTask() : Task.Run(scope.Dispose);
        try
        {
            await started.Task.WaitAsync(TimeSpan.FromSeconds(10));
            Assert.That(disposal.IsCompleted, Is.False);
            Assert.That(ended, Is.False);
        }
        finally
        {
            release.TrySetResult();
            await disposal.WaitAsync(TimeSpan.FromSeconds(10));
        }

        Assert.That(ended, Is.True);
    }

    [TestCase(true)]
    [TestCase(false)]
    public void ShutdownFailuresPropagate(bool asyncDisposal)
    {
        using var container = new ContainerBuilder().Build();
        var scope = new DatenMeisterScope(container.BeginLifetimeScope(), _ =>
            Task.FromException(new InvalidOperationException("shutdown failed")));

        var exception = Assert.ThrowsAsync<InvalidOperationException>(async () =>
        {
            if (asyncDisposal)
            {
                await scope.DisposeAsync();
            }
            else
            {
                scope.Dispose();
            }
        });
        Assert.That(exception!.Message, Is.EqualTo("shutdown failed"));
    }
}