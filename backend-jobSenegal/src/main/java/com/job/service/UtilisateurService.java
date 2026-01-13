package com.job.service;

import com.job.service.dto.UtilisateurDTO;
import java.util.List;
import java.util.Optional;

/**
 * Service Interface for managing {@link com.job.domain.Utilisateur}.
 */
public interface UtilisateurService {
    /**
     * Save a utilisateur.
     *
     * @param utilisateurDTO the entity to save.
     * @return the persisted entity.
     */
    UtilisateurDTO save(UtilisateurDTO utilisateurDTO);

    /**
     * Updates a utilisateur.
     *
     * @param utilisateurDTO the entity to update.
     * @return the persisted entity.
     */
    UtilisateurDTO update(UtilisateurDTO utilisateurDTO);

    /**
     * Partially updates a utilisateur.
     *
     * @param utilisateurDTO the entity to update partially.
     * @return the persisted entity.
     */
    Optional<UtilisateurDTO> partialUpdate(UtilisateurDTO utilisateurDTO);

    /**
     * Get all the utilisateurs.
     *
     * @return the list of entities.
     */
    List<UtilisateurDTO> findAll();

    /**
     * Get all the UtilisateurDTO where Candidat is {@code null}.
     *
     * @return the {@link List} of entities.
     */
    List<UtilisateurDTO> findAllWhereCandidatIsNull();
    /**
     * Get all the UtilisateurDTO where Recruteur is {@code null}.
     *
     * @return the {@link List} of entities.
     */
    List<UtilisateurDTO> findAllWhereRecruteurIsNull();

    /**
     * Get the "id" utilisateur.
     *
     * @param id the id of the entity.
     * @return the entity.
     */
    Optional<UtilisateurDTO> findOne(Long id);

    /**
     * Delete the "id" utilisateur.
     *
     * @param id the id of the entity.
     */
    void delete(Long id);
}
