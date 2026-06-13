package com.retailapp.offer;

import java.math.BigDecimal;
import java.time.LocalDate;

public record Offer(Long id, String couponCode, int discountPercentage, LocalDate expiryDate, boolean active) {

    public BigDecimal applyDiscount(BigDecimal amount) {
        BigDecimal discount = amount.multiply(BigDecimal.valueOf(discountPercentage)).divide(BigDecimal.valueOf(100));
        return amount.subtract(discount);
    }
}
