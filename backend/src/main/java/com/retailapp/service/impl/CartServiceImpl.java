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
    public CartItem addForUser(String username, CartItem item) {
        CartItem existing = repo.findByUsernameAndProductId(username, item.getProductId()).orElse(null);
        if (existing != null) {
            existing.setQuantity(existing.getQuantity() + item.getQuantity());
            return repo.save(existing);
        }

        item.setUsername(username);
        return repo.save(item);
    }

    @Override
    public List<CartItem> listForUser(String username) {
        return repo.findByUsernameOrderByIdAsc(username);
    }

    @Override
    public void removeForUser(String username, Long id) {
        repo.deleteByUsernameAndId(username, id);
    }

    @Override
    public void clearForUser(String username) {
        repo.deleteByUsername(username);
    }
}
