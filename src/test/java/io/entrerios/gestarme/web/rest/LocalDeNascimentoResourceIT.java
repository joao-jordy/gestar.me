package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.LocalDeNascimentoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.LocalDeNascimento;
import io.entrerios.gestarme.repository.LocalDeNascimentoRepository;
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
 * Integration tests for the {@link LocalDeNascimentoResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class LocalDeNascimentoResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/local-de-nascimentos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private LocalDeNascimentoRepository localDeNascimentoRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restLocalDeNascimentoMockMvc;

    private LocalDeNascimento localDeNascimento;

    private LocalDeNascimento insertedLocalDeNascimento;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static LocalDeNascimento createEntity() {
        return new LocalDeNascimento().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static LocalDeNascimento createUpdatedEntity() {
        return new LocalDeNascimento().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        localDeNascimento = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedLocalDeNascimento != null) {
            localDeNascimentoRepository.delete(insertedLocalDeNascimento);
            insertedLocalDeNascimento = null;
        }
    }

    @Test
    @Transactional
    void createLocalDeNascimento() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the LocalDeNascimento
        var returnedLocalDeNascimento = om.readValue(
            restLocalDeNascimentoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(localDeNascimento)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            LocalDeNascimento.class
        );

        // Validate the LocalDeNascimento in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertLocalDeNascimentoUpdatableFieldsEquals(returnedLocalDeNascimento, getPersistedLocalDeNascimento(returnedLocalDeNascimento));

        insertedLocalDeNascimento = returnedLocalDeNascimento;
    }

    @Test
    @Transactional
    void createLocalDeNascimentoWithExistingId() throws Exception {
        // Create the LocalDeNascimento with an existing ID
        localDeNascimento.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restLocalDeNascimentoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(localDeNascimento)))
            .andExpect(status().isBadRequest());

        // Validate the LocalDeNascimento in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllLocalDeNascimentos() throws Exception {
        // Initialize the database
        insertedLocalDeNascimento = localDeNascimentoRepository.saveAndFlush(localDeNascimento);

        // Get all the localDeNascimentoList
        restLocalDeNascimentoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(localDeNascimento.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getLocalDeNascimento() throws Exception {
        // Initialize the database
        insertedLocalDeNascimento = localDeNascimentoRepository.saveAndFlush(localDeNascimento);

        // Get the localDeNascimento
        restLocalDeNascimentoMockMvc
            .perform(get(ENTITY_API_URL_ID, localDeNascimento.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(localDeNascimento.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingLocalDeNascimento() throws Exception {
        // Get the localDeNascimento
        restLocalDeNascimentoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingLocalDeNascimento() throws Exception {
        // Initialize the database
        insertedLocalDeNascimento = localDeNascimentoRepository.saveAndFlush(localDeNascimento);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the localDeNascimento
        LocalDeNascimento updatedLocalDeNascimento = localDeNascimentoRepository.findById(localDeNascimento.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedLocalDeNascimento are not directly saved in db
        em.detach(updatedLocalDeNascimento);
        updatedLocalDeNascimento.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restLocalDeNascimentoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedLocalDeNascimento.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedLocalDeNascimento))
            )
            .andExpect(status().isOk());

        // Validate the LocalDeNascimento in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedLocalDeNascimentoToMatchAllProperties(updatedLocalDeNascimento);
    }

    @Test
    @Transactional
    void putNonExistingLocalDeNascimento() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        localDeNascimento.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restLocalDeNascimentoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, localDeNascimento.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(localDeNascimento))
            )
            .andExpect(status().isBadRequest());

        // Validate the LocalDeNascimento in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchLocalDeNascimento() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        localDeNascimento.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restLocalDeNascimentoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(localDeNascimento))
            )
            .andExpect(status().isBadRequest());

        // Validate the LocalDeNascimento in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamLocalDeNascimento() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        localDeNascimento.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restLocalDeNascimentoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(localDeNascimento)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the LocalDeNascimento in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateLocalDeNascimentoWithPatch() throws Exception {
        // Initialize the database
        insertedLocalDeNascimento = localDeNascimentoRepository.saveAndFlush(localDeNascimento);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the localDeNascimento using partial update
        LocalDeNascimento partialUpdatedLocalDeNascimento = new LocalDeNascimento();
        partialUpdatedLocalDeNascimento.setId(localDeNascimento.getId());

        restLocalDeNascimentoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedLocalDeNascimento.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedLocalDeNascimento))
            )
            .andExpect(status().isOk());

        // Validate the LocalDeNascimento in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertLocalDeNascimentoUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedLocalDeNascimento, localDeNascimento),
            getPersistedLocalDeNascimento(localDeNascimento)
        );
    }

    @Test
    @Transactional
    void fullUpdateLocalDeNascimentoWithPatch() throws Exception {
        // Initialize the database
        insertedLocalDeNascimento = localDeNascimentoRepository.saveAndFlush(localDeNascimento);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the localDeNascimento using partial update
        LocalDeNascimento partialUpdatedLocalDeNascimento = new LocalDeNascimento();
        partialUpdatedLocalDeNascimento.setId(localDeNascimento.getId());

        partialUpdatedLocalDeNascimento.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restLocalDeNascimentoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedLocalDeNascimento.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedLocalDeNascimento))
            )
            .andExpect(status().isOk());

        // Validate the LocalDeNascimento in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertLocalDeNascimentoUpdatableFieldsEquals(
            partialUpdatedLocalDeNascimento,
            getPersistedLocalDeNascimento(partialUpdatedLocalDeNascimento)
        );
    }

    @Test
    @Transactional
    void patchNonExistingLocalDeNascimento() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        localDeNascimento.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restLocalDeNascimentoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, localDeNascimento.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(localDeNascimento))
            )
            .andExpect(status().isBadRequest());

        // Validate the LocalDeNascimento in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchLocalDeNascimento() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        localDeNascimento.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restLocalDeNascimentoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(localDeNascimento))
            )
            .andExpect(status().isBadRequest());

        // Validate the LocalDeNascimento in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamLocalDeNascimento() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        localDeNascimento.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restLocalDeNascimentoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(localDeNascimento)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the LocalDeNascimento in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteLocalDeNascimento() throws Exception {
        // Initialize the database
        insertedLocalDeNascimento = localDeNascimentoRepository.saveAndFlush(localDeNascimento);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the localDeNascimento
        restLocalDeNascimentoMockMvc
            .perform(delete(ENTITY_API_URL_ID, localDeNascimento.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return localDeNascimentoRepository.count();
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

    protected LocalDeNascimento getPersistedLocalDeNascimento(LocalDeNascimento localDeNascimento) {
        return localDeNascimentoRepository.findById(localDeNascimento.getId()).orElseThrow();
    }

    protected void assertPersistedLocalDeNascimentoToMatchAllProperties(LocalDeNascimento expectedLocalDeNascimento) {
        assertLocalDeNascimentoAllPropertiesEquals(expectedLocalDeNascimento, getPersistedLocalDeNascimento(expectedLocalDeNascimento));
    }

    protected void assertPersistedLocalDeNascimentoToMatchUpdatableProperties(LocalDeNascimento expectedLocalDeNascimento) {
        assertLocalDeNascimentoAllUpdatablePropertiesEquals(
            expectedLocalDeNascimento,
            getPersistedLocalDeNascimento(expectedLocalDeNascimento)
        );
    }
}
