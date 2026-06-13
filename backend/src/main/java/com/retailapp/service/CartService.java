package com.retailapp.service;

import com.retailapp.model.CartItem;
import java.util.List;

public interface CartService {
    CartItem addForUser(String username, CartItem item);
    List<CartItem> listForUser(String username);
    void removeForUser(String username, Long id);
    void clearForUser(String username);
}
