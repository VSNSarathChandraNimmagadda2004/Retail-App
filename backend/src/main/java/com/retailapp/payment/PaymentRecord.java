package com.retailapp.payment;

import java.math.BigDecimal;
import java.time.Instant;

public record PaymentRecord(Long id, Long orderId, BigDecimal amount, PaymentMethod method, PaymentStatus status, String reference, Instant createdAt) {
}
