package com.retailapp.service;

import com.retailapp.model.OrderEntity;
import java.util.List;

public interface OrderService {
    OrderEntity place(OrderEntity order);
    List<OrderEntity> listAll();
}
