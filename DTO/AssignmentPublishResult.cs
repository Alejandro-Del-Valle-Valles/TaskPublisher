namespace TaskPublisher.DTO;


public class AssignmentPublishResult
{
    public required string Title { get; set; }

    public bool Success { get; set; }

    public int? StatusCode { get; set; }

    public string? Error { get; set; }
}
