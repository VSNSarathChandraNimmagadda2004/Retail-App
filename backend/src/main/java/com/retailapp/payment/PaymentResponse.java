package com.retailapp.payment;

import java.math.BigDecimal;

public record PaymentResponse(Long paymentId, Long orderId, BigDecimal amount, PaymentStatus status, String message) {
}
