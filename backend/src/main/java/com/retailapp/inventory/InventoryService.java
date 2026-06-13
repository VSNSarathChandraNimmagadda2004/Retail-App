package com.retailapp.inventory;

import java.math.BigDecimal;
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
public class InventoryService {

    private final Map<Long, InventoryItem> items = new ConcurrentHashMap<>();
    private final AtomicLong idSequence = new AtomicLong(1);

    @PostConstruct
    void seed() {
        addItem(new InventoryRequest("Veg Burger", "Burgers", 50, new BigDecimal("5.99")));
        addItem(new InventoryRequest("Margherita Pizza", "Pizza", 30, new BigDecimal("8.49")));
    }

    public List<InventoryItem> getAllItems() {
        List<InventoryItem> result = new ArrayList<>(items.values());
        result.sort(Comparator.comparing(InventoryItem::id));
        return result;
    }

    public InventoryItem getItem(Long id) {
        InventoryItem item = items.get(id);
        if (item == null) {
            throw new NotFoundException("No inventory item was found for id " + id + ".");
        }
        return item;
    }

    public InventoryItem addItem(InventoryRequest request) {
        long id = idSequence.getAndIncrement();
        InventoryItem item = new InventoryItem(id, request.name(), request.category(), request.quantity(), request.unitPrice());
        items.put(id, item);
        return item;
    }

    public InventoryItem updateStock(Long id, int quantity) {
        InventoryItem existing = getItem(id);
        InventoryItem updated = new InventoryItem(existing.id(), existing.name(), existing.category(), quantity, existing.unitPrice());
        items.put(id, updated);
        return updated;
    }

    public void reserveStock(Long id, int quantity) {
        InventoryItem existing = getItem(id);
        if (existing.quantity() < quantity) {
            throw new IllegalArgumentException("Inventory item " + id + " does not have enough stock available.");
        }
        updateStock(id, existing.quantity() - quantity);
    }

    public void releaseStock(Long id, int quantity) {
        InventoryItem existing = getItem(id);
        updateStock(id, existing.quantity() + quantity);
    }
}
