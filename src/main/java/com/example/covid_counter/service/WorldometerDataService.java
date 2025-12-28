package com.example.covid_counter.service;

import com.example.covid_counter.model.WorldometerData;
import com.example.covid_counter.repo.WorldometerDataRepo;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WorldometerDataService {

    private final WorldometerDataRepo repo;

    public WorldometerDataService(WorldometerDataRepo repo) {
        this.repo = repo;
    }

    /**
     * Fetch all rows with optional prefix filters for country and region.
     * If no filters are provided, returns all rows.
     */
    public List<WorldometerData> getAll(String countryPrefix, String regionPrefix) {
        boolean hasCountry = countryPrefix != null && !countryPrefix.isBlank();
        boolean hasRegion = regionPrefix != null && !regionPrefix.isBlank();

        if (hasCountry && hasRegion) {
            return repo.findByCountryStartingWithIgnoreCaseAndRegionStartingWithIgnoreCase(
                    countryPrefix, regionPrefix);
        } else if (hasCountry) {
            return repo.findByCountryStartingWithIgnoreCase(countryPrefix);
        } else if (hasRegion) {
            return repo.findByRegionStartingWithIgnoreCase(regionPrefix);
        }
        return repo.findAll(); // no filters
    }

    /**
     * Update a row by numeric ID.
     */
    public WorldometerData updateById(Long id, WorldometerData updated) {
        WorldometerData existing = repo.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Record not found for id: " + id));

        // Keep ID stable
        existing.setId(id);

        existing.setCountry(updated.getCountry());
        existing.setRegion(updated.getRegion());
        existing.setPopulation(updated.getPopulation());
        existing.setTotalCases(updated.getTotalCases());
        existing.setNewCases(updated.getNewCases());
        existing.setTotalDeaths(updated.getTotalDeaths());
        existing.setNewDeaths(updated.getNewDeaths());
        existing.setTotalRecovered(updated.getTotalRecovered());
        existing.setNewRecovered(updated.getNewRecovered());
        existing.setActiveCases(updated.getActiveCases());

        return repo.save(existing);
    }
}
