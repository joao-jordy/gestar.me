package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.OcupacaoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.Ocupacao;
import io.entrerios.gestarme.repository.OcupacaoRepository;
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
 * Integration tests for the {@link OcupacaoResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class OcupacaoResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/ocupacaos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private OcupacaoRepository ocupacaoRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restOcupacaoMockMvc;

    private Ocupacao ocupacao;

    private Ocupacao insertedOcupacao;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Ocupacao createEntity() {
        return new Ocupacao().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Ocupacao createUpdatedEntity() {
        return new Ocupacao().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        ocupacao = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedOcupacao != null) {
            ocupacaoRepository.delete(insertedOcupacao);
            insertedOcupacao = null;
        }
    }

    @Test
    @Transactional
    void createOcupacao() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the Ocupacao
        var returnedOcupacao = om.readValue(
            restOcupacaoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(ocupacao)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            Ocupacao.class
        );

        // Validate the Ocupacao in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertOcupacaoUpdatableFieldsEquals(returnedOcupacao, getPersistedOcupacao(returnedOcupacao));

        insertedOcupacao = returnedOcupacao;
    }

    @Test
    @Transactional
    void createOcupacaoWithExistingId() throws Exception {
        // Create the Ocupacao with an existing ID
        ocupacao.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restOcupacaoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(ocupacao)))
            .andExpect(status().isBadRequest());

        // Validate the Ocupacao in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllOcupacaos() throws Exception {
        // Initialize the database
        insertedOcupacao = ocupacaoRepository.saveAndFlush(ocupacao);

        // Get all the ocupacaoList
        restOcupacaoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(ocupacao.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getOcupacao() throws Exception {
        // Initialize the database
        insertedOcupacao = ocupacaoRepository.saveAndFlush(ocupacao);

        // Get the ocupacao
        restOcupacaoMockMvc
            .perform(get(ENTITY_API_URL_ID, ocupacao.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(ocupacao.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingOcupacao() throws Exception {
        // Get the ocupacao
        restOcupacaoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingOcupacao() throws Exception {
        // Initialize the database
        insertedOcupacao = ocupacaoRepository.saveAndFlush(ocupacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the ocupacao
        Ocupacao updatedOcupacao = ocupacaoRepository.findById(ocupacao.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedOcupacao are not directly saved in db
        em.detach(updatedOcupacao);
        updatedOcupacao.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restOcupacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedOcupacao.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedOcupacao))
            )
            .andExpect(status().isOk());

        // Validate the Ocupacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedOcupacaoToMatchAllProperties(updatedOcupacao);
    }

    @Test
    @Transactional
    void putNonExistingOcupacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        ocupacao.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restOcupacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, ocupacao.getId()).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(ocupacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the Ocupacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchOcupacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        ocupacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restOcupacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(ocupacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the Ocupacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamOcupacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        ocupacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restOcupacaoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(ocupacao)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Ocupacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateOcupacaoWithPatch() throws Exception {
        // Initialize the database
        insertedOcupacao = ocupacaoRepository.saveAndFlush(ocupacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the ocupacao using partial update
        Ocupacao partialUpdatedOcupacao = new Ocupacao();
        partialUpdatedOcupacao.setId(ocupacao.getId());

        restOcupacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedOcupacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedOcupacao))
            )
            .andExpect(status().isOk());

        // Validate the Ocupacao in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertOcupacaoUpdatableFieldsEquals(createUpdateProxyForBean(partialUpdatedOcupacao, ocupacao), getPersistedOcupacao(ocupacao));
    }

    @Test
    @Transactional
    void fullUpdateOcupacaoWithPatch() throws Exception {
        // Initialize the database
        insertedOcupacao = ocupacaoRepository.saveAndFlush(ocupacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the ocupacao using partial update
        Ocupacao partialUpdatedOcupacao = new Ocupacao();
        partialUpdatedOcupacao.setId(ocupacao.getId());

        partialUpdatedOcupacao.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restOcupacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedOcupacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedOcupacao))
            )
            .andExpect(status().isOk());

        // Validate the Ocupacao in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertOcupacaoUpdatableFieldsEquals(partialUpdatedOcupacao, getPersistedOcupacao(partialUpdatedOcupacao));
    }

    @Test
    @Transactional
    void patchNonExistingOcupacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        ocupacao.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restOcupacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, ocupacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(ocupacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the Ocupacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchOcupacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        ocupacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restOcupacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(ocupacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the Ocupacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamOcupacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        ocupacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restOcupacaoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(ocupacao)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Ocupacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteOcupacao() throws Exception {
        // Initialize the database
        insertedOcupacao = ocupacaoRepository.saveAndFlush(ocupacao);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the ocupacao
        restOcupacaoMockMvc
            .perform(delete(ENTITY_API_URL_ID, ocupacao.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return ocupacaoRepository.count();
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

    protected Ocupacao getPersistedOcupacao(Ocupacao ocupacao) {
        return ocupacaoRepository.findById(ocupacao.getId()).orElseThrow();
    }

    protected void assertPersistedOcupacaoToMatchAllProperties(Ocupacao expectedOcupacao) {
        assertOcupacaoAllPropertiesEquals(expectedOcupacao, getPersistedOcupacao(expectedOcupacao));
    }

    protected void assertPersistedOcupacaoToMatchUpdatableProperties(Ocupacao expectedOcupacao) {
        assertOcupacaoAllUpdatablePropertiesEquals(expectedOcupacao, getPersistedOcupacao(expectedOcupacao));
    }
}
