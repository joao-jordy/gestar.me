package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.ViaDePartoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.ViaDeParto;
import io.entrerios.gestarme.repository.ViaDePartoRepository;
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
 * Integration tests for the {@link ViaDePartoResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class ViaDePartoResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/via-de-partos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private ViaDePartoRepository viaDePartoRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restViaDePartoMockMvc;

    private ViaDeParto viaDeParto;

    private ViaDeParto insertedViaDeParto;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static ViaDeParto createEntity() {
        return new ViaDeParto().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static ViaDeParto createUpdatedEntity() {
        return new ViaDeParto().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        viaDeParto = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedViaDeParto != null) {
            viaDePartoRepository.delete(insertedViaDeParto);
            insertedViaDeParto = null;
        }
    }

    @Test
    @Transactional
    void createViaDeParto() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the ViaDeParto
        var returnedViaDeParto = om.readValue(
            restViaDePartoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(viaDeParto)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            ViaDeParto.class
        );

        // Validate the ViaDeParto in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertViaDePartoUpdatableFieldsEquals(returnedViaDeParto, getPersistedViaDeParto(returnedViaDeParto));

        insertedViaDeParto = returnedViaDeParto;
    }

    @Test
    @Transactional
    void createViaDePartoWithExistingId() throws Exception {
        // Create the ViaDeParto with an existing ID
        viaDeParto.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restViaDePartoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(viaDeParto)))
            .andExpect(status().isBadRequest());

        // Validate the ViaDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllViaDePartos() throws Exception {
        // Initialize the database
        insertedViaDeParto = viaDePartoRepository.saveAndFlush(viaDeParto);

        // Get all the viaDePartoList
        restViaDePartoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(viaDeParto.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getViaDeParto() throws Exception {
        // Initialize the database
        insertedViaDeParto = viaDePartoRepository.saveAndFlush(viaDeParto);

        // Get the viaDeParto
        restViaDePartoMockMvc
            .perform(get(ENTITY_API_URL_ID, viaDeParto.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(viaDeParto.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingViaDeParto() throws Exception {
        // Get the viaDeParto
        restViaDePartoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingViaDeParto() throws Exception {
        // Initialize the database
        insertedViaDeParto = viaDePartoRepository.saveAndFlush(viaDeParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the viaDeParto
        ViaDeParto updatedViaDeParto = viaDePartoRepository.findById(viaDeParto.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedViaDeParto are not directly saved in db
        em.detach(updatedViaDeParto);
        updatedViaDeParto.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restViaDePartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedViaDeParto.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedViaDeParto))
            )
            .andExpect(status().isOk());

        // Validate the ViaDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedViaDePartoToMatchAllProperties(updatedViaDeParto);
    }

    @Test
    @Transactional
    void putNonExistingViaDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        viaDeParto.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restViaDePartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, viaDeParto.getId()).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(viaDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the ViaDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchViaDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        viaDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restViaDePartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(viaDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the ViaDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamViaDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        viaDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restViaDePartoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(viaDeParto)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the ViaDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateViaDePartoWithPatch() throws Exception {
        // Initialize the database
        insertedViaDeParto = viaDePartoRepository.saveAndFlush(viaDeParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the viaDeParto using partial update
        ViaDeParto partialUpdatedViaDeParto = new ViaDeParto();
        partialUpdatedViaDeParto.setId(viaDeParto.getId());

        restViaDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedViaDeParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedViaDeParto))
            )
            .andExpect(status().isOk());

        // Validate the ViaDeParto in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertViaDePartoUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedViaDeParto, viaDeParto),
            getPersistedViaDeParto(viaDeParto)
        );
    }

    @Test
    @Transactional
    void fullUpdateViaDePartoWithPatch() throws Exception {
        // Initialize the database
        insertedViaDeParto = viaDePartoRepository.saveAndFlush(viaDeParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the viaDeParto using partial update
        ViaDeParto partialUpdatedViaDeParto = new ViaDeParto();
        partialUpdatedViaDeParto.setId(viaDeParto.getId());

        partialUpdatedViaDeParto.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restViaDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedViaDeParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedViaDeParto))
            )
            .andExpect(status().isOk());

        // Validate the ViaDeParto in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertViaDePartoUpdatableFieldsEquals(partialUpdatedViaDeParto, getPersistedViaDeParto(partialUpdatedViaDeParto));
    }

    @Test
    @Transactional
    void patchNonExistingViaDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        viaDeParto.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restViaDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, viaDeParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(viaDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the ViaDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchViaDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        viaDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restViaDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(viaDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the ViaDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamViaDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        viaDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restViaDePartoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(viaDeParto)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the ViaDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteViaDeParto() throws Exception {
        // Initialize the database
        insertedViaDeParto = viaDePartoRepository.saveAndFlush(viaDeParto);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the viaDeParto
        restViaDePartoMockMvc
            .perform(delete(ENTITY_API_URL_ID, viaDeParto.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return viaDePartoRepository.count();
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

    protected ViaDeParto getPersistedViaDeParto(ViaDeParto viaDeParto) {
        return viaDePartoRepository.findById(viaDeParto.getId()).orElseThrow();
    }

    protected void assertPersistedViaDePartoToMatchAllProperties(ViaDeParto expectedViaDeParto) {
        assertViaDePartoAllPropertiesEquals(expectedViaDeParto, getPersistedViaDeParto(expectedViaDeParto));
    }

    protected void assertPersistedViaDePartoToMatchUpdatableProperties(ViaDeParto expectedViaDeParto) {
        assertViaDePartoAllUpdatablePropertiesEquals(expectedViaDeParto, getPersistedViaDeParto(expectedViaDeParto));
    }
}
