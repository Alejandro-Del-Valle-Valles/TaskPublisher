using TaskPublisher.models;
using TaskPublisher.services;

var builder = WebApplication.CreateBuilder(args);

// Register the Discord webhook service.
builder.Services.AddHttpClient<DiscordWebhookService>();

var app = builder.Build();

// Serve the frontend.
app.UseDefaultFiles();
app.UseStaticFiles();

// Receive and publish assignments.
app.MapPost("/api/assignments", async (
    List<Assignment> assignments,
    DiscordWebhookService discordService,
    CancellationToken cancellationToken) =>
{
    if (assignments.Count == 0)
    {
        return Results.BadRequest(new
        {
            message = "No assignments were provided."
        });
    }

    if (assignments.Count > 10)
    {
        return Results.BadRequest(new
        {
            message = "Maximum of 10 assignments per request."
        });
    }

    var results = new List<object>();

    foreach (var assignment in assignments)
    {
        try
        {
            if (string.IsNullOrWhiteSpace(assignment.Title))
            {
                results.Add(new
                {
                    title = assignment.Title,
                    success = false,
                    message = "Assignment title is required."
                });

                continue;
            }

            int statusCode =
                await discordService.SendAssignmentAsync(
                    assignment,
                    cancellationToken
                );

            results.Add(new
            {
                title = assignment.Title,
                success = true,
                statusCode
            });
        }
        catch (HttpRequestException ex)
        {
            results.Add(new
            {
                title = assignment.Title,
                success = false,
                message = ex.Message
            });
        }
    }

    return Results.Ok(new
    {
        total = assignments.Count,
        successful = results.Count(r =>
            (bool)r.GetType().GetProperty("success")!
                .GetValue(r)!),
        results
    });
});

app.Run();
