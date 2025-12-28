package com.example.covid_counter.repo;

import com.example.covid_counter.model.WorldometerData;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

// Repository uses Long as the ID type (maps to 'ID' column in DB)
public interface WorldometerDataRepo extends JpaRepository<WorldometerData, Long> {

    List<WorldometerData> findByCountryStartingWithIgnoreCase(String country);

    List<WorldometerData> findByRegionStartingWithIgnoreCase(String region);

    List<WorldometerData> findByCountryStartingWithIgnoreCaseAndRegionStartingWithIgnoreCase(
            String country, String region);
}
