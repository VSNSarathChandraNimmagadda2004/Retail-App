package com.retailapp.notification;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record NotificationRequest(@NotNull Long userId, @NotBlank String message) {
}
