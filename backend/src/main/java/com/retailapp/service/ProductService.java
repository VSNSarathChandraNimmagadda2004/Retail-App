package com.retailapp.service;

import com.retailapp.model.Product;
import java.util.List;

public interface ProductService {
    Product save(Product p);
    List<Product> findAll();
    Product findById(Long id);
}
