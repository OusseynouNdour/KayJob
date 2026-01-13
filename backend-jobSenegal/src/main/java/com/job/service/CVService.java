package com.job.service;

import com.job.service.dto.CVDTO;
import java.util.List;
import java.util.Optional;

/**
 * Service Interface for managing {@link com.job.domain.CV}.
 */
public interface CVService {
    /**
     * Save a cV.
     *
     * @param cVDTO the entity to save.
     * @return the persisted entity.
     */
    CVDTO save(CVDTO cVDTO);

    /**
     * Updates a cV.
     *
     * @param cVDTO the entity to update.
     * @return the persisted entity.
     */
    CVDTO update(CVDTO cVDTO);

    /**
     * Partially updates a cV.
     *
     * @param cVDTO the entity to update partially.
     * @return the persisted entity.
     */
    Optional<CVDTO> partialUpdate(CVDTO cVDTO);

    /**
     * Get all the cVS.
     *
     * @return the list of entities.
     */
    List<CVDTO> findAll();

    /**
     * Get the "id" cV.
     *
     * @param id the id of the entity.
     * @return the entity.
     */
    Optional<CVDTO> findOne(Long id);

    /**
     * Delete the "id" cV.
     *
     * @param id the id of the entity.
     */
    void delete(Long id);
}
