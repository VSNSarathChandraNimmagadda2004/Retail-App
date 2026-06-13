package com.retailapp.offer;

import java.time.LocalDate;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record OfferRequest(
        @NotBlank String couponCode,
        @Min(1) @Max(100) int discountPercentage,
        @NotNull LocalDate expiryDate,
        boolean active) {
}
