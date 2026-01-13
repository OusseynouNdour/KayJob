package com.job.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.job.domain.Localisation;

/**
 * Spring Data JPA repository for the Localisation entity.
 */
@Repository
public interface LocalisationRepository extends JpaRepository<Localisation, Long> {
    List<Localisation> findByRegionContainingIgnoreCaseOrVilleContainingIgnoreCase(String region, String ville);
}
