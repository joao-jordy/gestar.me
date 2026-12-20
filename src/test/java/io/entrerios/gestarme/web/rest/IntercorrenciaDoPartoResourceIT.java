package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.IntercorrenciaDoPartoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.IntercorrenciaDoParto;
import io.entrerios.gestarme.repository.IntercorrenciaDoPartoRepository;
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
 * Integration tests for the {@link IntercorrenciaDoPartoResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class IntercorrenciaDoPartoResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/intercorrencia-do-partos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private IntercorrenciaDoPartoRepository intercorrenciaDoPartoRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restIntercorrenciaDoPartoMockMvc;

    private IntercorrenciaDoParto intercorrenciaDoParto;

    private IntercorrenciaDoParto insertedIntercorrenciaDoParto;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static IntercorrenciaDoParto createEntity() {
        return new IntercorrenciaDoParto().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static IntercorrenciaDoParto createUpdatedEntity() {
        return new IntercorrenciaDoParto().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        intercorrenciaDoParto = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedIntercorrenciaDoParto != null) {
            intercorrenciaDoPartoRepository.delete(insertedIntercorrenciaDoParto);
            insertedIntercorrenciaDoParto = null;
        }
    }

    @Test
    @Transactional
    void createIntercorrenciaDoParto() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the IntercorrenciaDoParto
        var returnedIntercorrenciaDoParto = om.readValue(
            restIntercorrenciaDoPartoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(intercorrenciaDoParto)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            IntercorrenciaDoParto.class
        );

        // Validate the IntercorrenciaDoParto in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertIntercorrenciaDoPartoUpdatableFieldsEquals(
            returnedIntercorrenciaDoParto,
            getPersistedIntercorrenciaDoParto(returnedIntercorrenciaDoParto)
        );

        insertedIntercorrenciaDoParto = returnedIntercorrenciaDoParto;
    }

    @Test
    @Transactional
    void createIntercorrenciaDoPartoWithExistingId() throws Exception {
        // Create the IntercorrenciaDoParto with an existing ID
        intercorrenciaDoParto.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restIntercorrenciaDoPartoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(intercorrenciaDoParto)))
            .andExpect(status().isBadRequest());

        // Validate the IntercorrenciaDoParto in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllIntercorrenciaDoPartos() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDoParto = intercorrenciaDoPartoRepository.saveAndFlush(intercorrenciaDoParto);

        // Get all the intercorrenciaDoPartoList
        restIntercorrenciaDoPartoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(intercorrenciaDoParto.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getIntercorrenciaDoParto() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDoParto = intercorrenciaDoPartoRepository.saveAndFlush(intercorrenciaDoParto);

        // Get the intercorrenciaDoParto
        restIntercorrenciaDoPartoMockMvc
            .perform(get(ENTITY_API_URL_ID, intercorrenciaDoParto.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(intercorrenciaDoParto.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingIntercorrenciaDoParto() throws Exception {
        // Get the intercorrenciaDoParto
        restIntercorrenciaDoPartoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingIntercorrenciaDoParto() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDoParto = intercorrenciaDoPartoRepository.saveAndFlush(intercorrenciaDoParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the intercorrenciaDoParto
        IntercorrenciaDoParto updatedIntercorrenciaDoParto = intercorrenciaDoPartoRepository
            .findById(intercorrenciaDoParto.getId())
            .orElseThrow();
        // Disconnect from session so that the updates on updatedIntercorrenciaDoParto are not directly saved in db
        em.detach(updatedIntercorrenciaDoParto);
        updatedIntercorrenciaDoParto.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restIntercorrenciaDoPartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedIntercorrenciaDoParto.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedIntercorrenciaDoParto))
            )
            .andExpect(status().isOk());

        // Validate the IntercorrenciaDoParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedIntercorrenciaDoPartoToMatchAllProperties(updatedIntercorrenciaDoParto);
    }

    @Test
    @Transactional
    void putNonExistingIntercorrenciaDoParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDoParto.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restIntercorrenciaDoPartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, intercorrenciaDoParto.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(intercorrenciaDoParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the IntercorrenciaDoParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchIntercorrenciaDoParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDoParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIntercorrenciaDoPartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(intercorrenciaDoParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the IntercorrenciaDoParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamIntercorrenciaDoParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDoParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIntercorrenciaDoPartoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(intercorrenciaDoParto)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the IntercorrenciaDoParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateIntercorrenciaDoPartoWithPatch() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDoParto = intercorrenciaDoPartoRepository.saveAndFlush(intercorrenciaDoParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the intercorrenciaDoParto using partial update
        IntercorrenciaDoParto partialUpdatedIntercorrenciaDoParto = new IntercorrenciaDoParto();
        partialUpdatedIntercorrenciaDoParto.setId(intercorrenciaDoParto.getId());

        partialUpdatedIntercorrenciaDoParto.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restIntercorrenciaDoPartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedIntercorrenciaDoParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedIntercorrenciaDoParto))
            )
            .andExpect(status().isOk());

        // Validate the IntercorrenciaDoParto in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertIntercorrenciaDoPartoUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedIntercorrenciaDoParto, intercorrenciaDoParto),
            getPersistedIntercorrenciaDoParto(intercorrenciaDoParto)
        );
    }

    @Test
    @Transactional
    void fullUpdateIntercorrenciaDoPartoWithPatch() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDoParto = intercorrenciaDoPartoRepository.saveAndFlush(intercorrenciaDoParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the intercorrenciaDoParto using partial update
        IntercorrenciaDoParto partialUpdatedIntercorrenciaDoParto = new IntercorrenciaDoParto();
        partialUpdatedIntercorrenciaDoParto.setId(intercorrenciaDoParto.getId());

        partialUpdatedIntercorrenciaDoParto.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restIntercorrenciaDoPartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedIntercorrenciaDoParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedIntercorrenciaDoParto))
            )
            .andExpect(status().isOk());

        // Validate the IntercorrenciaDoParto in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertIntercorrenciaDoPartoUpdatableFieldsEquals(
            partialUpdatedIntercorrenciaDoParto,
            getPersistedIntercorrenciaDoParto(partialUpdatedIntercorrenciaDoParto)
        );
    }

    @Test
    @Transactional
    void patchNonExistingIntercorrenciaDoParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDoParto.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restIntercorrenciaDoPartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, intercorrenciaDoParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(intercorrenciaDoParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the IntercorrenciaDoParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchIntercorrenciaDoParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDoParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIntercorrenciaDoPartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(intercorrenciaDoParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the IntercorrenciaDoParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamIntercorrenciaDoParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        intercorrenciaDoParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIntercorrenciaDoPartoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(intercorrenciaDoParto)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the IntercorrenciaDoParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteIntercorrenciaDoParto() throws Exception {
        // Initialize the database
        insertedIntercorrenciaDoParto = intercorrenciaDoPartoRepository.saveAndFlush(intercorrenciaDoParto);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the intercorrenciaDoParto
        restIntercorrenciaDoPartoMockMvc
            .perform(delete(ENTITY_API_URL_ID, intercorrenciaDoParto.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return intercorrenciaDoPartoRepository.count();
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

    protected IntercorrenciaDoParto getPersistedIntercorrenciaDoParto(IntercorrenciaDoParto intercorrenciaDoParto) {
        return intercorrenciaDoPartoRepository.findById(intercorrenciaDoParto.getId()).orElseThrow();
    }

    protected void assertPersistedIntercorrenciaDoPartoToMatchAllProperties(IntercorrenciaDoParto expectedIntercorrenciaDoParto) {
        assertIntercorrenciaDoPartoAllPropertiesEquals(
            expectedIntercorrenciaDoParto,
            getPersistedIntercorrenciaDoParto(expectedIntercorrenciaDoParto)
        );
    }

    protected void assertPersistedIntercorrenciaDoPartoToMatchUpdatableProperties(IntercorrenciaDoParto expectedIntercorrenciaDoParto) {
        assertIntercorrenciaDoPartoAllUpdatablePropertiesEquals(
            expectedIntercorrenciaDoParto,
            getPersistedIntercorrenciaDoParto(expectedIntercorrenciaDoParto)
        );
    }
}
