package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.AspectoDoRecemNascidoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.AspectoDoRecemNascido;
import io.entrerios.gestarme.repository.AspectoDoRecemNascidoRepository;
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
 * Integration tests for the {@link AspectoDoRecemNascidoResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class AspectoDoRecemNascidoResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/aspecto-do-recem-nascidos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private AspectoDoRecemNascidoRepository aspectoDoRecemNascidoRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restAspectoDoRecemNascidoMockMvc;

    private AspectoDoRecemNascido aspectoDoRecemNascido;

    private AspectoDoRecemNascido insertedAspectoDoRecemNascido;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static AspectoDoRecemNascido createEntity() {
        return new AspectoDoRecemNascido().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static AspectoDoRecemNascido createUpdatedEntity() {
        return new AspectoDoRecemNascido().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        aspectoDoRecemNascido = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedAspectoDoRecemNascido != null) {
            aspectoDoRecemNascidoRepository.delete(insertedAspectoDoRecemNascido);
            insertedAspectoDoRecemNascido = null;
        }
    }

    @Test
    @Transactional
    void createAspectoDoRecemNascido() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the AspectoDoRecemNascido
        var returnedAspectoDoRecemNascido = om.readValue(
            restAspectoDoRecemNascidoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(aspectoDoRecemNascido)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            AspectoDoRecemNascido.class
        );

        // Validate the AspectoDoRecemNascido in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertAspectoDoRecemNascidoUpdatableFieldsEquals(
            returnedAspectoDoRecemNascido,
            getPersistedAspectoDoRecemNascido(returnedAspectoDoRecemNascido)
        );

        insertedAspectoDoRecemNascido = returnedAspectoDoRecemNascido;
    }

    @Test
    @Transactional
    void createAspectoDoRecemNascidoWithExistingId() throws Exception {
        // Create the AspectoDoRecemNascido with an existing ID
        aspectoDoRecemNascido.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restAspectoDoRecemNascidoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(aspectoDoRecemNascido)))
            .andExpect(status().isBadRequest());

        // Validate the AspectoDoRecemNascido in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllAspectoDoRecemNascidos() throws Exception {
        // Initialize the database
        insertedAspectoDoRecemNascido = aspectoDoRecemNascidoRepository.saveAndFlush(aspectoDoRecemNascido);

        // Get all the aspectoDoRecemNascidoList
        restAspectoDoRecemNascidoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(aspectoDoRecemNascido.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getAspectoDoRecemNascido() throws Exception {
        // Initialize the database
        insertedAspectoDoRecemNascido = aspectoDoRecemNascidoRepository.saveAndFlush(aspectoDoRecemNascido);

        // Get the aspectoDoRecemNascido
        restAspectoDoRecemNascidoMockMvc
            .perform(get(ENTITY_API_URL_ID, aspectoDoRecemNascido.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(aspectoDoRecemNascido.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingAspectoDoRecemNascido() throws Exception {
        // Get the aspectoDoRecemNascido
        restAspectoDoRecemNascidoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingAspectoDoRecemNascido() throws Exception {
        // Initialize the database
        insertedAspectoDoRecemNascido = aspectoDoRecemNascidoRepository.saveAndFlush(aspectoDoRecemNascido);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the aspectoDoRecemNascido
        AspectoDoRecemNascido updatedAspectoDoRecemNascido = aspectoDoRecemNascidoRepository
            .findById(aspectoDoRecemNascido.getId())
            .orElseThrow();
        // Disconnect from session so that the updates on updatedAspectoDoRecemNascido are not directly saved in db
        em.detach(updatedAspectoDoRecemNascido);
        updatedAspectoDoRecemNascido.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restAspectoDoRecemNascidoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedAspectoDoRecemNascido.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedAspectoDoRecemNascido))
            )
            .andExpect(status().isOk());

        // Validate the AspectoDoRecemNascido in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedAspectoDoRecemNascidoToMatchAllProperties(updatedAspectoDoRecemNascido);
    }

    @Test
    @Transactional
    void putNonExistingAspectoDoRecemNascido() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        aspectoDoRecemNascido.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restAspectoDoRecemNascidoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, aspectoDoRecemNascido.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(aspectoDoRecemNascido))
            )
            .andExpect(status().isBadRequest());

        // Validate the AspectoDoRecemNascido in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchAspectoDoRecemNascido() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        aspectoDoRecemNascido.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAspectoDoRecemNascidoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(aspectoDoRecemNascido))
            )
            .andExpect(status().isBadRequest());

        // Validate the AspectoDoRecemNascido in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamAspectoDoRecemNascido() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        aspectoDoRecemNascido.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAspectoDoRecemNascidoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(aspectoDoRecemNascido)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the AspectoDoRecemNascido in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateAspectoDoRecemNascidoWithPatch() throws Exception {
        // Initialize the database
        insertedAspectoDoRecemNascido = aspectoDoRecemNascidoRepository.saveAndFlush(aspectoDoRecemNascido);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the aspectoDoRecemNascido using partial update
        AspectoDoRecemNascido partialUpdatedAspectoDoRecemNascido = new AspectoDoRecemNascido();
        partialUpdatedAspectoDoRecemNascido.setId(aspectoDoRecemNascido.getId());

        restAspectoDoRecemNascidoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedAspectoDoRecemNascido.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedAspectoDoRecemNascido))
            )
            .andExpect(status().isOk());

        // Validate the AspectoDoRecemNascido in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertAspectoDoRecemNascidoUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedAspectoDoRecemNascido, aspectoDoRecemNascido),
            getPersistedAspectoDoRecemNascido(aspectoDoRecemNascido)
        );
    }

    @Test
    @Transactional
    void fullUpdateAspectoDoRecemNascidoWithPatch() throws Exception {
        // Initialize the database
        insertedAspectoDoRecemNascido = aspectoDoRecemNascidoRepository.saveAndFlush(aspectoDoRecemNascido);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the aspectoDoRecemNascido using partial update
        AspectoDoRecemNascido partialUpdatedAspectoDoRecemNascido = new AspectoDoRecemNascido();
        partialUpdatedAspectoDoRecemNascido.setId(aspectoDoRecemNascido.getId());

        partialUpdatedAspectoDoRecemNascido.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restAspectoDoRecemNascidoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedAspectoDoRecemNascido.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedAspectoDoRecemNascido))
            )
            .andExpect(status().isOk());

        // Validate the AspectoDoRecemNascido in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertAspectoDoRecemNascidoUpdatableFieldsEquals(
            partialUpdatedAspectoDoRecemNascido,
            getPersistedAspectoDoRecemNascido(partialUpdatedAspectoDoRecemNascido)
        );
    }

    @Test
    @Transactional
    void patchNonExistingAspectoDoRecemNascido() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        aspectoDoRecemNascido.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restAspectoDoRecemNascidoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, aspectoDoRecemNascido.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(aspectoDoRecemNascido))
            )
            .andExpect(status().isBadRequest());

        // Validate the AspectoDoRecemNascido in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchAspectoDoRecemNascido() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        aspectoDoRecemNascido.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAspectoDoRecemNascidoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(aspectoDoRecemNascido))
            )
            .andExpect(status().isBadRequest());

        // Validate the AspectoDoRecemNascido in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamAspectoDoRecemNascido() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        aspectoDoRecemNascido.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAspectoDoRecemNascidoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(aspectoDoRecemNascido)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the AspectoDoRecemNascido in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteAspectoDoRecemNascido() throws Exception {
        // Initialize the database
        insertedAspectoDoRecemNascido = aspectoDoRecemNascidoRepository.saveAndFlush(aspectoDoRecemNascido);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the aspectoDoRecemNascido
        restAspectoDoRecemNascidoMockMvc
            .perform(delete(ENTITY_API_URL_ID, aspectoDoRecemNascido.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return aspectoDoRecemNascidoRepository.count();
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

    protected AspectoDoRecemNascido getPersistedAspectoDoRecemNascido(AspectoDoRecemNascido aspectoDoRecemNascido) {
        return aspectoDoRecemNascidoRepository.findById(aspectoDoRecemNascido.getId()).orElseThrow();
    }

    protected void assertPersistedAspectoDoRecemNascidoToMatchAllProperties(AspectoDoRecemNascido expectedAspectoDoRecemNascido) {
        assertAspectoDoRecemNascidoAllPropertiesEquals(
            expectedAspectoDoRecemNascido,
            getPersistedAspectoDoRecemNascido(expectedAspectoDoRecemNascido)
        );
    }

    protected void assertPersistedAspectoDoRecemNascidoToMatchUpdatableProperties(AspectoDoRecemNascido expectedAspectoDoRecemNascido) {
        assertAspectoDoRecemNascidoAllUpdatablePropertiesEquals(
            expectedAspectoDoRecemNascido,
            getPersistedAspectoDoRecemNascido(expectedAspectoDoRecemNascido)
        );
    }
}
