package com.carbuysell.backend.controller;

import com.carbuysell.backend.model.Car;
import com.carbuysell.backend.repository.CarRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/cars")
@CrossOrigin("*")
public class CarController {

    private final CarRepository carRepository;

    // Constructor injection (recommended)
    public CarController(CarRepository carRepository) {
        this.carRepository = carRepository;
    }

    @PostMapping
    public Car addCar(@RequestBody Car car) {
        return carRepository.save(car);
    }

    @GetMapping
    public List<Car> getCars() {
        return carRepository.findAll();
    }

    @GetMapping("/{id}")
    public Car getCarById(@PathVariable Long id) {
        return carRepository.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public Car updateCar(@PathVariable Long id, @RequestBody Car updatedCar) {
        return carRepository.findById(id)
                .map(car -> {
                    car.setBrand(updatedCar.getBrand());
                    car.setModel(updatedCar.getModel());
                    car.setPrice(updatedCar.getPrice());
                    return carRepository.save(car);
                })
                .orElse(null);
    }

    @DeleteMapping("/{id}")
    public String deleteCar(@PathVariable Long id) {
        carRepository.deleteById(id);
        return "Car deleted successfully!";
    }

    @GetMapping("/brand/{brand}")
    public List<Car> getCarsByBrand(@PathVariable String brand) {
        return carRepository.findByBrandIgnoreCase(brand);
    }

    @GetMapping("/price/{price}")
    public List<Car> getCarsByMaxPrice(@PathVariable double price) {
        return carRepository.findByPriceLessThanEqual(price);
    }

    @GetMapping("/search")
    public List<Car> searchCars(
            @RequestParam(required = false) String brand,
            @RequestParam(required = false) Double maxPrice) {
        if (brand != null && maxPrice != null)
            return carRepository.findByBrandIgnoreCaseAndPriceLessThanEqual(brand, maxPrice);
        else if (brand != null)
            return carRepository.findByBrandIgnoreCase(brand);
        else if (maxPrice != null)
            return carRepository.findByPriceLessThanEqual(maxPrice);
        return carRepository.findAll();
    }
}