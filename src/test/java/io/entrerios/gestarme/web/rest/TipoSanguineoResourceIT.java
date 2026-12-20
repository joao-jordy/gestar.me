package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.TipoSanguineoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.TipoSanguineo;
import io.entrerios.gestarme.repository.TipoSanguineoRepository;
import jakarta.persistence.EntityManager;
import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.ObjectMapper;

/**
 * Integration tests for the {@link TipoSanguineoResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class TipoSanguineoResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/tipo-sanguineos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private TipoSanguineoRepository tipoSanguineoRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restTipoSanguineoMockMvc;

    private TipoSanguineo tipoSanguineo;

    private TipoSanguineo insertedTipoSanguineo;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static TipoSanguineo createEntity() {
        return new TipoSanguineo().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static TipoSanguineo createUpdatedEntity() {
        return new TipoSanguineo().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        tipoSanguineo = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedTipoSanguineo != null) {
            tipoSanguineoRepository.delete(insertedTipoSanguineo);
            insertedTipoSanguineo = null;
        }
    }

    @Test
    @Transactional
    void createTipoSanguineo() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the TipoSanguineo
        var returnedTipoSanguineo = om.readValue(
            restTipoSanguineoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(tipoSanguineo)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            TipoSanguineo.class
        );

        // Validate the TipoSanguineo in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertTipoSanguineoUpdatableFieldsEquals(returnedTipoSanguineo, getPersistedTipoSanguineo(returnedTipoSanguineo));

        insertedTipoSanguineo = returnedTipoSanguineo;
    }

    @Test
    @Transactional
    void createTipoSanguineoWithExistingId() throws Exception {
        // Create the TipoSanguineo with an existing ID
        tipoSanguineo.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restTipoSanguineoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(tipoSanguineo)))
            .andExpect(status().isBadRequest());

        // Validate the TipoSanguineo in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllTipoSanguineos() throws Exception {
        // Initialize the database
        insertedTipoSanguineo = tipoSanguineoRepository.saveAndFlush(tipoSanguineo);

        // Get all the tipoSanguineoList
        restTipoSanguineoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(tipoSanguineo.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getTipoSanguineo() throws Exception {
        // Initialize the database
        insertedTipoSanguineo = tipoSanguineoRepository.saveAndFlush(tipoSanguineo);

        // Get the tipoSanguineo
        restTipoSanguineoMockMvc
            .perform(get(ENTITY_API_URL_ID, tipoSanguineo.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(tipoSanguineo.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingTipoSanguineo() throws Exception {
        // Get the tipoSanguineo
        restTipoSanguineoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingTipoSanguineo() throws Exception {
        // Initialize the database
        insertedTipoSanguineo = tipoSanguineoRepository.saveAndFlush(tipoSanguineo);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the tipoSanguineo
        TipoSanguineo updatedTipoSanguineo = tipoSanguineoRepository.findById(tipoSanguineo.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedTipoSanguineo are not directly saved in db
        em.detach(updatedTipoSanguineo);
        updatedTipoSanguineo.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restTipoSanguineoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedTipoSanguineo.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedTipoSanguineo))
            )
            .andExpect(status().isOk());

        // Validate the TipoSanguineo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedTipoSanguineoToMatchAllProperties(updatedTipoSanguineo);
    }

    @Test
    @Transactional
    void putNonExistingTipoSanguineo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        tipoSanguineo.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restTipoSanguineoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, tipoSanguineo.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(tipoSanguineo))
            )
            .andExpect(status().isBadRequest());

        // Validate the TipoSanguineo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchTipoSanguineo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        tipoSanguineo.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTipoSanguineoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(tipoSanguineo))
            )
            .andExpect(status().isBadRequest());

        // Validate the TipoSanguineo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamTipoSanguineo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        tipoSanguineo.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTipoSanguineoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(tipoSanguineo)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the TipoSanguineo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateTipoSanguineoWithPatch() throws Exception {
        // Initialize the database
        insertedTipoSanguineo = tipoSanguineoRepository.saveAndFlush(tipoSanguineo);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the tipoSanguineo using partial update
        TipoSanguineo partialUpdatedTipoSanguineo = new TipoSanguineo();
        partialUpdatedTipoSanguineo.setId(tipoSanguineo.getId());

        partialUpdatedTipoSanguineo.descricao(UPDATED_DESCRICAO);

        restTipoSanguineoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedTipoSanguineo.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedTipoSanguineo))
            )
            .andExpect(status().isOk());

        // Validate the TipoSanguineo in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertTipoSanguineoUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedTipoSanguineo, tipoSanguineo),
            getPersistedTipoSanguineo(tipoSanguineo)
        );
    }

    @Test
    @Transactional
    void fullUpdateTipoSanguineoWithPatch() throws Exception {
        // Initialize the database
        insertedTipoSanguineo = tipoSanguineoRepository.saveAndFlush(tipoSanguineo);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the tipoSanguineo using partial update
        TipoSanguineo partialUpdatedTipoSanguineo = new TipoSanguineo();
        partialUpdatedTipoSanguineo.setId(tipoSanguineo.getId());

        partialUpdatedTipoSanguineo.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restTipoSanguineoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedTipoSanguineo.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedTipoSanguineo))
            )
            .andExpect(status().isOk());

        // Validate the TipoSanguineo in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertTipoSanguineoUpdatableFieldsEquals(partialUpdatedTipoSanguineo, getPersistedTipoSanguineo(partialUpdatedTipoSanguineo));
    }

    @Test
    @Transactional
    void patchNonExistingTipoSanguineo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        tipoSanguineo.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restTipoSanguineoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, tipoSanguineo.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(tipoSanguineo))
            )
            .andExpect(status().isBadRequest());

        // Validate the TipoSanguineo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchTipoSanguineo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        tipoSanguineo.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTipoSanguineoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(tipoSanguineo))
            )
            .andExpect(status().isBadRequest());

        // Validate the TipoSanguineo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamTipoSanguineo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        tipoSanguineo.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTipoSanguineoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(tipoSanguineo)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the TipoSanguineo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteTipoSanguineo() throws Exception {
        // Initialize the database
        insertedTipoSanguineo = tipoSanguineoRepository.saveAndFlush(tipoSanguineo);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the tipoSanguineo
        restTipoSanguineoMockMvc
            .perform(delete(ENTITY_API_URL_ID, tipoSanguineo.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return tipoSanguineoRepository.count();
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

    protected TipoSanguineo getPersistedTipoSanguineo(TipoSanguineo tipoSanguineo) {
        return tipoSanguineoRepository.findById(tipoSanguineo.getId()).orElseThrow();
    }

    protected void assertPersistedTipoSanguineoToMatchAllProperties(TipoSanguineo expectedTipoSanguineo) {
        assertTipoSanguineoAllPropertiesEquals(expectedTipoSanguineo, getPersistedTipoSanguineo(expectedTipoSanguineo));
    }

    protected void assertPersistedTipoSanguineoToMatchUpdatableProperties(TipoSanguineo expectedTipoSanguineo) {
        assertTipoSanguineoAllUpdatablePropertiesEquals(expectedTipoSanguineo, getPersistedTipoSanguineo(expectedTipoSanguineo));
    }
}
