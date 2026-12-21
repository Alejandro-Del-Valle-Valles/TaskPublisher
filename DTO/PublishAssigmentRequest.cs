namespace TaskPublisher.DTO;

using TaskPublisher.models;


public class PublishAssignmentsRequest
{
    public required string WebhookUrl { get; set; }

    public required List<Assignment> Assignments { get; set; }
}
