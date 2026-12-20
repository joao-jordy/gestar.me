package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.PosicaoDePartoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.PosicaoDeParto;
import io.entrerios.gestarme.repository.PosicaoDePartoRepository;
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
 * Integration tests for the {@link PosicaoDePartoResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class PosicaoDePartoResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/posicao-de-partos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private PosicaoDePartoRepository posicaoDePartoRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restPosicaoDePartoMockMvc;

    private PosicaoDeParto posicaoDeParto;

    private PosicaoDeParto insertedPosicaoDeParto;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static PosicaoDeParto createEntity() {
        return new PosicaoDeParto().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static PosicaoDeParto createUpdatedEntity() {
        return new PosicaoDeParto().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        posicaoDeParto = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedPosicaoDeParto != null) {
            posicaoDePartoRepository.delete(insertedPosicaoDeParto);
            insertedPosicaoDeParto = null;
        }
    }

    @Test
    @Transactional
    void createPosicaoDeParto() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the PosicaoDeParto
        var returnedPosicaoDeParto = om.readValue(
            restPosicaoDePartoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(posicaoDeParto)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            PosicaoDeParto.class
        );

        // Validate the PosicaoDeParto in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertPosicaoDePartoUpdatableFieldsEquals(returnedPosicaoDeParto, getPersistedPosicaoDeParto(returnedPosicaoDeParto));

        insertedPosicaoDeParto = returnedPosicaoDeParto;
    }

    @Test
    @Transactional
    void createPosicaoDePartoWithExistingId() throws Exception {
        // Create the PosicaoDeParto with an existing ID
        posicaoDeParto.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restPosicaoDePartoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(posicaoDeParto)))
            .andExpect(status().isBadRequest());

        // Validate the PosicaoDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllPosicaoDePartos() throws Exception {
        // Initialize the database
        insertedPosicaoDeParto = posicaoDePartoRepository.saveAndFlush(posicaoDeParto);

        // Get all the posicaoDePartoList
        restPosicaoDePartoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(posicaoDeParto.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getPosicaoDeParto() throws Exception {
        // Initialize the database
        insertedPosicaoDeParto = posicaoDePartoRepository.saveAndFlush(posicaoDeParto);

        // Get the posicaoDeParto
        restPosicaoDePartoMockMvc
            .perform(get(ENTITY_API_URL_ID, posicaoDeParto.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(posicaoDeParto.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingPosicaoDeParto() throws Exception {
        // Get the posicaoDeParto
        restPosicaoDePartoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingPosicaoDeParto() throws Exception {
        // Initialize the database
        insertedPosicaoDeParto = posicaoDePartoRepository.saveAndFlush(posicaoDeParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the posicaoDeParto
        PosicaoDeParto updatedPosicaoDeParto = posicaoDePartoRepository.findById(posicaoDeParto.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedPosicaoDeParto are not directly saved in db
        em.detach(updatedPosicaoDeParto);
        updatedPosicaoDeParto.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restPosicaoDePartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedPosicaoDeParto.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedPosicaoDeParto))
            )
            .andExpect(status().isOk());

        // Validate the PosicaoDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedPosicaoDePartoToMatchAllProperties(updatedPosicaoDeParto);
    }

    @Test
    @Transactional
    void putNonExistingPosicaoDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        posicaoDeParto.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restPosicaoDePartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, posicaoDeParto.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(posicaoDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the PosicaoDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchPosicaoDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        posicaoDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restPosicaoDePartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(posicaoDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the PosicaoDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamPosicaoDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        posicaoDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restPosicaoDePartoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(posicaoDeParto)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the PosicaoDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdatePosicaoDePartoWithPatch() throws Exception {
        // Initialize the database
        insertedPosicaoDeParto = posicaoDePartoRepository.saveAndFlush(posicaoDeParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the posicaoDeParto using partial update
        PosicaoDeParto partialUpdatedPosicaoDeParto = new PosicaoDeParto();
        partialUpdatedPosicaoDeParto.setId(posicaoDeParto.getId());

        partialUpdatedPosicaoDeParto.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restPosicaoDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedPosicaoDeParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedPosicaoDeParto))
            )
            .andExpect(status().isOk());

        // Validate the PosicaoDeParto in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPosicaoDePartoUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedPosicaoDeParto, posicaoDeParto),
            getPersistedPosicaoDeParto(posicaoDeParto)
        );
    }

    @Test
    @Transactional
    void fullUpdatePosicaoDePartoWithPatch() throws Exception {
        // Initialize the database
        insertedPosicaoDeParto = posicaoDePartoRepository.saveAndFlush(posicaoDeParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the posicaoDeParto using partial update
        PosicaoDeParto partialUpdatedPosicaoDeParto = new PosicaoDeParto();
        partialUpdatedPosicaoDeParto.setId(posicaoDeParto.getId());

        partialUpdatedPosicaoDeParto.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restPosicaoDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedPosicaoDeParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedPosicaoDeParto))
            )
            .andExpect(status().isOk());

        // Validate the PosicaoDeParto in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPosicaoDePartoUpdatableFieldsEquals(partialUpdatedPosicaoDeParto, getPersistedPosicaoDeParto(partialUpdatedPosicaoDeParto));
    }

    @Test
    @Transactional
    void patchNonExistingPosicaoDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        posicaoDeParto.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restPosicaoDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, posicaoDeParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(posicaoDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the PosicaoDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchPosicaoDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        posicaoDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restPosicaoDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(posicaoDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the PosicaoDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamPosicaoDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        posicaoDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restPosicaoDePartoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(posicaoDeParto)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the PosicaoDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deletePosicaoDeParto() throws Exception {
        // Initialize the database
        insertedPosicaoDeParto = posicaoDePartoRepository.saveAndFlush(posicaoDeParto);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the posicaoDeParto
        restPosicaoDePartoMockMvc
            .perform(delete(ENTITY_API_URL_ID, posicaoDeParto.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return posicaoDePartoRepository.count();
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

    protected PosicaoDeParto getPersistedPosicaoDeParto(PosicaoDeParto posicaoDeParto) {
        return posicaoDePartoRepository.findById(posicaoDeParto.getId()).orElseThrow();
    }

    protected void assertPersistedPosicaoDePartoToMatchAllProperties(PosicaoDeParto expectedPosicaoDeParto) {
        assertPosicaoDePartoAllPropertiesEquals(expectedPosicaoDeParto, getPersistedPosicaoDeParto(expectedPosicaoDeParto));
    }

    protected void assertPersistedPosicaoDePartoToMatchUpdatableProperties(PosicaoDeParto expectedPosicaoDeParto) {
        assertPosicaoDePartoAllUpdatablePropertiesEquals(expectedPosicaoDeParto, getPersistedPosicaoDeParto(expectedPosicaoDeParto));
    }
}
