package com.retailapp.service.impl;

import com.retailapp.model.Offer;
import com.retailapp.repository.OfferRepository;
import com.retailapp.service.OfferService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OfferServiceImpl implements OfferService {
    private final OfferRepository repo;

    public OfferServiceImpl(OfferRepository repo) {
        this.repo = repo;
    }

    @Override
    public Offer create(Offer offer) {
        return repo.save(offer);
    }

    @Override
    public List<Offer> listAll() {
        return repo.findAll();
    }
}
