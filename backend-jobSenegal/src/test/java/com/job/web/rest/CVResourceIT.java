package com.job.web.rest;

import static com.job.domain.CVAsserts.*;
import static com.job.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.job.IntegrationTest;
import com.job.domain.CV;
import com.job.repository.CVRepository;
import com.job.service.dto.CVDTO;
import com.job.service.mapper.CVMapper;
import jakarta.persistence.EntityManager;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

/**
 * Integration tests for the {@link CVResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class CVResourceIT {

    private static final byte[] DEFAULT_FICHIER = TestUtil.createByteArray(1, "0");
    private static final byte[] UPDATED_FICHIER = TestUtil.createByteArray(1, "1");
    private static final String DEFAULT_FICHIER_CONTENT_TYPE = "image/jpg";
    private static final String UPDATED_FICHIER_CONTENT_TYPE = "image/png";

    private static final Instant DEFAULT_DATE_DEPOT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_DATE_DEPOT = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final Boolean DEFAULT_EST_PUBLIC = false;
    private static final Boolean UPDATED_EST_PUBLIC = true;

    private static final String ENTITY_API_URL = "/api/cvs";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private CVRepository cVRepository;

    @Autowired
    private CVMapper cVMapper;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restCVMockMvc;

    private CV cV;

    private CV insertedCV;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static CV createEntity() {
        return new CV()
            .fichier(DEFAULT_FICHIER)
            .fichierContentType(DEFAULT_FICHIER_CONTENT_TYPE)
            .dateDepot(DEFAULT_DATE_DEPOT)
            .estPublic(DEFAULT_EST_PUBLIC);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static CV createUpdatedEntity() {
        return new CV()
            .fichier(UPDATED_FICHIER)
            .fichierContentType(UPDATED_FICHIER_CONTENT_TYPE)
            .dateDepot(UPDATED_DATE_DEPOT)
            .estPublic(UPDATED_EST_PUBLIC);
    }

    @BeforeEach
    void initTest() {
        cV = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedCV != null) {
            cVRepository.delete(insertedCV);
            insertedCV = null;
        }
    }

    @Test
    @Transactional
    void createCV() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the CV
        CVDTO cVDTO = cVMapper.toDto(cV);
        var returnedCVDTO = om.readValue(
            restCVMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cVDTO)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            CVDTO.class
        );

        // Validate the CV in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        var returnedCV = cVMapper.toEntity(returnedCVDTO);
        assertCVUpdatableFieldsEquals(returnedCV, getPersistedCV(returnedCV));

        insertedCV = returnedCV;
    }

    @Test
    @Transactional
    void createCVWithExistingId() throws Exception {
        // Create the CV with an existing ID
        cV.setId(1L);
        CVDTO cVDTO = cVMapper.toDto(cV);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restCVMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cVDTO)))
            .andExpect(status().isBadRequest());

        // Validate the CV in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllCVS() throws Exception {
        // Initialize the database
        insertedCV = cVRepository.saveAndFlush(cV);

        // Get all the cVList
        restCVMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(cV.getId().intValue())))
            .andExpect(jsonPath("$.[*].fichierContentType").value(hasItem(DEFAULT_FICHIER_CONTENT_TYPE)))
            .andExpect(jsonPath("$.[*].fichier").value(hasItem(Base64.getEncoder().encodeToString(DEFAULT_FICHIER))))
            .andExpect(jsonPath("$.[*].dateDepot").value(hasItem(DEFAULT_DATE_DEPOT.toString())))
            .andExpect(jsonPath("$.[*].estPublic").value(hasItem(DEFAULT_EST_PUBLIC)));
    }

    @Test
    @Transactional
    void getCV() throws Exception {
        // Initialize the database
        insertedCV = cVRepository.saveAndFlush(cV);

        // Get the cV
        restCVMockMvc
            .perform(get(ENTITY_API_URL_ID, cV.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(cV.getId().intValue()))
            .andExpect(jsonPath("$.fichierContentType").value(DEFAULT_FICHIER_CONTENT_TYPE))
            .andExpect(jsonPath("$.fichier").value(Base64.getEncoder().encodeToString(DEFAULT_FICHIER)))
            .andExpect(jsonPath("$.dateDepot").value(DEFAULT_DATE_DEPOT.toString()))
            .andExpect(jsonPath("$.estPublic").value(DEFAULT_EST_PUBLIC));
    }

    @Test
    @Transactional
    void getNonExistingCV() throws Exception {
        // Get the cV
        restCVMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingCV() throws Exception {
        // Initialize the database
        insertedCV = cVRepository.saveAndFlush(cV);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the cV
        CV updatedCV = cVRepository.findById(cV.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedCV are not directly saved in db
        em.detach(updatedCV);
        updatedCV
            .fichier(UPDATED_FICHIER)
            .fichierContentType(UPDATED_FICHIER_CONTENT_TYPE)
            .dateDepot(UPDATED_DATE_DEPOT)
            .estPublic(UPDATED_EST_PUBLIC);
        CVDTO cVDTO = cVMapper.toDto(updatedCV);

        restCVMockMvc
            .perform(put(ENTITY_API_URL_ID, cVDTO.getId()).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cVDTO)))
            .andExpect(status().isOk());

        // Validate the CV in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedCVToMatchAllProperties(updatedCV);
    }

    @Test
    @Transactional
    void putNonExistingCV() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cV.setId(longCount.incrementAndGet());

        // Create the CV
        CVDTO cVDTO = cVMapper.toDto(cV);

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restCVMockMvc
            .perform(put(ENTITY_API_URL_ID, cVDTO.getId()).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cVDTO)))
            .andExpect(status().isBadRequest());

        // Validate the CV in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchCV() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cV.setId(longCount.incrementAndGet());

        // Create the CV
        CVDTO cVDTO = cVMapper.toDto(cV);

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restCVMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(cVDTO))
            )
            .andExpect(status().isBadRequest());

        // Validate the CV in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamCV() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cV.setId(longCount.incrementAndGet());

        // Create the CV
        CVDTO cVDTO = cVMapper.toDto(cV);

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restCVMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cVDTO)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the CV in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateCVWithPatch() throws Exception {
        // Initialize the database
        insertedCV = cVRepository.saveAndFlush(cV);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the cV using partial update
        CV partialUpdatedCV = new CV();
        partialUpdatedCV.setId(cV.getId());

        restCVMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedCV.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedCV))
            )
            .andExpect(status().isOk());

        // Validate the CV in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertCVUpdatableFieldsEquals(createUpdateProxyForBean(partialUpdatedCV, cV), getPersistedCV(cV));
    }

    @Test
    @Transactional
    void fullUpdateCVWithPatch() throws Exception {
        // Initialize the database
        insertedCV = cVRepository.saveAndFlush(cV);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the cV using partial update
        CV partialUpdatedCV = new CV();
        partialUpdatedCV.setId(cV.getId());

        partialUpdatedCV
            .fichier(UPDATED_FICHIER)
            .fichierContentType(UPDATED_FICHIER_CONTENT_TYPE)
            .dateDepot(UPDATED_DATE_DEPOT)
            .estPublic(UPDATED_EST_PUBLIC);

        restCVMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedCV.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedCV))
            )
            .andExpect(status().isOk());

        // Validate the CV in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertCVUpdatableFieldsEquals(partialUpdatedCV, getPersistedCV(partialUpdatedCV));
    }

    @Test
    @Transactional
    void patchNonExistingCV() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cV.setId(longCount.incrementAndGet());

        // Create the CV
        CVDTO cVDTO = cVMapper.toDto(cV);

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restCVMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, cVDTO.getId()).contentType("application/merge-patch+json").content(om.writeValueAsBytes(cVDTO))
            )
            .andExpect(status().isBadRequest());

        // Validate the CV in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchCV() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cV.setId(longCount.incrementAndGet());

        // Create the CV
        CVDTO cVDTO = cVMapper.toDto(cV);

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restCVMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(cVDTO))
            )
            .andExpect(status().isBadRequest());

        // Validate the CV in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamCV() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cV.setId(longCount.incrementAndGet());

        // Create the CV
        CVDTO cVDTO = cVMapper.toDto(cV);

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restCVMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(cVDTO)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the CV in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteCV() throws Exception {
        // Initialize the database
        insertedCV = cVRepository.saveAndFlush(cV);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the cV
        restCVMockMvc.perform(delete(ENTITY_API_URL_ID, cV.getId()).accept(MediaType.APPLICATION_JSON)).andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return cVRepository.count();
    }

    protected void assertIncrementedRepositoryCount(long countBefore) {
        assertThat(countBefore + 1).isEqualTo(getRepositoryCount());
    }

    protected void assertDecrementedRepositoryCount(long countBefore) {
        assertThat(countBefore - 1).isEqualTo(getRepositoryCount());
    }

    protected void assertSameRepositoryCount(long countBefore) {
        assertThat(countBefore).isEqualTo(getRepositoryCount());
    }

    protected CV getPersistedCV(CV cV) {
        return cVRepository.findById(cV.getId()).orElseThrow();
    }

    protected void assertPersistedCVToMatchAllProperties(CV expectedCV) {
        assertCVAllPropertiesEquals(expectedCV, getPersistedCV(expectedCV));
    }

    protected void assertPersistedCVToMatchUpdatableProperties(CV expectedCV) {
        assertCVAllUpdatablePropertiesEquals(expectedCV, getPersistedCV(expectedCV));
    }
}
