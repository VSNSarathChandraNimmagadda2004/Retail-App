package com.retailapp.controller;

import com.retailapp.model.OrderEntity;
import com.retailapp.service.OrderService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService service;

    public OrderController(OrderService service) {
        this.service = service;
    }

    @PostMapping
    public OrderEntity place(@RequestBody OrderEntity order) {
        return service.place(order);
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<OrderEntity> all() {
        return service.listAll();
    }
}
