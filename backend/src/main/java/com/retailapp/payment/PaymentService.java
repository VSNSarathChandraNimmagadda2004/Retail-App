package com.retailapp.payment;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Service;

import com.retailapp.common.NotFoundException;

@Service
public class PaymentService {

    private final Map<Long, PaymentRecord> payments = new ConcurrentHashMap<>();
    private final AtomicLong idSequence = new AtomicLong(1);

    public PaymentResponse initiatePayment(PaymentRequest request) {
        long id = idSequence.getAndIncrement();
        PaymentRecord payment = new PaymentRecord(
                id,
                request.orderId(),
                request.amount(),
                request.method(),
                PaymentStatus.INITIATED,
                "TXN-" + id,
                Instant.now());
        payments.put(id, payment);
        return new PaymentResponse(id, request.orderId(), request.amount(), PaymentStatus.INITIATED, "Payment initiated successfully");
    }

    public PaymentResponse verifyPayment(Long paymentId) {
        PaymentRecord record = payments.get(paymentId);
        if (record == null) {
            throw new NotFoundException("No payment was found for id " + paymentId + ".");
        }
        PaymentRecord updated = new PaymentRecord(
                record.id(),
                record.orderId(),
                record.amount(),
                record.method(),
                PaymentStatus.VERIFIED,
                record.reference(),
                record.createdAt());
        payments.put(paymentId, updated);
        return new PaymentResponse(updated.id(), updated.orderId(), updated.amount(), updated.status(), "Payment verified successfully");
    }

    public List<PaymentRecord> getTransactions() {
        List<PaymentRecord> result = new ArrayList<>(payments.values());
        result.sort(Comparator.comparing(PaymentRecord::id));
        return result;
    }
}
