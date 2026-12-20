package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.GestacaoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static io.entrerios.gestarme.web.rest.TestUtil.sameInstant;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.Gestacao;
import io.entrerios.gestarme.domain.Gestante;
import io.entrerios.gestarme.repository.GestacaoRepository;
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
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.ObjectMapper;

/**
 * Integration tests for the {@link GestacaoResource} REST controller.
 */
@IntegrationTest
@ExtendWith(MockitoExtension.class)
@AutoConfigureMockMvc
@WithMockUser
class GestacaoResourceIT {

    private static final ZonedDateTime DEFAULT_DATA_ULTIMA_MENSTRUACAO = ZonedDateTime.ofInstant(Instant.ofEpochMilli(0L), ZoneOffset.UTC);
    private static final ZonedDateTime UPDATED_DATA_ULTIMA_MENSTRUACAO = ZonedDateTime.ofInstant(
        Instant.ofEpochMilli(1703508379146L),
        ZoneOffset.UTC
    );

    private static final ZonedDateTime DEFAULT_DATA_DE_PARTO_PROVAVEL = ZonedDateTime.ofInstant(Instant.ofEpochMilli(0L), ZoneOffset.UTC);
    private static final ZonedDateTime UPDATED_DATA_DE_PARTO_PROVAVEL = ZonedDateTime.ofInstant(
        Instant.ofEpochMilli(1703508379146L),
        ZoneOffset.UTC
    );

    private static final ZonedDateTime DEFAULT_DATA_DE_PARTO_ULTRASSOM = ZonedDateTime.ofInstant(Instant.ofEpochMilli(0L), ZoneOffset.UTC);
    private static final ZonedDateTime UPDATED_DATA_DE_PARTO_ULTRASSOM = ZonedDateTime.ofInstant(
        Instant.ofEpochMilli(1703508379146L),
        ZoneOffset.UTC
    );

    private static final String DEFAULT_OBSERVACAO = "AAAAAAAAAA";
    private static final String UPDATED_OBSERVACAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/gestacaos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private GestacaoRepository gestacaoRepository;

    @Mock
    private GestacaoRepository gestacaoRepositoryMock;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restGestacaoMockMvc;

    private Gestacao gestacao;

    private Gestacao insertedGestacao;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Gestacao createEntity(EntityManager em) {
        Gestacao gestacao = new Gestacao()
            .dataUltimaMenstruacao(DEFAULT_DATA_ULTIMA_MENSTRUACAO)
            .dataDePartoProvavel(DEFAULT_DATA_DE_PARTO_PROVAVEL)
            .dataDePartoUltrassom(DEFAULT_DATA_DE_PARTO_ULTRASSOM)
            .observacao(DEFAULT_OBSERVACAO);
        // Add required entity
        Gestante gestante;
        if (TestUtil.findAll(em, Gestante.class).isEmpty()) {
            gestante = GestanteResourceIT.createEntity(em);
            em.persist(gestante);
            em.flush();
        } else {
            gestante = TestUtil.findAll(em, Gestante.class).getFirst();
        }
        gestacao.setGestante(gestante);
        return gestacao;
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Gestacao createUpdatedEntity(EntityManager em) {
        Gestacao updatedGestacao = new Gestacao()
            .dataUltimaMenstruacao(UPDATED_DATA_ULTIMA_MENSTRUACAO)
            .dataDePartoProvavel(UPDATED_DATA_DE_PARTO_PROVAVEL)
            .dataDePartoUltrassom(UPDATED_DATA_DE_PARTO_ULTRASSOM)
            .observacao(UPDATED_OBSERVACAO);
        // Add required entity
        Gestante gestante;
        if (TestUtil.findAll(em, Gestante.class).isEmpty()) {
            gestante = GestanteResourceIT.createUpdatedEntity(em);
            em.persist(gestante);
            em.flush();
        } else {
            gestante = TestUtil.findAll(em, Gestante.class).getFirst();
        }
        updatedGestacao.setGestante(gestante);
        return updatedGestacao;
    }

    @BeforeEach
    void initTest() {
        gestacao = createEntity(em);
    }

    @AfterEach
    void cleanup() {
        if (insertedGestacao != null) {
            gestacaoRepository.delete(insertedGestacao);
            insertedGestacao = null;
        }
    }

    @Test
    @Transactional
    void createGestacao() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the Gestacao
        var returnedGestacao = om.readValue(
            restGestacaoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestacao)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            Gestacao.class
        );

        // Validate the Gestacao in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertGestacaoUpdatableFieldsEquals(returnedGestacao, getPersistedGestacao(returnedGestacao));

        insertedGestacao = returnedGestacao;
    }

    @Test
    @Transactional
    void createGestacaoWithExistingId() throws Exception {
        // Create the Gestacao with an existing ID
        gestacao.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restGestacaoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestacao)))
            .andExpect(status().isBadRequest());

        // Validate the Gestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllGestacaos() throws Exception {
        // Initialize the database
        insertedGestacao = gestacaoRepository.saveAndFlush(gestacao);

        // Get all the gestacaoList
        restGestacaoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(gestacao.getId().intValue())))
            .andExpect(jsonPath("$.[*].dataUltimaMenstruacao").value(hasItem(sameInstant(DEFAULT_DATA_ULTIMA_MENSTRUACAO))))
            .andExpect(jsonPath("$.[*].dataDePartoProvavel").value(hasItem(sameInstant(DEFAULT_DATA_DE_PARTO_PROVAVEL))))
            .andExpect(jsonPath("$.[*].dataDePartoUltrassom").value(hasItem(sameInstant(DEFAULT_DATA_DE_PARTO_ULTRASSOM))))
            .andExpect(jsonPath("$.[*].observacao").value(hasItem(DEFAULT_OBSERVACAO)));
    }

    @SuppressWarnings({ "unchecked" })
    void getAllGestacaosWithEagerRelationshipsIsEnabled() throws Exception {
        when(gestacaoRepositoryMock.findAllWithEagerRelationships()).thenReturn(new ArrayList<>());

        restGestacaoMockMvc.perform(get(ENTITY_API_URL + "?eagerload=true")).andExpect(status().isOk());

        verify(gestacaoRepositoryMock, times(1)).findAllWithEagerRelationships();
    }

    @SuppressWarnings({ "unchecked" })
    void getAllGestacaosWithEagerRelationshipsIsNotEnabled() throws Exception {
        when(gestacaoRepositoryMock.findAllWithEagerRelationships()).thenReturn(new ArrayList<>());

        restGestacaoMockMvc.perform(get(ENTITY_API_URL + "?eagerload=false")).andExpect(status().isOk());
        verify(gestacaoRepositoryMock, times(1)).findAll(any(Pageable.class));
    }

    @Test
    @Transactional
    void getGestacao() throws Exception {
        // Initialize the database
        insertedGestacao = gestacaoRepository.saveAndFlush(gestacao);

        // Get the gestacao
        restGestacaoMockMvc
            .perform(get(ENTITY_API_URL_ID, gestacao.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(gestacao.getId().intValue()))
            .andExpect(jsonPath("$.dataUltimaMenstruacao").value(sameInstant(DEFAULT_DATA_ULTIMA_MENSTRUACAO)))
            .andExpect(jsonPath("$.dataDePartoProvavel").value(sameInstant(DEFAULT_DATA_DE_PARTO_PROVAVEL)))
            .andExpect(jsonPath("$.dataDePartoUltrassom").value(sameInstant(DEFAULT_DATA_DE_PARTO_ULTRASSOM)))
            .andExpect(jsonPath("$.observacao").value(DEFAULT_OBSERVACAO));
    }

    @Test
    @Transactional
    void getNonExistingGestacao() throws Exception {
        // Get the gestacao
        restGestacaoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingGestacao() throws Exception {
        // Initialize the database
        insertedGestacao = gestacaoRepository.saveAndFlush(gestacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the gestacao
        Gestacao updatedGestacao = gestacaoRepository.findById(gestacao.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedGestacao are not directly saved in db
        em.detach(updatedGestacao);
        updatedGestacao
            .dataUltimaMenstruacao(UPDATED_DATA_ULTIMA_MENSTRUACAO)
            .dataDePartoProvavel(UPDATED_DATA_DE_PARTO_PROVAVEL)
            .dataDePartoUltrassom(UPDATED_DATA_DE_PARTO_ULTRASSOM)
            .observacao(UPDATED_OBSERVACAO);

        restGestacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedGestacao.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedGestacao))
            )
            .andExpect(status().isOk());

        // Validate the Gestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedGestacaoToMatchAllProperties(updatedGestacao);
    }

    @Test
    @Transactional
    void putNonExistingGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestacao.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restGestacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, gestacao.getId()).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the Gestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGestacaoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(gestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the Gestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGestacaoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestacao)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Gestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateGestacaoWithPatch() throws Exception {
        // Initialize the database
        insertedGestacao = gestacaoRepository.saveAndFlush(gestacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the gestacao using partial update
        Gestacao partialUpdatedGestacao = new Gestacao();
        partialUpdatedGestacao.setId(gestacao.getId());

        restGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedGestacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedGestacao))
            )
            .andExpect(status().isOk());

        // Validate the Gestacao in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertGestacaoUpdatableFieldsEquals(createUpdateProxyForBean(partialUpdatedGestacao, gestacao), getPersistedGestacao(gestacao));
    }

    @Test
    @Transactional
    void fullUpdateGestacaoWithPatch() throws Exception {
        // Initialize the database
        insertedGestacao = gestacaoRepository.saveAndFlush(gestacao);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the gestacao using partial update
        Gestacao partialUpdatedGestacao = new Gestacao();
        partialUpdatedGestacao.setId(gestacao.getId());

        partialUpdatedGestacao
            .dataUltimaMenstruacao(UPDATED_DATA_ULTIMA_MENSTRUACAO)
            .dataDePartoProvavel(UPDATED_DATA_DE_PARTO_PROVAVEL)
            .dataDePartoUltrassom(UPDATED_DATA_DE_PARTO_ULTRASSOM)
            .observacao(UPDATED_OBSERVACAO);

        restGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedGestacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedGestacao))
            )
            .andExpect(status().isOk());

        // Validate the Gestacao in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertGestacaoUpdatableFieldsEquals(partialUpdatedGestacao, getPersistedGestacao(partialUpdatedGestacao));
    }

    @Test
    @Transactional
    void patchNonExistingGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestacao.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, gestacao.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(gestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the Gestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGestacaoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(gestacao))
            )
            .andExpect(status().isBadRequest());

        // Validate the Gestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamGestacao() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestacao.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGestacaoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(gestacao)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Gestacao in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteGestacao() throws Exception {
        // Initialize the database
        insertedGestacao = gestacaoRepository.saveAndFlush(gestacao);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the gestacao
        restGestacaoMockMvc
            .perform(delete(ENTITY_API_URL_ID, gestacao.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return gestacaoRepository.count();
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

    protected Gestacao getPersistedGestacao(Gestacao gestacao) {
        return gestacaoRepository.findById(gestacao.getId()).orElseThrow();
    }

    protected void assertPersistedGestacaoToMatchAllProperties(Gestacao expectedGestacao) {
        assertGestacaoAllPropertiesEquals(expectedGestacao, getPersistedGestacao(expectedGestacao));
    }

    protected void assertPersistedGestacaoToMatchUpdatableProperties(Gestacao expectedGestacao) {
        assertGestacaoAllUpdatablePropertiesEquals(expectedGestacao, getPersistedGestacao(expectedGestacao));
    }
}
