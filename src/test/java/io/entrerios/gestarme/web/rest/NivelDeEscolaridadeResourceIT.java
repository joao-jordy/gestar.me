package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.NivelDeEscolaridadeAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.NivelDeEscolaridade;
import io.entrerios.gestarme.repository.NivelDeEscolaridadeRepository;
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
 * Integration tests for the {@link NivelDeEscolaridadeResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class NivelDeEscolaridadeResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/nivel-de-escolaridades";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private NivelDeEscolaridadeRepository nivelDeEscolaridadeRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restNivelDeEscolaridadeMockMvc;

    private NivelDeEscolaridade nivelDeEscolaridade;

    private NivelDeEscolaridade insertedNivelDeEscolaridade;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static NivelDeEscolaridade createEntity() {
        return new NivelDeEscolaridade().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static NivelDeEscolaridade createUpdatedEntity() {
        return new NivelDeEscolaridade().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        nivelDeEscolaridade = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedNivelDeEscolaridade != null) {
            nivelDeEscolaridadeRepository.delete(insertedNivelDeEscolaridade);
            insertedNivelDeEscolaridade = null;
        }
    }

    @Test
    @Transactional
    void createNivelDeEscolaridade() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the NivelDeEscolaridade
        var returnedNivelDeEscolaridade = om.readValue(
            restNivelDeEscolaridadeMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(nivelDeEscolaridade)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            NivelDeEscolaridade.class
        );

        // Validate the NivelDeEscolaridade in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertNivelDeEscolaridadeUpdatableFieldsEquals(
            returnedNivelDeEscolaridade,
            getPersistedNivelDeEscolaridade(returnedNivelDeEscolaridade)
        );

        insertedNivelDeEscolaridade = returnedNivelDeEscolaridade;
    }

    @Test
    @Transactional
    void createNivelDeEscolaridadeWithExistingId() throws Exception {
        // Create the NivelDeEscolaridade with an existing ID
        nivelDeEscolaridade.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restNivelDeEscolaridadeMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(nivelDeEscolaridade)))
            .andExpect(status().isBadRequest());

        // Validate the NivelDeEscolaridade in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllNivelDeEscolaridades() throws Exception {
        // Initialize the database
        insertedNivelDeEscolaridade = nivelDeEscolaridadeRepository.saveAndFlush(nivelDeEscolaridade);

        // Get all the nivelDeEscolaridadeList
        restNivelDeEscolaridadeMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(nivelDeEscolaridade.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getNivelDeEscolaridade() throws Exception {
        // Initialize the database
        insertedNivelDeEscolaridade = nivelDeEscolaridadeRepository.saveAndFlush(nivelDeEscolaridade);

        // Get the nivelDeEscolaridade
        restNivelDeEscolaridadeMockMvc
            .perform(get(ENTITY_API_URL_ID, nivelDeEscolaridade.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(nivelDeEscolaridade.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingNivelDeEscolaridade() throws Exception {
        // Get the nivelDeEscolaridade
        restNivelDeEscolaridadeMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingNivelDeEscolaridade() throws Exception {
        // Initialize the database
        insertedNivelDeEscolaridade = nivelDeEscolaridadeRepository.saveAndFlush(nivelDeEscolaridade);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the nivelDeEscolaridade
        NivelDeEscolaridade updatedNivelDeEscolaridade = nivelDeEscolaridadeRepository.findById(nivelDeEscolaridade.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedNivelDeEscolaridade are not directly saved in db
        em.detach(updatedNivelDeEscolaridade);
        updatedNivelDeEscolaridade.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restNivelDeEscolaridadeMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedNivelDeEscolaridade.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedNivelDeEscolaridade))
            )
            .andExpect(status().isOk());

        // Validate the NivelDeEscolaridade in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedNivelDeEscolaridadeToMatchAllProperties(updatedNivelDeEscolaridade);
    }

    @Test
    @Transactional
    void putNonExistingNivelDeEscolaridade() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        nivelDeEscolaridade.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restNivelDeEscolaridadeMockMvc
            .perform(
                put(ENTITY_API_URL_ID, nivelDeEscolaridade.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(nivelDeEscolaridade))
            )
            .andExpect(status().isBadRequest());

        // Validate the NivelDeEscolaridade in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchNivelDeEscolaridade() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        nivelDeEscolaridade.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restNivelDeEscolaridadeMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(nivelDeEscolaridade))
            )
            .andExpect(status().isBadRequest());

        // Validate the NivelDeEscolaridade in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamNivelDeEscolaridade() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        nivelDeEscolaridade.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restNivelDeEscolaridadeMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(nivelDeEscolaridade)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the NivelDeEscolaridade in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateNivelDeEscolaridadeWithPatch() throws Exception {
        // Initialize the database
        insertedNivelDeEscolaridade = nivelDeEscolaridadeRepository.saveAndFlush(nivelDeEscolaridade);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the nivelDeEscolaridade using partial update
        NivelDeEscolaridade partialUpdatedNivelDeEscolaridade = new NivelDeEscolaridade();
        partialUpdatedNivelDeEscolaridade.setId(nivelDeEscolaridade.getId());

        partialUpdatedNivelDeEscolaridade.nome(UPDATED_NOME);

        restNivelDeEscolaridadeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedNivelDeEscolaridade.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedNivelDeEscolaridade))
            )
            .andExpect(status().isOk());

        // Validate the NivelDeEscolaridade in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertNivelDeEscolaridadeUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedNivelDeEscolaridade, nivelDeEscolaridade),
            getPersistedNivelDeEscolaridade(nivelDeEscolaridade)
        );
    }

    @Test
    @Transactional
    void fullUpdateNivelDeEscolaridadeWithPatch() throws Exception {
        // Initialize the database
        insertedNivelDeEscolaridade = nivelDeEscolaridadeRepository.saveAndFlush(nivelDeEscolaridade);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the nivelDeEscolaridade using partial update
        NivelDeEscolaridade partialUpdatedNivelDeEscolaridade = new NivelDeEscolaridade();
        partialUpdatedNivelDeEscolaridade.setId(nivelDeEscolaridade.getId());

        partialUpdatedNivelDeEscolaridade.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restNivelDeEscolaridadeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedNivelDeEscolaridade.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedNivelDeEscolaridade))
            )
            .andExpect(status().isOk());

        // Validate the NivelDeEscolaridade in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertNivelDeEscolaridadeUpdatableFieldsEquals(
            partialUpdatedNivelDeEscolaridade,
            getPersistedNivelDeEscolaridade(partialUpdatedNivelDeEscolaridade)
        );
    }

    @Test
    @Transactional
    void patchNonExistingNivelDeEscolaridade() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        nivelDeEscolaridade.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restNivelDeEscolaridadeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, nivelDeEscolaridade.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(nivelDeEscolaridade))
            )
            .andExpect(status().isBadRequest());

        // Validate the NivelDeEscolaridade in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchNivelDeEscolaridade() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        nivelDeEscolaridade.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restNivelDeEscolaridadeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(nivelDeEscolaridade))
            )
            .andExpect(status().isBadRequest());

        // Validate the NivelDeEscolaridade in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamNivelDeEscolaridade() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        nivelDeEscolaridade.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restNivelDeEscolaridadeMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(nivelDeEscolaridade)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the NivelDeEscolaridade in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteNivelDeEscolaridade() throws Exception {
        // Initialize the database
        insertedNivelDeEscolaridade = nivelDeEscolaridadeRepository.saveAndFlush(nivelDeEscolaridade);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the nivelDeEscolaridade
        restNivelDeEscolaridadeMockMvc
            .perform(delete(ENTITY_API_URL_ID, nivelDeEscolaridade.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return nivelDeEscolaridadeRepository.count();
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

    protected NivelDeEscolaridade getPersistedNivelDeEscolaridade(NivelDeEscolaridade nivelDeEscolaridade) {
        return nivelDeEscolaridadeRepository.findById(nivelDeEscolaridade.getId()).orElseThrow();
    }

    protected void assertPersistedNivelDeEscolaridadeToMatchAllProperties(NivelDeEscolaridade expectedNivelDeEscolaridade) {
        assertNivelDeEscolaridadeAllPropertiesEquals(
            expectedNivelDeEscolaridade,
            getPersistedNivelDeEscolaridade(expectedNivelDeEscolaridade)
        );
    }

    protected void assertPersistedNivelDeEscolaridadeToMatchUpdatableProperties(NivelDeEscolaridade expectedNivelDeEscolaridade) {
        assertNivelDeEscolaridadeAllUpdatablePropertiesEquals(
            expectedNivelDeEscolaridade,
            getPersistedNivelDeEscolaridade(expectedNivelDeEscolaridade)
        );
    }
}
