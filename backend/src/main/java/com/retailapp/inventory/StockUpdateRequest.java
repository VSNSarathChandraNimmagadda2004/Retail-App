package com.retailapp.inventory;

import jakarta.validation.constraints.Min;

public record StockUpdateRequest(@Min(0) int quantity) {
}
