using TaskPublisher.models;
using System.Net.Http.Json;
using TaskPublisher.utils;

namespace TaskPublisher.services;


public class DiscordWebhookService
{
    private readonly HttpClient _httpClient;
    private readonly string _webhookUrl;

    public DiscordWebhookService(
        HttpClient httpClient,
        string webhookUrl)
    {
        _httpClient = httpClient;
        _webhookUrl = webhookUrl;
    }

    /// <summary>
    /// Sends an assignment to the Discord channel.
    /// </summary>
    public async Task<int> SendAssignmentAsync(
        Assignment assignment,
        CancellationToken cancellationToken = default)
    {
        long unixTimestamp = Utils.ToUnixTimestamp(assignment.DueDate);

        var payload = new
        {
            embeds = new[]
            {
                new
                {
                    title = assignment.Title,
                    description = assignment.Description,
                    color = Convert.ToInt32(assignment.Color, 16),
                    fields = new[]
                    {
                        new
                        {
                            name = "Asignatura",
                            value = assignment.Subject,
                            inline = true
                        },
                        new
                        {
                            name = "Fecha límite:",
                            value = $"<t:{unixTimestamp}:F>\n⏳ <t:{unixTimestamp}:R>",
                            inline = true
                        },
                        new
                        {
                            name = "Enlace a la tarea:",
                            value = assignment.Url,
                            inline = false
                        }
                    }
                }
            }
        };

        using HttpResponseMessage response =
            await _httpClient.PostAsJsonAsync(
                _webhookUrl,
                payload,
                cancellationToken
            );

        response.EnsureSuccessStatusCode();

        return (int)response.StatusCode;
    }
}
