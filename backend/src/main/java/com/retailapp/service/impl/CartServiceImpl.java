package com.retailapp.service.impl;

import com.retailapp.model.CartItem;
import com.retailapp.repository.CartRepository;
import com.retailapp.service.CartService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartServiceImpl implements CartService {
    private final CartRepository repo;

    public CartServiceImpl(CartRepository repo) {
        this.repo = repo;
    }

    @Override
    public CartItem add(CartItem item) {
        return repo.save(item);
    }

    @Override
    public List<CartItem> listAll() {
        return repo.findAll();
    }
}
