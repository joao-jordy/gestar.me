package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.IntercorrenciaDaGestacaoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.IntercorrenciaDaGestacao;
import io.entrerios.gestarme.repository.IntercorrenciaDaGestacaoRepository;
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
 * Integration tests for the {@link IntercorrenciaDaGestacaoResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class IntercorrenciaDaGestacaoResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/intercorrencia-da-gestacaos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private IntercorrenciaDaGestacaoRepository intercorrenciaDaGestacaoRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restIntercorrenciaDaGestacaoMockMvc;

    private IntercorrenciaDaGestacao intercorrenciaDaGestacao;

    private IntercorrenciaDaGestacao insertedIntercorrenciaDaGestacao;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static IntercorrenciaDaGestacao createEntity() {
        return new IntercorrenciaDaGestacao().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static IntercorrenciaDaGestacao createUpdatedEntity() {
        return new IntercorrenciaDaGestacao().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        intercorrenciaDaGestacao = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedIntercorrenciaDaGestacao != null) {
            intercorrenciaDaGestacaoRepository.delete(insertedIntercorrenciaDaGestacao);
            insertedIntercorrenciaDaGestacao = null;
        }
    }

    @Test
    @Transactional
    void createIntercorrenciaDaGestacao() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the IntercorrenciaDaGestacao
        var returnedIntercorrenciaDaGestacao = om.readValue(
            restIntercorrenciaDaGestacaoMockMvc
                .perform(
                    post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(intercorrenciaDaGestacao))
                )
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            IntercorrenciaDaGestacao.class
        );

        // Validate the IntercorrenciaDaGestacao in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertIntercorrenciaDaGestacaoUpdatableFieldsEquals(
            returnedIntercorrenciaDaGestacao,
            getPersistedIntercorrenciaDaGestacao(returnedIntercorrenciaDaGestacao)
        );

        insertedIntercorrenciaDaGestacao = returnedIntercorrenciaDaGestacao;
    }

    @Test
    @Transactional
    void createIntercorrenciaDaGestacaoWithExistingId() throws Exception {
        // Create the IntercorrenciaDaGestacao with an existing ID
        intercorrenciaDaGestacao.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restIntercorrenciaDaGestacaoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(intercorrenciaDaGestacao)))
            .andExpect(status().isBadRequest());

        // Validate the IntercorrenciaDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllIntercorrenciaDaGestacaos() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDaGestacao = intercorrenciaDaGestacaoRepository.saveAndFlush(intercorrenciaDaGestacao);

        // Get all the intercorrenciaDaGestacaoList
        restIntercorrenciaDaGestacaoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(intercorrenciaDaGestacao.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getIntercorrenciaDaGestacao() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDaGestacao = intercorrenciaDaGestacaoRepository.saveAndFlush(intercorrenciaDaGestacao);

        // Get the intercorrenciaDaGestacao
        restIntercorrenciaDaGestacaoMockMvc
            .perform(get(ENTITY_API_URL_ID, intercorrenciaDaGestacao.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(intercorrenciaDaGestacao.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingIntercorrenciaDaGestacao() throws Exception {
        // Get the intercorrenciaDaGestacao
        restIntercorrenciaDaGestacaoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingIntercorrenciaDaGestacao() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDaGestacao = intercorrenciaDaGestacaoRepository.saveAndFlush(intercorrenciaDaGestacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the intercorrenciaDaGestacao
        IntercorrenciaDaGestacao updatedIntercorrenciaDaGestacao = intercorrenciaDaGestacaoRepository
            .findById(intercorrenciaDaGestacao.getId())
            .orElseThrow();
        // Disconnect from session so that the updates on updatedIntercorrenciaDaGestacao are not directly saved in db
        em.detach(updatedIntercorrenciaDaGestacao);
        updatedIntercorrenciaDaGestacao.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restIntercorrenciaDaGestacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedIntercorrenciaDaGestacao.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedIntercorrenciaDaGestacao))
            )
            .andExpect(status().isOk());

        // Validate the IntercorrenciaDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedIntercorrenciaDaGestacaoToMatchAllProperties(updatedIntercorrenciaDaGestacao);
    }

    @Test
    @Transactional
    void putNonExistingIntercorrenciaDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDaGestacao.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restIntercorrenciaDaGestacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, intercorrenciaDaGestacao.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(intercorrenciaDaGestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the IntercorrenciaDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchIntercorrenciaDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDaGestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIntercorrenciaDaGestacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(intercorrenciaDaGestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the IntercorrenciaDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamIntercorrenciaDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDaGestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIntercorrenciaDaGestacaoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(intercorrenciaDaGestacao)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the IntercorrenciaDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateIntercorrenciaDaGestacaoWithPatch() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDaGestacao = intercorrenciaDaGestacaoRepository.saveAndFlush(intercorrenciaDaGestacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the intercorrenciaDaGestacao using partial update
        IntercorrenciaDaGestacao partialUpdatedIntercorrenciaDaGestacao = new IntercorrenciaDaGestacao();
        partialUpdatedIntercorrenciaDaGestacao.setId(intercorrenciaDaGestacao.getId());

        partialUpdatedIntercorrenciaDaGestacao.nome(UPDATED_NOME);

        restIntercorrenciaDaGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedIntercorrenciaDaGestacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedIntercorrenciaDaGestacao))
            )
            .andExpect(status().isOk());

        // Validate the IntercorrenciaDaGestacao in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertIntercorrenciaDaGestacaoUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedIntercorrenciaDaGestacao, intercorrenciaDaGestacao),
            getPersistedIntercorrenciaDaGestacao(intercorrenciaDaGestacao)
        );
    }

    @Test
    @Transactional
    void fullUpdateIntercorrenciaDaGestacaoWithPatch() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDaGestacao = intercorrenciaDaGestacaoRepository.saveAndFlush(intercorrenciaDaGestacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the intercorrenciaDaGestacao using partial update
        IntercorrenciaDaGestacao partialUpdatedIntercorrenciaDaGestacao = new IntercorrenciaDaGestacao();
        partialUpdatedIntercorrenciaDaGestacao.setId(intercorrenciaDaGestacao.getId());

        partialUpdatedIntercorrenciaDaGestacao.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restIntercorrenciaDaGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedIntercorrenciaDaGestacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedIntercorrenciaDaGestacao))
            )
            .andExpect(status().isOk());

        // Validate the IntercorrenciaDaGestacao in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertIntercorrenciaDaGestacaoUpdatableFieldsEquals(
            partialUpdatedIntercorrenciaDaGestacao,
            getPersistedIntercorrenciaDaGestacao(partialUpdatedIntercorrenciaDaGestacao)
        );
    }

    @Test
    @Transactional
    void patchNonExistingIntercorrenciaDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDaGestacao.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restIntercorrenciaDaGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, intercorrenciaDaGestacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(intercorrenciaDaGestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the IntercorrenciaDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchIntercorrenciaDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDaGestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIntercorrenciaDaGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(intercorrenciaDaGestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the IntercorrenciaDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamIntercorrenciaDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDaGestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIntercorrenciaDaGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(intercorrenciaDaGestacao))
            )
            .andExpect(status().isMethodNotAllowed());

        // Validate the IntercorrenciaDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteIntercorrenciaDaGestacao() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDaGestacao = intercorrenciaDaGestacaoRepository.saveAndFlush(intercorrenciaDaGestacao);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the intercorrenciaDaGestacao
        restIntercorrenciaDaGestacaoMockMvc
            .perform(delete(ENTITY_API_URL_ID, intercorrenciaDaGestacao.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return intercorrenciaDaGestacaoRepository.count();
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

    protected IntercorrenciaDaGestacao getPersistedIntercorrenciaDaGestacao(IntercorrenciaDaGestacao intercorrenciaDaGestacao) {
        return intercorrenciaDaGestacaoRepository.findById(intercorrenciaDaGestacao.getId()).orElseThrow();
    }

    protected void assertPersistedIntercorrenciaDaGestacaoToMatchAllProperties(IntercorrenciaDaGestacao expectedIntercorrenciaDaGestacao) {
        assertIntercorrenciaDaGestacaoAllPropertiesEquals(
            expectedIntercorrenciaDaGestacao,
            getPersistedIntercorrenciaDaGestacao(expectedIntercorrenciaDaGestacao)
        );
    }

    protected void assertPersistedIntercorrenciaDaGestacaoToMatchUpdatableProperties(
        IntercorrenciaDaGestacao expectedIntercorrenciaDaGestacao
    ) {
        assertIntercorrenciaDaGestacaoAllUpdatablePropertiesEquals(
            expectedIntercorrenciaDaGestacao,
            getPersistedIntercorrenciaDaGestacao(expectedIntercorrenciaDaGestacao)
        );
    }
}
