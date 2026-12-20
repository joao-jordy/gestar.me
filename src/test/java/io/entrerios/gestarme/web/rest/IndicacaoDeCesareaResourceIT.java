package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.IndicacaoDeCesareaAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.IndicacaoDeCesarea;
import io.entrerios.gestarme.repository.IndicacaoDeCesareaRepository;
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
 * Integration tests for the {@link IndicacaoDeCesareaResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class IndicacaoDeCesareaResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/indicacao-de-cesareas";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private IndicacaoDeCesareaRepository indicacaoDeCesareaRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restIndicacaoDeCesareaMockMvc;

    private IndicacaoDeCesarea indicacaoDeCesarea;

    private IndicacaoDeCesarea insertedIndicacaoDeCesarea;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static IndicacaoDeCesarea createEntity() {
        return new IndicacaoDeCesarea().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static IndicacaoDeCesarea createUpdatedEntity() {
        return new IndicacaoDeCesarea().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        indicacaoDeCesarea = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedIndicacaoDeCesarea != null) {
            indicacaoDeCesareaRepository.delete(insertedIndicacaoDeCesarea);
            insertedIndicacaoDeCesarea = null;
        }
    }

    @Test
    @Transactional
    void createIndicacaoDeCesarea() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the IndicacaoDeCesarea
        var returnedIndicacaoDeCesarea = om.readValue(
            restIndicacaoDeCesareaMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(indicacaoDeCesarea)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            IndicacaoDeCesarea.class
        );

        // Validate the IndicacaoDeCesarea in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertIndicacaoDeCesareaUpdatableFieldsEquals(
            returnedIndicacaoDeCesarea,
            getPersistedIndicacaoDeCesarea(returnedIndicacaoDeCesarea)
        );

        insertedIndicacaoDeCesarea = returnedIndicacaoDeCesarea;
    }

    @Test
    @Transactional
    void createIndicacaoDeCesareaWithExistingId() throws Exception {
        // Create the IndicacaoDeCesarea with an existing ID
        indicacaoDeCesarea.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restIndicacaoDeCesareaMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(indicacaoDeCesarea)))
            .andExpect(status().isBadRequest());

        // Validate the IndicacaoDeCesarea in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllIndicacaoDeCesareas() throws Exception {
        // Initialize the database
        insertedIndicacaoDeCesarea = indicacaoDeCesareaRepository.saveAndFlush(indicacaoDeCesarea);

        // Get all the indicacaoDeCesareaList
        restIndicacaoDeCesareaMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(indicacaoDeCesarea.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getIndicacaoDeCesarea() throws Exception {
        // Initialize the database
        insertedIndicacaoDeCesarea = indicacaoDeCesareaRepository.saveAndFlush(indicacaoDeCesarea);

        // Get the indicacaoDeCesarea
        restIndicacaoDeCesareaMockMvc
            .perform(get(ENTITY_API_URL_ID, indicacaoDeCesarea.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(indicacaoDeCesarea.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingIndicacaoDeCesarea() throws Exception {
        // Get the indicacaoDeCesarea
        restIndicacaoDeCesareaMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingIndicacaoDeCesarea() throws Exception {
        // Initialize the database
        insertedIndicacaoDeCesarea = indicacaoDeCesareaRepository.saveAndFlush(indicacaoDeCesarea);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the indicacaoDeCesarea
        IndicacaoDeCesarea updatedIndicacaoDeCesarea = indicacaoDeCesareaRepository.findById(indicacaoDeCesarea.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedIndicacaoDeCesarea are not directly saved in db
        em.detach(updatedIndicacaoDeCesarea);
        updatedIndicacaoDeCesarea.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restIndicacaoDeCesareaMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedIndicacaoDeCesarea.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedIndicacaoDeCesarea))
            )
            .andExpect(status().isOk());

        // Validate the IndicacaoDeCesarea in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedIndicacaoDeCesareaToMatchAllProperties(updatedIndicacaoDeCesarea);
    }

    @Test
    @Transactional
    void putNonExistingIndicacaoDeCesarea() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        indicacaoDeCesarea.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restIndicacaoDeCesareaMockMvc
            .perform(
                put(ENTITY_API_URL_ID, indicacaoDeCesarea.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(indicacaoDeCesarea))
            )
            .andExpect(status().isBadRequest());

        // Validate the IndicacaoDeCesarea in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchIndicacaoDeCesarea() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        indicacaoDeCesarea.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIndicacaoDeCesareaMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(indicacaoDeCesarea))
            )
            .andExpect(status().isBadRequest());

        // Validate the IndicacaoDeCesarea in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamIndicacaoDeCesarea() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        indicacaoDeCesarea.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIndicacaoDeCesareaMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(indicacaoDeCesarea)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the IndicacaoDeCesarea in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateIndicacaoDeCesareaWithPatch() throws Exception {
        // Initialize the database
        insertedIndicacaoDeCesarea = indicacaoDeCesareaRepository.saveAndFlush(indicacaoDeCesarea);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the indicacaoDeCesarea using partial update
        IndicacaoDeCesarea partialUpdatedIndicacaoDeCesarea = new IndicacaoDeCesarea();
        partialUpdatedIndicacaoDeCesarea.setId(indicacaoDeCesarea.getId());

        restIndicacaoDeCesareaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedIndicacaoDeCesarea.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedIndicacaoDeCesarea))
            )
            .andExpect(status().isOk());

        // Validate the IndicacaoDeCesarea in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertIndicacaoDeCesareaUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedIndicacaoDeCesarea, indicacaoDeCesarea),
            getPersistedIndicacaoDeCesarea(indicacaoDeCesarea)
        );
    }

    @Test
    @Transactional
    void fullUpdateIndicacaoDeCesareaWithPatch() throws Exception {
        // Initialize the database
        insertedIndicacaoDeCesarea = indicacaoDeCesareaRepository.saveAndFlush(indicacaoDeCesarea);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the indicacaoDeCesarea using partial update
        IndicacaoDeCesarea partialUpdatedIndicacaoDeCesarea = new IndicacaoDeCesarea();
        partialUpdatedIndicacaoDeCesarea.setId(indicacaoDeCesarea.getId());

        partialUpdatedIndicacaoDeCesarea.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restIndicacaoDeCesareaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedIndicacaoDeCesarea.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedIndicacaoDeCesarea))
            )
            .andExpect(status().isOk());

        // Validate the IndicacaoDeCesarea in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertIndicacaoDeCesareaUpdatableFieldsEquals(
            partialUpdatedIndicacaoDeCesarea,
            getPersistedIndicacaoDeCesarea(partialUpdatedIndicacaoDeCesarea)
        );
    }

    @Test
    @Transactional
    void patchNonExistingIndicacaoDeCesarea() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        indicacaoDeCesarea.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restIndicacaoDeCesareaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, indicacaoDeCesarea.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(indicacaoDeCesarea))
            )
            .andExpect(status().isBadRequest());

        // Validate the IndicacaoDeCesarea in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchIndicacaoDeCesarea() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        indicacaoDeCesarea.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIndicacaoDeCesareaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(indicacaoDeCesarea))
            )
            .andExpect(status().isBadRequest());

        // Validate the IndicacaoDeCesarea in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamIndicacaoDeCesarea() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        indicacaoDeCesarea.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restIndicacaoDeCesareaMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(indicacaoDeCesarea)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the IndicacaoDeCesarea in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteIndicacaoDeCesarea() throws Exception {
        // Initialize the database
        insertedIndicacaoDeCesarea = indicacaoDeCesareaRepository.saveAndFlush(indicacaoDeCesarea);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the indicacaoDeCesarea
        restIndicacaoDeCesareaMockMvc
            .perform(delete(ENTITY_API_URL_ID, indicacaoDeCesarea.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return indicacaoDeCesareaRepository.count();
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

    protected IndicacaoDeCesarea getPersistedIndicacaoDeCesarea(IndicacaoDeCesarea indicacaoDeCesarea) {
        return indicacaoDeCesareaRepository.findById(indicacaoDeCesarea.getId()).orElseThrow();
    }

    protected void assertPersistedIndicacaoDeCesareaToMatchAllProperties(IndicacaoDeCesarea expectedIndicacaoDeCesarea) {
        assertIndicacaoDeCesareaAllPropertiesEquals(expectedIndicacaoDeCesarea, getPersistedIndicacaoDeCesarea(expectedIndicacaoDeCesarea));
    }

    protected void assertPersistedIndicacaoDeCesareaToMatchUpdatableProperties(IndicacaoDeCesarea expectedIndicacaoDeCesarea) {
        assertIndicacaoDeCesareaAllUpdatablePropertiesEquals(
            expectedIndicacaoDeCesarea,
            getPersistedIndicacaoDeCesarea(expectedIndicacaoDeCesarea)
        );
    }
}
