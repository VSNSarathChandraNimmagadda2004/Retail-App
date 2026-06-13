package com.retailapp.controller;

import com.retailapp.model.Offer;
import com.retailapp.service.OfferService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/offers")
public class OfferController {
    private final OfferService service;

    public OfferController(OfferService service) {
        this.service = service;
    }

    @GetMapping
    public List<Offer> all() {
        return service.listAll();
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','SUPPLIER')")
    public Offer create(@RequestBody Offer offer) {
        return service.create(offer);
    }
}
