namespace TaskPublisher.models;

/// <summary>
/// Represents an assignment that can be published to Discord.
/// </summary>

public class Assignment
{
    required public string Title { get; set; }

    public string Subject { get; set; } = "Sin Asignatura";

    public string Description { get; set; } = "Sin Descripción";

    required public DateTime DueDate { get; set; }

    public string Url { get; set; } = "Sin Enlace";

    /// <summary>
    /// Hexadecimal color code without the # prefix.
    /// </summary>
    required public string Color { get; set; }
}
