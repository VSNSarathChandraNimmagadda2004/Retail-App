package com.retailapp.offer;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;

import com.retailapp.common.NotFoundException;

@Service
public class OfferService {

    private final Map<Long, Offer> offers = new ConcurrentHashMap<>();
    private final AtomicLong idSequence = new AtomicLong(1);

    @PostConstruct
    void seed() {
        addOffer(new OfferRequest("SAVE10", 10, LocalDate.now().plusMonths(1), true));
        addOffer(new OfferRequest("WELCOME20", 20, LocalDate.now().plusMonths(2), true));
    }

    public List<Offer> getAllOffers() {
        List<Offer> result = new ArrayList<>(offers.values());
        result.sort(Comparator.comparing(Offer::id));
        return result;
    }

    public Offer addOffer(OfferRequest request) {
        long id = idSequence.getAndIncrement();
        Offer offer = new Offer(id, request.couponCode(), request.discountPercentage(), request.expiryDate(), request.active());
        offers.put(id, offer);
        return offer;
    }

    public Offer findByCouponCode(String couponCode) {
        return offers.values().stream()
                .filter(offer -> offer.couponCode().equalsIgnoreCase(couponCode))
                .findFirst()
                .orElseThrow(() -> new NotFoundException("No offer was found for coupon code '" + couponCode + "'."));
    }

    public OfferResult applyCoupon(String couponCode, BigDecimal amount) {
        Offer offer = findByCouponCode(couponCode);
        if (!offer.active() || offer.expiryDate().isBefore(LocalDate.now())) {
            return new OfferResult(couponCode, amount, amount, false);
        }
        return new OfferResult(couponCode, amount, offer.applyDiscount(amount), true);
    }
}
