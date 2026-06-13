package com.retailapp.service.impl;

import com.retailapp.model.OrderEntity;
import com.retailapp.repository.OrderRepository;
import com.retailapp.service.OrderService;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {
    private final OrderRepository repo;

    public OrderServiceImpl(OrderRepository repo) {
        this.repo = repo;
    }

    @Override
    public OrderEntity place(OrderEntity order) {
        order.setOrderDate(Instant.now());
        order.setStatus("PENDING");
        return repo.save(order);
    }

    @Override
    public List<OrderEntity> listAll() {
        return repo.findAll();
    }
}
