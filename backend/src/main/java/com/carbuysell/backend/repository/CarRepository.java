package com.carbuysell.backend.repository;

import com.carbuysell.backend.model.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CarRepository extends JpaRepository<Car, Long> {

    List<Car> findByBrandIgnoreCase(String brand);

    List<Car> findByPriceLessThanEqual(Double price);

    List<Car> findByBrandIgnoreCaseAndPriceLessThanEqual(String brand, Double price);
}
