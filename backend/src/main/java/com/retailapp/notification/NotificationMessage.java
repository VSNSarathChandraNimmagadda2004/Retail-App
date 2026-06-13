package com.retailapp.notification;

import java.time.Instant;

public record NotificationMessage(Long id, Long userId, String message, NotificationStatus status, Instant createdAt) {
}
