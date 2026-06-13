package com.retailapp.common;

import java.time.Instant;
import java.util.List;

public record ApiError(
        int status,
        String error,
        String message,
        String path,
        List<String> details,
        Instant timestamp) {

    public static ApiError of(int status, String error, String message, String path) {
        return new ApiError(status, error, message, path, List.of(), Instant.now());
    }

    public static ApiError of(int status, String error, String message, String path, List<String> details) {
        return new ApiError(status, error, message, path, details, Instant.now());
    }
}
