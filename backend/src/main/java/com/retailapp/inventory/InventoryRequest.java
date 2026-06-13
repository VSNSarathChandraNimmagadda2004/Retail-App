package com.retailapp.inventory;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record InventoryRequest(
        @NotBlank String name,
        @NotBlank String category,
        @Min(0) int quantity,
        @NotNull @DecimalMin("0.0") BigDecimal unitPrice) {
}
