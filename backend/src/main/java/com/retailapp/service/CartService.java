package com.retailapp.service;

import com.retailapp.model.CartItem;
import java.util.List;

public interface CartService {
    CartItem add(CartItem item);
    List<CartItem> listAll();
}
