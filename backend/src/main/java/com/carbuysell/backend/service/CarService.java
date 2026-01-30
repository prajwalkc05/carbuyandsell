package com.carbuysell.backend.service;

import com.carbuysell.backend.model.Car;
import java.util.List;

public interface CarService {
    Car addCar(Car car);
    List<Car> getCars();
    void deleteCar(Long id);
}
