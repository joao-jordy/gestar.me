package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.GrauDeParentescoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.GrauDeParentesco;
import io.entrerios.gestarme.repository.GrauDeParentescoRepository;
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
 * Integration tests for the {@link GrauDeParentescoResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class GrauDeParentescoResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/grau-de-parentescos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private GrauDeParentescoRepository grauDeParentescoRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restGrauDeParentescoMockMvc;

    private GrauDeParentesco grauDeParentesco;

    private GrauDeParentesco insertedGrauDeParentesco;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static GrauDeParentesco createEntity() {
        return new GrauDeParentesco().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static GrauDeParentesco createUpdatedEntity() {
        return new GrauDeParentesco().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        grauDeParentesco = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedGrauDeParentesco != null) {
            grauDeParentescoRepository.delete(insertedGrauDeParentesco);
            insertedGrauDeParentesco = null;
        }
    }

    @Test
    @Transactional
    void createGrauDeParentesco() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the GrauDeParentesco
        var returnedGrauDeParentesco = om.readValue(
            restGrauDeParentescoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(grauDeParentesco)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            GrauDeParentesco.class
        );

        // Validate the GrauDeParentesco in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertGrauDeParentescoUpdatableFieldsEquals(returnedGrauDeParentesco, getPersistedGrauDeParentesco(returnedGrauDeParentesco));

        insertedGrauDeParentesco = returnedGrauDeParentesco;
    }

    @Test
    @Transactional
    void createGrauDeParentescoWithExistingId() throws Exception {
        // Create the GrauDeParentesco with an existing ID
        grauDeParentesco.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restGrauDeParentescoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(grauDeParentesco)))
            .andExpect(status().isBadRequest());

        // Validate the GrauDeParentesco in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllGrauDeParentescos() throws Exception {
        // Initialize the database
        insertedGrauDeParentesco = grauDeParentescoRepository.saveAndFlush(grauDeParentesco);

        // Get all the grauDeParentescoList
        restGrauDeParentescoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(grauDeParentesco.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getGrauDeParentesco() throws Exception {
        // Initialize the database
        insertedGrauDeParentesco = grauDeParentescoRepository.saveAndFlush(grauDeParentesco);

        // Get the grauDeParentesco
        restGrauDeParentescoMockMvc
            .perform(get(ENTITY_API_URL_ID, grauDeParentesco.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(grauDeParentesco.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingGrauDeParentesco() throws Exception {
        // Get the grauDeParentesco
        restGrauDeParentescoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingGrauDeParentesco() throws Exception {
        // Initialize the database
        insertedGrauDeParentesco = grauDeParentescoRepository.saveAndFlush(grauDeParentesco);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the grauDeParentesco
        GrauDeParentesco updatedGrauDeParentesco = grauDeParentescoRepository.findById(grauDeParentesco.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedGrauDeParentesco are not directly saved in db
        em.detach(updatedGrauDeParentesco);
        updatedGrauDeParentesco.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restGrauDeParentescoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedGrauDeParentesco.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedGrauDeParentesco))
            )
            .andExpect(status().isOk());

        // Validate the GrauDeParentesco in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedGrauDeParentescoToMatchAllProperties(updatedGrauDeParentesco);
    }

    @Test
    @Transactional
    void putNonExistingGrauDeParentesco() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        grauDeParentesco.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restGrauDeParentescoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, grauDeParentesco.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(grauDeParentesco))
            )
            .andExpect(status().isBadRequest());

        // Validate the GrauDeParentesco in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchGrauDeParentesco() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        grauDeParentesco.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGrauDeParentescoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(grauDeParentesco))
            )
            .andExpect(status().isBadRequest());

        // Validate the GrauDeParentesco in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamGrauDeParentesco() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        grauDeParentesco.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGrauDeParentescoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(grauDeParentesco)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the GrauDeParentesco in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateGrauDeParentescoWithPatch() throws Exception {
        // Initialize the database
        insertedGrauDeParentesco = grauDeParentescoRepository.saveAndFlush(grauDeParentesco);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the grauDeParentesco using partial update
        GrauDeParentesco partialUpdatedGrauDeParentesco = new GrauDeParentesco();
        partialUpdatedGrauDeParentesco.setId(grauDeParentesco.getId());

        restGrauDeParentescoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedGrauDeParentesco.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedGrauDeParentesco))
            )
            .andExpect(status().isOk());

        // Validate the GrauDeParentesco in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertGrauDeParentescoUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedGrauDeParentesco, grauDeParentesco),
            getPersistedGrauDeParentesco(grauDeParentesco)
        );
    }

    @Test
    @Transactional
    void fullUpdateGrauDeParentescoWithPatch() throws Exception {
        // Initialize the database
        insertedGrauDeParentesco = grauDeParentescoRepository.saveAndFlush(grauDeParentesco);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the grauDeParentesco using partial update
        GrauDeParentesco partialUpdatedGrauDeParentesco = new GrauDeParentesco();
        partialUpdatedGrauDeParentesco.setId(grauDeParentesco.getId());

        partialUpdatedGrauDeParentesco.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restGrauDeParentescoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedGrauDeParentesco.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedGrauDeParentesco))
            )
            .andExpect(status().isOk());

        // Validate the GrauDeParentesco in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertGrauDeParentescoUpdatableFieldsEquals(
            partialUpdatedGrauDeParentesco,
            getPersistedGrauDeParentesco(partialUpdatedGrauDeParentesco)
        );
    }

    @Test
    @Transactional
    void patchNonExistingGrauDeParentesco() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        grauDeParentesco.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restGrauDeParentescoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, grauDeParentesco.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(grauDeParentesco))
            )
            .andExpect(status().isBadRequest());

        // Validate the GrauDeParentesco in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchGrauDeParentesco() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        grauDeParentesco.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGrauDeParentescoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(grauDeParentesco))
            )
            .andExpect(status().isBadRequest());

        // Validate the GrauDeParentesco in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamGrauDeParentesco() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        grauDeParentesco.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGrauDeParentescoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(grauDeParentesco)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the GrauDeParentesco in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteGrauDeParentesco() throws Exception {
        // Initialize the database
        insertedGrauDeParentesco = grauDeParentescoRepository.saveAndFlush(grauDeParentesco);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the grauDeParentesco
        restGrauDeParentescoMockMvc
            .perform(delete(ENTITY_API_URL_ID, grauDeParentesco.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return grauDeParentescoRepository.count();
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

    protected GrauDeParentesco getPersistedGrauDeParentesco(GrauDeParentesco grauDeParentesco) {
        return grauDeParentescoRepository.findById(grauDeParentesco.getId()).orElseThrow();
    }

    protected void assertPersistedGrauDeParentescoToMatchAllProperties(GrauDeParentesco expectedGrauDeParentesco) {
        assertGrauDeParentescoAllPropertiesEquals(expectedGrauDeParentesco, getPersistedGrauDeParentesco(expectedGrauDeParentesco));
    }

    protected void assertPersistedGrauDeParentescoToMatchUpdatableProperties(GrauDeParentesco expectedGrauDeParentesco) {
        assertGrauDeParentescoAllUpdatablePropertiesEquals(
            expectedGrauDeParentesco,
            getPersistedGrauDeParentesco(expectedGrauDeParentesco)
        );
    }
}
