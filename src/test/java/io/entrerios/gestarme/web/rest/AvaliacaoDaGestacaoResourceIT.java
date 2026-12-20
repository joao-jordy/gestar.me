package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.AvaliacaoDaGestacaoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static io.entrerios.gestarme.web.rest.TestUtil.sameInstant;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.AvaliacaoDaGestacao;
import io.entrerios.gestarme.repository.AvaliacaoDaGestacaoRepository;
import jakarta.persistence.EntityManager;
import java.time.Instant;
import java.time.ZoneOffset;
import java.time.ZonedDateTime;
import java.util.ArrayList;
import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.ObjectMapper;

/**
 * Integration tests for the {@link AvaliacaoDaGestacaoResource} REST controller.
 */
@IntegrationTest
@ExtendWith(MockitoExtension.class)
@AutoConfigureMockMvc
@WithMockUser
class AvaliacaoDaGestacaoResourceIT {

    private static final ZonedDateTime DEFAULT_DATA_DA_AVALIACAO = ZonedDateTime.ofInstant(Instant.ofEpochMilli(0L), ZoneOffset.UTC);
    private static final ZonedDateTime UPDATED_DATA_DA_AVALIACAO = ZonedDateTime.ofInstant(
        Instant.ofEpochMilli(1703508379146L),
        ZoneOffset.UTC
    );

    private static final String ENTITY_API_URL = "/api/avaliacao-da-gestacaos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private AvaliacaoDaGestacaoRepository avaliacaoDaGestacaoRepository;

    @Mock
    private AvaliacaoDaGestacaoRepository avaliacaoDaGestacaoRepositoryMock;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restAvaliacaoDaGestacaoMockMvc;

    private AvaliacaoDaGestacao avaliacaoDaGestacao;

    private AvaliacaoDaGestacao insertedAvaliacaoDaGestacao;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static AvaliacaoDaGestacao createEntity() {
        return new AvaliacaoDaGestacao().dataDaAvaliacao(DEFAULT_DATA_DA_AVALIACAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static AvaliacaoDaGestacao createUpdatedEntity() {
        return new AvaliacaoDaGestacao().dataDaAvaliacao(UPDATED_DATA_DA_AVALIACAO);
    }

    @BeforeEach
    void initTest() {
        avaliacaoDaGestacao = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedAvaliacaoDaGestacao != null) {
            avaliacaoDaGestacaoRepository.delete(insertedAvaliacaoDaGestacao);
            insertedAvaliacaoDaGestacao = null;
        }
    }

    @Test
    @Transactional
    void createAvaliacaoDaGestacao() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the AvaliacaoDaGestacao
        var returnedAvaliacaoDaGestacao = om.readValue(
            restAvaliacaoDaGestacaoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(avaliacaoDaGestacao)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            AvaliacaoDaGestacao.class
        );

        // Validate the AvaliacaoDaGestacao in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertAvaliacaoDaGestacaoUpdatableFieldsEquals(
            returnedAvaliacaoDaGestacao,
            getPersistedAvaliacaoDaGestacao(returnedAvaliacaoDaGestacao)
        );

        insertedAvaliacaoDaGestacao = returnedAvaliacaoDaGestacao;
    }

    @Test
    @Transactional
    void createAvaliacaoDaGestacaoWithExistingId() throws Exception {
        // Create the AvaliacaoDaGestacao with an existing ID
        avaliacaoDaGestacao.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restAvaliacaoDaGestacaoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(avaliacaoDaGestacao)))
            .andExpect(status().isBadRequest());

        // Validate the AvaliacaoDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllAvaliacaoDaGestacaos() throws Exception {
        // Initialize the database
        insertedAvaliacaoDaGestacao = avaliacaoDaGestacaoRepository.saveAndFlush(avaliacaoDaGestacao);

        // Get all the avaliacaoDaGestacaoList
        restAvaliacaoDaGestacaoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(avaliacaoDaGestacao.getId().intValue())))
            .andExpect(jsonPath("$.[*].dataDaAvaliacao").value(hasItem(sameInstant(DEFAULT_DATA_DA_AVALIACAO))));
    }

    @SuppressWarnings({ "unchecked" })
    void getAllAvaliacaoDaGestacaosWithEagerRelationshipsIsEnabled() throws Exception {
        when(avaliacaoDaGestacaoRepositoryMock.findAllWithEagerRelationships(any())).thenReturn(new PageImpl(new ArrayList<>()));

        restAvaliacaoDaGestacaoMockMvc.perform(get(ENTITY_API_URL + "?eagerload=true")).andExpect(status().isOk());

        verify(avaliacaoDaGestacaoRepositoryMock, times(1)).findAllWithEagerRelationships(any());
    }

    @SuppressWarnings({ "unchecked" })
    void getAllAvaliacaoDaGestacaosWithEagerRelationshipsIsNotEnabled() throws Exception {
        when(avaliacaoDaGestacaoRepositoryMock.findAllWithEagerRelationships(any())).thenReturn(new PageImpl(new ArrayList<>()));

        restAvaliacaoDaGestacaoMockMvc.perform(get(ENTITY_API_URL + "?eagerload=false")).andExpect(status().isOk());
        verify(avaliacaoDaGestacaoRepositoryMock, times(1)).findAll(any(Pageable.class));
    }

    @Test
    @Transactional
    void getAvaliacaoDaGestacao() throws Exception {
        // Initialize the database
        insertedAvaliacaoDaGestacao = avaliacaoDaGestacaoRepository.saveAndFlush(avaliacaoDaGestacao);

        // Get the avaliacaoDaGestacao
        restAvaliacaoDaGestacaoMockMvc
            .perform(get(ENTITY_API_URL_ID, avaliacaoDaGestacao.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(avaliacaoDaGestacao.getId().intValue()))
            .andExpect(jsonPath("$.dataDaAvaliacao").value(sameInstant(DEFAULT_DATA_DA_AVALIACAO)));
    }

    @Test
    @Transactional
    void getNonExistingAvaliacaoDaGestacao() throws Exception {
        // Get the avaliacaoDaGestacao
        restAvaliacaoDaGestacaoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingAvaliacaoDaGestacao() throws Exception {
        // Initialize the database
        insertedAvaliacaoDaGestacao = avaliacaoDaGestacaoRepository.saveAndFlush(avaliacaoDaGestacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the avaliacaoDaGestacao
        AvaliacaoDaGestacao updatedAvaliacaoDaGestacao = avaliacaoDaGestacaoRepository.findById(avaliacaoDaGestacao.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedAvaliacaoDaGestacao are not directly saved in db
        em.detach(updatedAvaliacaoDaGestacao);
        updatedAvaliacaoDaGestacao.dataDaAvaliacao(UPDATED_DATA_DA_AVALIACAO);

        restAvaliacaoDaGestacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedAvaliacaoDaGestacao.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedAvaliacaoDaGestacao))
            )
            .andExpect(status().isOk());

        // Validate the AvaliacaoDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedAvaliacaoDaGestacaoToMatchAllProperties(updatedAvaliacaoDaGestacao);
    }

    @Test
    @Transactional
    void putNonExistingAvaliacaoDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        avaliacaoDaGestacao.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restAvaliacaoDaGestacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, avaliacaoDaGestacao.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(avaliacaoDaGestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the AvaliacaoDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchAvaliacaoDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        avaliacaoDaGestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAvaliacaoDaGestacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(avaliacaoDaGestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the AvaliacaoDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamAvaliacaoDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        avaliacaoDaGestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAvaliacaoDaGestacaoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(avaliacaoDaGestacao)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the AvaliacaoDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateAvaliacaoDaGestacaoWithPatch() throws Exception {
        // Initialize the database
        insertedAvaliacaoDaGestacao = avaliacaoDaGestacaoRepository.saveAndFlush(avaliacaoDaGestacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the avaliacaoDaGestacao using partial update
        AvaliacaoDaGestacao partialUpdatedAvaliacaoDaGestacao = new AvaliacaoDaGestacao();
        partialUpdatedAvaliacaoDaGestacao.setId(avaliacaoDaGestacao.getId());

        partialUpdatedAvaliacaoDaGestacao.dataDaAvaliacao(UPDATED_DATA_DA_AVALIACAO);

        restAvaliacaoDaGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedAvaliacaoDaGestacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedAvaliacaoDaGestacao))
            )
            .andExpect(status().isOk());

        // Validate the AvaliacaoDaGestacao in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertAvaliacaoDaGestacaoUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedAvaliacaoDaGestacao, avaliacaoDaGestacao),
            getPersistedAvaliacaoDaGestacao(avaliacaoDaGestacao)
        );
    }

    @Test
    @Transactional
    void fullUpdateAvaliacaoDaGestacaoWithPatch() throws Exception {
        // Initialize the database
        insertedAvaliacaoDaGestacao = avaliacaoDaGestacaoRepository.saveAndFlush(avaliacaoDaGestacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the avaliacaoDaGestacao using partial update
        AvaliacaoDaGestacao partialUpdatedAvaliacaoDaGestacao = new AvaliacaoDaGestacao();
        partialUpdatedAvaliacaoDaGestacao.setId(avaliacaoDaGestacao.getId());

        partialUpdatedAvaliacaoDaGestacao.dataDaAvaliacao(UPDATED_DATA_DA_AVALIACAO);

        restAvaliacaoDaGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedAvaliacaoDaGestacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedAvaliacaoDaGestacao))
            )
            .andExpect(status().isOk());

        // Validate the AvaliacaoDaGestacao in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertAvaliacaoDaGestacaoUpdatableFieldsEquals(
            partialUpdatedAvaliacaoDaGestacao,
            getPersistedAvaliacaoDaGestacao(partialUpdatedAvaliacaoDaGestacao)
        );
    }

    @Test
    @Transactional
    void patchNonExistingAvaliacaoDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        avaliacaoDaGestacao.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restAvaliacaoDaGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, avaliacaoDaGestacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(avaliacaoDaGestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the AvaliacaoDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchAvaliacaoDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        avaliacaoDaGestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAvaliacaoDaGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(avaliacaoDaGestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the AvaliacaoDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamAvaliacaoDaGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        avaliacaoDaGestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAvaliacaoDaGestacaoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(avaliacaoDaGestacao)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the AvaliacaoDaGestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteAvaliacaoDaGestacao() throws Exception {
        // Initialize the database
        insertedAvaliacaoDaGestacao = avaliacaoDaGestacaoRepository.saveAndFlush(avaliacaoDaGestacao);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the avaliacaoDaGestacao
        restAvaliacaoDaGestacaoMockMvc
            .perform(delete(ENTITY_API_URL_ID, avaliacaoDaGestacao.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return avaliacaoDaGestacaoRepository.count();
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

    protected AvaliacaoDaGestacao getPersistedAvaliacaoDaGestacao(AvaliacaoDaGestacao avaliacaoDaGestacao) {
        return avaliacaoDaGestacaoRepository.findById(avaliacaoDaGestacao.getId()).orElseThrow();
    }

    protected void assertPersistedAvaliacaoDaGestacaoToMatchAllProperties(AvaliacaoDaGestacao expectedAvaliacaoDaGestacao) {
        assertAvaliacaoDaGestacaoAllPropertiesEquals(
            expectedAvaliacaoDaGestacao,
            getPersistedAvaliacaoDaGestacao(expectedAvaliacaoDaGestacao)
        );
    }

    protected void assertPersistedAvaliacaoDaGestacaoToMatchUpdatableProperties(AvaliacaoDaGestacao expectedAvaliacaoDaGestacao) {
        assertAvaliacaoDaGestacaoAllUpdatablePropertiesEquals(
            expectedAvaliacaoDaGestacao,
            getPersistedAvaliacaoDaGestacao(expectedAvaliacaoDaGestacao)
        );
    }
}
