namespace TaskPublisher.utils;

public static class Utils
{
    public static long ToUnixTimestamp(DateTime dateTime) => new DateTimeOffset(dateTime).ToUnixTimeSeconds();
    
}