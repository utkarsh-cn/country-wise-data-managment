package com.example.covid_counter.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

import java.math.BigDecimal;

/**
 * Entity that maps to `worldometer_dat` table whose columns are:
 * ID, Country, Region, Population, Total_Cases, Total_Deaths,
 * Total_Recovered, Active_Cases, New_Cases, New_Deaths, New_Recovered
 */
@Entity
@Data
@Table(name = "worldometer_dat")
public class WorldometerData {

    @Id
    @Column(name = "ID")
    private Long id;

    @Column(name = "Country")
    private String country;

    // Some sources call this 'Region' rather than 'Continent'
    @Column(name = "Region")
    private String region;

    @Column(name = "Population")
    private Long population;

    @Column(name = "Total_Cases")
    private Long totalCases;

    @Column(name = "New_Cases")
    private Long newCases;

    @Column(name = "Total_Deaths")
    private Long totalDeaths;

    @Column(name = "New_Deaths")
    private Long newDeaths;

    @Column(name = "Total_Recovered")
    private Long totalRecovered;

    @Column(name = "New_Recovered")
    private Long newRecovered;

    @Column(name = "Active_Cases")
    private Long activeCases;

}
