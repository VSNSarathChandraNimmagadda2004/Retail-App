package com.retailapp.controller;

import com.retailapp.model.CartItem;
import com.retailapp.service.CartService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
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
    public List<CartItem> list(Authentication authentication) {
        return service.listForUser(authentication.getName());
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public CartItem add(Authentication authentication, @RequestBody CartItem item) {
        return service.addForUser(authentication.getName(), item);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public void remove(Authentication authentication, @PathVariable Long id) {
        service.removeForUser(authentication.getName(), id);
    }

    @DeleteMapping
    @PreAuthorize("isAuthenticated()")
    public void clear(Authentication authentication) {
        service.clearForUser(authentication.getName());
    }
}
