package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.EstadoCivilAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.EstadoCivil;
import io.entrerios.gestarme.repository.EstadoCivilRepository;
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
 * Integration tests for the {@link EstadoCivilResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class EstadoCivilResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/estado-civils";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private EstadoCivilRepository estadoCivilRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restEstadoCivilMockMvc;

    private EstadoCivil estadoCivil;

    private EstadoCivil insertedEstadoCivil;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static EstadoCivil createEntity() {
        return new EstadoCivil().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static EstadoCivil createUpdatedEntity() {
        return new EstadoCivil().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        estadoCivil = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedEstadoCivil != null) {
            estadoCivilRepository.delete(insertedEstadoCivil);
            insertedEstadoCivil = null;
        }
    }

    @Test
    @Transactional
    void createEstadoCivil() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the EstadoCivil
        var returnedEstadoCivil = om.readValue(
            restEstadoCivilMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(estadoCivil)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            EstadoCivil.class
        );

        // Validate the EstadoCivil in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertEstadoCivilUpdatableFieldsEquals(returnedEstadoCivil, getPersistedEstadoCivil(returnedEstadoCivil));

        insertedEstadoCivil = returnedEstadoCivil;
    }

    @Test
    @Transactional
    void createEstadoCivilWithExistingId() throws Exception {
        // Create the EstadoCivil with an existing ID
        estadoCivil.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restEstadoCivilMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(estadoCivil)))
            .andExpect(status().isBadRequest());

        // Validate the EstadoCivil in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllEstadoCivils() throws Exception {
        // Initialize the database
        insertedEstadoCivil = estadoCivilRepository.saveAndFlush(estadoCivil);

        // Get all the estadoCivilList
        restEstadoCivilMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(estadoCivil.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getEstadoCivil() throws Exception {
        // Initialize the database
        insertedEstadoCivil = estadoCivilRepository.saveAndFlush(estadoCivil);

        // Get the estadoCivil
        restEstadoCivilMockMvc
            .perform(get(ENTITY_API_URL_ID, estadoCivil.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(estadoCivil.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingEstadoCivil() throws Exception {
        // Get the estadoCivil
        restEstadoCivilMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingEstadoCivil() throws Exception {
        // Initialize the database
        insertedEstadoCivil = estadoCivilRepository.saveAndFlush(estadoCivil);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the estadoCivil
        EstadoCivil updatedEstadoCivil = estadoCivilRepository.findById(estadoCivil.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedEstadoCivil are not directly saved in db
        em.detach(updatedEstadoCivil);
        updatedEstadoCivil.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restEstadoCivilMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedEstadoCivil.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedEstadoCivil))
            )
            .andExpect(status().isOk());

        // Validate the EstadoCivil in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedEstadoCivilToMatchAllProperties(updatedEstadoCivil);
    }

    @Test
    @Transactional
    void putNonExistingEstadoCivil() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        estadoCivil.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restEstadoCivilMockMvc
            .perform(
                put(ENTITY_API_URL_ID, estadoCivil.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(estadoCivil))
            )
            .andExpect(status().isBadRequest());

        // Validate the EstadoCivil in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchEstadoCivil() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        estadoCivil.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEstadoCivilMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(estadoCivil))
            )
            .andExpect(status().isBadRequest());

        // Validate the EstadoCivil in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamEstadoCivil() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        estadoCivil.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEstadoCivilMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(estadoCivil)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the EstadoCivil in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateEstadoCivilWithPatch() throws Exception {
        // Initialize the database
        insertedEstadoCivil = estadoCivilRepository.saveAndFlush(estadoCivil);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the estadoCivil using partial update
        EstadoCivil partialUpdatedEstadoCivil = new EstadoCivil();
        partialUpdatedEstadoCivil.setId(estadoCivil.getId());

        partialUpdatedEstadoCivil.nome(UPDATED_NOME);

        restEstadoCivilMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedEstadoCivil.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedEstadoCivil))
            )
            .andExpect(status().isOk());

        // Validate the EstadoCivil in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertEstadoCivilUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedEstadoCivil, estadoCivil),
            getPersistedEstadoCivil(estadoCivil)
        );
    }

    @Test
    @Transactional
    void fullUpdateEstadoCivilWithPatch() throws Exception {
        // Initialize the database
        insertedEstadoCivil = estadoCivilRepository.saveAndFlush(estadoCivil);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the estadoCivil using partial update
        EstadoCivil partialUpdatedEstadoCivil = new EstadoCivil();
        partialUpdatedEstadoCivil.setId(estadoCivil.getId());

        partialUpdatedEstadoCivil.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restEstadoCivilMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedEstadoCivil.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedEstadoCivil))
            )
            .andExpect(status().isOk());

        // Validate the EstadoCivil in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertEstadoCivilUpdatableFieldsEquals(partialUpdatedEstadoCivil, getPersistedEstadoCivil(partialUpdatedEstadoCivil));
    }

    @Test
    @Transactional
    void patchNonExistingEstadoCivil() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        estadoCivil.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restEstadoCivilMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, estadoCivil.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(estadoCivil))
            )
            .andExpect(status().isBadRequest());

        // Validate the EstadoCivil in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchEstadoCivil() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        estadoCivil.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEstadoCivilMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(estadoCivil))
            )
            .andExpect(status().isBadRequest());

        // Validate the EstadoCivil in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamEstadoCivil() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        estadoCivil.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEstadoCivilMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(estadoCivil)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the EstadoCivil in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteEstadoCivil() throws Exception {
        // Initialize the database
        insertedEstadoCivil = estadoCivilRepository.saveAndFlush(estadoCivil);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the estadoCivil
        restEstadoCivilMockMvc
            .perform(delete(ENTITY_API_URL_ID, estadoCivil.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return estadoCivilRepository.count();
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

    protected EstadoCivil getPersistedEstadoCivil(EstadoCivil estadoCivil) {
        return estadoCivilRepository.findById(estadoCivil.getId()).orElseThrow();
    }

    protected void assertPersistedEstadoCivilToMatchAllProperties(EstadoCivil expectedEstadoCivil) {
        assertEstadoCivilAllPropertiesEquals(expectedEstadoCivil, getPersistedEstadoCivil(expectedEstadoCivil));
    }

    protected void assertPersistedEstadoCivilToMatchUpdatableProperties(EstadoCivil expectedEstadoCivil) {
        assertEstadoCivilAllUpdatablePropertiesEquals(expectedEstadoCivil, getPersistedEstadoCivil(expectedEstadoCivil));
    }
}
