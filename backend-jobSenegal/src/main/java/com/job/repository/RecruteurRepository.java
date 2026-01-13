package com.job.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.job.domain.Recruteur;

@Repository
public interface RecruteurRepository extends JpaRepository<Recruteur, Long> {
    List<Recruteur> findByNomEntrepriseContainingIgnoreCaseOrSecteurActiviteContainingIgnoreCase(String nom, String secteur);
}
