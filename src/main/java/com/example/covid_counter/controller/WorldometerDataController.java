package com.example.covid_counter.controller;

import com.example.covid_counter.model.WorldometerData;
import com.example.covid_counter.service.WorldometerDataService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST endpoints for worldometer_dat table.
 * - GET /worldometer?country=In&region=As filters by prefixes
 * - PUT /worldometer/{id} updates the record by numeric ID
 */
@RestController
@RequestMapping("/worldometer")
public class WorldometerDataController {

    private final WorldometerDataService service;

    public WorldometerDataController(WorldometerDataService service) {
        this.service = service;
    }

    /**
     * List worldometer rows with optional prefix filters.
     * Both filters are optional; pass either or both.
     */
    @GetMapping
    public List<WorldometerData> getAll(
            @RequestParam(required = false) String country,
            @RequestParam(required = false) String region) {
        return service.getAll(country, region);
    }

    /**
     * Update a single record by numeric ID.
     */
    @PutMapping("/{id}")
    public WorldometerData updateById(
            @PathVariable Long id,
            @RequestBody WorldometerData updated) {
        return service.updateById(id, updated);
    }
}
