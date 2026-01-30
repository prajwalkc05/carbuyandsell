package com.carbuysell.backend.repository;

import com.carbuysell.backend.model.Product;
import com.carbuysell.backend.controller.ProductController;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    // You can define custom queries here if needed
}