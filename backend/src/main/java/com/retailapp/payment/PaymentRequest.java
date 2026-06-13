package com.retailapp.payment;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

public record PaymentRequest(
        @NotNull Long orderId,
        @NotNull @DecimalMin("0.0") BigDecimal amount,
        @NotNull PaymentMethod method) {
}
