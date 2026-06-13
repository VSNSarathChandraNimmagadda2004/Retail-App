package com.retailapp.offer;

import java.math.BigDecimal;

public record OfferResult(String couponCode, BigDecimal originalAmount, BigDecimal discountedAmount, boolean applied) {
}
