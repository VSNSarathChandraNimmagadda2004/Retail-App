package com.retailapp.service;

import com.retailapp.model.Offer;
import java.util.List;

public interface OfferService {
    Offer create(Offer offer);
    List<Offer> listAll();
}
