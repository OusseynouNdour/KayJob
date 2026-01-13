package com.job.web.rest;

import com.job.domain.Candidat;
import com.job.domain.Recruteur;
import com.job.domain.OffreEmploi;
import com.job.domain.Utilisateur;
import com.job.domain.Localisation;
import com.job.repository.CandidatRepository;
import com.job.repository.RecruteurRepository;
import com.job.repository.OffreEmploiRepository;
import com.job.repository.UtilisateurRepository;
import com.job.repository.LocalisationRepository;
import java.util.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class GlobalSearchResource {

    private final CandidatRepository candidatRepository;
    private final RecruteurRepository recruteurRepository;
    private final OffreEmploiRepository offreEmploiRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final LocalisationRepository localisationRepository;

    public GlobalSearchResource(
        CandidatRepository candidatRepository,
        RecruteurRepository recruteurRepository,
        OffreEmploiRepository offreEmploiRepository,
        UtilisateurRepository utilisateurRepository,
        LocalisationRepository localisationRepository
    ) {
        this.candidatRepository = candidatRepository;
        this.recruteurRepository = recruteurRepository;
        this.offreEmploiRepository = offreEmploiRepository;
        this.utilisateurRepository = utilisateurRepository;
        this.localisationRepository = localisationRepository;
    }

    @GetMapping("/search")
    public Map<String, Object> globalSearch(@RequestParam String keyword) {
        Map<String, Object> results = new HashMap<>();

        List<Candidat> candidats = candidatRepository.findByNiveauEtudeContainingIgnoreCaseOrCompetencesContainingIgnoreCase(keyword, keyword);
        List<Recruteur> recruteurs = recruteurRepository.findByNomEntrepriseContainingIgnoreCaseOrSecteurActiviteContainingIgnoreCase(keyword, keyword);
        List<OffreEmploi> offres = offreEmploiRepository.findByTitreContainingIgnoreCaseOrDescriptionContainingIgnoreCase(keyword, keyword);
        List<Utilisateur> utilisateurs = utilisateurRepository.findByNomContainingIgnoreCaseOrPrenomContainingIgnoreCaseOrEmailContainingIgnoreCase(keyword, keyword, keyword);
        List<Localisation> localisations = localisationRepository.findByRegionContainingIgnoreCaseOrVilleContainingIgnoreCase(keyword, keyword);

        results.put("candidats", candidats);
        results.put("recruteurs", recruteurs);
        results.put("offres", offres);
        results.put("utilisateurs", utilisateurs);
        results.put("localisations", localisations);

        return results;
    }
}
