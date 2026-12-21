using TaskPublisher.DTO;
using TaskPublisher.services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpClient();

var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

app.MapPost("/api/assignments", async (
    PublishAssignmentsRequest request,
    IHttpClientFactory httpClientFactory,
    CancellationToken cancellationToken) =>
{
    if (request.Assignments is null ||
        request.Assignments.Count == 0)
    {
        return Results.BadRequest(new
        {
            message = "No se han asignado tareas"
        });
    }

    if (request.Assignments.Count > 10)
    {
        return Results.BadRequest(new
        {
            message = "El límite máximo son 10 tareas."
        });
    }

    using var httpClient = httpClientFactory.CreateClient();

    var discordService = new DiscordWebhookService(
        httpClient,
        request.WebhookUrl
    );

    var results = new List<AssignmentPublishResult>();

    foreach (var assignment in request.Assignments)
    {
        try
        {
            if (string.IsNullOrWhiteSpace(assignment.Title))
            {
                results.Add(new AssignmentPublishResult
                {
                    Title = assignment.Title ?? "Desconocido",
                    Success = false,
                    Error = "El título de la tarea es obligatorio."
                });

                continue;
            }

            int statusCode =
                await discordService.SendAssignmentAsync(
                    assignment,
                    cancellationToken
                );

            results.Add(new AssignmentPublishResult
            {
                Title = assignment.Title,
                Success = true,
                StatusCode = statusCode
            });
        }
        catch (HttpRequestException ex)
        {
            results.Add(new AssignmentPublishResult
            {
                Title = assignment.Title ?? "Sín título",
                Success = false,
                Error = ex.Message
            });
        }
    }

    return Results.Ok(new
    {
        Total = results.Count,
        Successful = results.Count(r => r.Success),
        Failed = results.Count(r => !r.Success),
        Results = results
    });
});

app.Run();
