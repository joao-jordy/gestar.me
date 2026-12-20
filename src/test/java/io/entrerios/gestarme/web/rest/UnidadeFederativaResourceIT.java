package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.UnidadeFederativaAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.UnidadeFederativa;
import io.entrerios.gestarme.repository.UnidadeFederativaRepository;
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
 * Integration tests for the {@link UnidadeFederativaResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class UnidadeFederativaResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/unidade-federativas";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private UnidadeFederativaRepository unidadeFederativaRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restUnidadeFederativaMockMvc;

    private UnidadeFederativa unidadeFederativa;

    private UnidadeFederativa insertedUnidadeFederativa;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static UnidadeFederativa createEntity() {
        return new UnidadeFederativa().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static UnidadeFederativa createUpdatedEntity() {
        return new UnidadeFederativa().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        unidadeFederativa = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedUnidadeFederativa != null) {
            unidadeFederativaRepository.delete(insertedUnidadeFederativa);
            insertedUnidadeFederativa = null;
        }
    }

    @Test
    @Transactional
    void createUnidadeFederativa() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the UnidadeFederativa
        var returnedUnidadeFederativa = om.readValue(
            restUnidadeFederativaMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(unidadeFederativa)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            UnidadeFederativa.class
        );

        // Validate the UnidadeFederativa in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertUnidadeFederativaUpdatableFieldsEquals(returnedUnidadeFederativa, getPersistedUnidadeFederativa(returnedUnidadeFederativa));

        insertedUnidadeFederativa = returnedUnidadeFederativa;
    }

    @Test
    @Transactional
    void createUnidadeFederativaWithExistingId() throws Exception {
        // Create the UnidadeFederativa with an existing ID
        unidadeFederativa.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restUnidadeFederativaMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(unidadeFederativa)))
            .andExpect(status().isBadRequest());

        // Validate the UnidadeFederativa in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllUnidadeFederativas() throws Exception {
        // Initialize the database
        insertedUnidadeFederativa = unidadeFederativaRepository.saveAndFlush(unidadeFederativa);

        // Get all the unidadeFederativaList
        restUnidadeFederativaMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(unidadeFederativa.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getUnidadeFederativa() throws Exception {
        // Initialize the database
        insertedUnidadeFederativa = unidadeFederativaRepository.saveAndFlush(unidadeFederativa);

        // Get the unidadeFederativa
        restUnidadeFederativaMockMvc
            .perform(get(ENTITY_API_URL_ID, unidadeFederativa.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(unidadeFederativa.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingUnidadeFederativa() throws Exception {
        // Get the unidadeFederativa
        restUnidadeFederativaMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingUnidadeFederativa() throws Exception {
        // Initialize the database
        insertedUnidadeFederativa = unidadeFederativaRepository.saveAndFlush(unidadeFederativa);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the unidadeFederativa
        UnidadeFederativa updatedUnidadeFederativa = unidadeFederativaRepository.findById(unidadeFederativa.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedUnidadeFederativa are not directly saved in db
        em.detach(updatedUnidadeFederativa);
        updatedUnidadeFederativa.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restUnidadeFederativaMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedUnidadeFederativa.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedUnidadeFederativa))
            )
            .andExpect(status().isOk());

        // Validate the UnidadeFederativa in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedUnidadeFederativaToMatchAllProperties(updatedUnidadeFederativa);
    }

    @Test
    @Transactional
    void putNonExistingUnidadeFederativa() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        unidadeFederativa.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restUnidadeFederativaMockMvc
            .perform(
                put(ENTITY_API_URL_ID, unidadeFederativa.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(unidadeFederativa))
            )
            .andExpect(status().isBadRequest());

        // Validate the UnidadeFederativa in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchUnidadeFederativa() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        unidadeFederativa.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restUnidadeFederativaMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(unidadeFederativa))
            )
            .andExpect(status().isBadRequest());

        // Validate the UnidadeFederativa in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamUnidadeFederativa() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        unidadeFederativa.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restUnidadeFederativaMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(unidadeFederativa)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the UnidadeFederativa in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateUnidadeFederativaWithPatch() throws Exception {
        // Initialize the database
        insertedUnidadeFederativa = unidadeFederativaRepository.saveAndFlush(unidadeFederativa);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the unidadeFederativa using partial update
        UnidadeFederativa partialUpdatedUnidadeFederativa = new UnidadeFederativa();
        partialUpdatedUnidadeFederativa.setId(unidadeFederativa.getId());

        partialUpdatedUnidadeFederativa.descricao(UPDATED_DESCRICAO);

        restUnidadeFederativaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedUnidadeFederativa.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedUnidadeFederativa))
            )
            .andExpect(status().isOk());

        // Validate the UnidadeFederativa in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertUnidadeFederativaUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedUnidadeFederativa, unidadeFederativa),
            getPersistedUnidadeFederativa(unidadeFederativa)
        );
    }

    @Test
    @Transactional
    void fullUpdateUnidadeFederativaWithPatch() throws Exception {
        // Initialize the database
        insertedUnidadeFederativa = unidadeFederativaRepository.saveAndFlush(unidadeFederativa);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the unidadeFederativa using partial update
        UnidadeFederativa partialUpdatedUnidadeFederativa = new UnidadeFederativa();
        partialUpdatedUnidadeFederativa.setId(unidadeFederativa.getId());

        partialUpdatedUnidadeFederativa.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restUnidadeFederativaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedUnidadeFederativa.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedUnidadeFederativa))
            )
            .andExpect(status().isOk());

        // Validate the UnidadeFederativa in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertUnidadeFederativaUpdatableFieldsEquals(
            partialUpdatedUnidadeFederativa,
            getPersistedUnidadeFederativa(partialUpdatedUnidadeFederativa)
        );
    }

    @Test
    @Transactional
    void patchNonExistingUnidadeFederativa() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        unidadeFederativa.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restUnidadeFederativaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, unidadeFederativa.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(unidadeFederativa))
            )
            .andExpect(status().isBadRequest());

        // Validate the UnidadeFederativa in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchUnidadeFederativa() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        unidadeFederativa.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restUnidadeFederativaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(unidadeFederativa))
            )
            .andExpect(status().isBadRequest());

        // Validate the UnidadeFederativa in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamUnidadeFederativa() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        unidadeFederativa.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restUnidadeFederativaMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(unidadeFederativa)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the UnidadeFederativa in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteUnidadeFederativa() throws Exception {
        // Initialize the database
        insertedUnidadeFederativa = unidadeFederativaRepository.saveAndFlush(unidadeFederativa);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the unidadeFederativa
        restUnidadeFederativaMockMvc
            .perform(delete(ENTITY_API_URL_ID, unidadeFederativa.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return unidadeFederativaRepository.count();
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

    protected UnidadeFederativa getPersistedUnidadeFederativa(UnidadeFederativa unidadeFederativa) {
        return unidadeFederativaRepository.findById(unidadeFederativa.getId()).orElseThrow();
    }

    protected void assertPersistedUnidadeFederativaToMatchAllProperties(UnidadeFederativa expectedUnidadeFederativa) {
        assertUnidadeFederativaAllPropertiesEquals(expectedUnidadeFederativa, getPersistedUnidadeFederativa(expectedUnidadeFederativa));
    }

    protected void assertPersistedUnidadeFederativaToMatchUpdatableProperties(UnidadeFederativa expectedUnidadeFederativa) {
        assertUnidadeFederativaAllUpdatablePropertiesEquals(
            expectedUnidadeFederativa,
            getPersistedUnidadeFederativa(expectedUnidadeFederativa)
        );
    }
}
