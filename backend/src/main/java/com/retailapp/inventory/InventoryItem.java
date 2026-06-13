package com.retailapp.inventory;

import java.math.BigDecimal;

public record InventoryItem(Long id, String name, String category, int quantity, BigDecimal unitPrice) {
}
