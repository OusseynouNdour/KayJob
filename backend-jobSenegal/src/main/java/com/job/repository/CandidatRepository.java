package com.job.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.job.domain.Candidat;

/**
 * Spring Data JPA repository for the Candidat entity.
 */
@SuppressWarnings("unused")
@Repository
public interface CandidatRepository extends JpaRepository<Candidat, Long> {
    List<Candidat> findByNiveauEtudeContainingIgnoreCaseOrCompetencesContainingIgnoreCase(String niveau, String comp);
}
