package com.retailapp.controller;

import com.retailapp.model.CartItem;
import com.retailapp.service.CartService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {
    private final CartService service;

    public CartController(CartService service) {
        this.service = service;
    }

    @GetMapping
    public List<CartItem> list() {
        return service.listAll();
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public CartItem add(@RequestBody CartItem item) {
        return service.add(item);
    }
}
