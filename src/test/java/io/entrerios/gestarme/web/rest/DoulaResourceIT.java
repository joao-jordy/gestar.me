package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.DoulaAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.Doula;
import io.entrerios.gestarme.repository.DoulaRepository;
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
 * Integration tests for the {@link DoulaResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class DoulaResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/doulas";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private DoulaRepository doulaRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restDoulaMockMvc;

    private Doula doula;

    private Doula insertedDoula;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Doula createEntity() {
        return new Doula().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Doula createUpdatedEntity() {
        return new Doula().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        doula = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedDoula != null) {
            doulaRepository.delete(insertedDoula);
            insertedDoula = null;
        }
    }

    @Test
    @Transactional
    void createDoula() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the Doula
        var returnedDoula = om.readValue(
            restDoulaMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(doula)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            Doula.class
        );

        // Validate the Doula in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertDoulaUpdatableFieldsEquals(returnedDoula, getPersistedDoula(returnedDoula));

        insertedDoula = returnedDoula;
    }

    @Test
    @Transactional
    void createDoulaWithExistingId() throws Exception {
        // Create the Doula with an existing ID
        doula.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restDoulaMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(doula)))
            .andExpect(status().isBadRequest());

        // Validate the Doula in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllDoulas() throws Exception {
        // Initialize the database
        insertedDoula = doulaRepository.saveAndFlush(doula);

        // Get all the doulaList
        restDoulaMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(doula.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getDoula() throws Exception {
        // Initialize the database
        insertedDoula = doulaRepository.saveAndFlush(doula);

        // Get the doula
        restDoulaMockMvc
            .perform(get(ENTITY_API_URL_ID, doula.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(doula.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingDoula() throws Exception {
        // Get the doula
        restDoulaMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingDoula() throws Exception {
        // Initialize the database
        insertedDoula = doulaRepository.saveAndFlush(doula);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the doula
        Doula updatedDoula = doulaRepository.findById(doula.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedDoula are not directly saved in db
        em.detach(updatedDoula);
        updatedDoula.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restDoulaMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedDoula.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedDoula))
            )
            .andExpect(status().isOk());

        // Validate the Doula in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedDoulaToMatchAllProperties(updatedDoula);
    }

    @Test
    @Transactional
    void putNonExistingDoula() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        doula.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restDoulaMockMvc
            .perform(put(ENTITY_API_URL_ID, doula.getId()).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(doula)))
            .andExpect(status().isBadRequest());

        // Validate the Doula in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchDoula() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        doula.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restDoulaMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(doula))
            )
            .andExpect(status().isBadRequest());

        // Validate the Doula in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamDoula() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        doula.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restDoulaMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(doula)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Doula in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateDoulaWithPatch() throws Exception {
        // Initialize the database
        insertedDoula = doulaRepository.saveAndFlush(doula);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the doula using partial update
        Doula partialUpdatedDoula = new Doula();
        partialUpdatedDoula.setId(doula.getId());

        restDoulaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedDoula.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedDoula))
            )
            .andExpect(status().isOk());

        // Validate the Doula in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertDoulaUpdatableFieldsEquals(createUpdateProxyForBean(partialUpdatedDoula, doula), getPersistedDoula(doula));
    }

    @Test
    @Transactional
    void fullUpdateDoulaWithPatch() throws Exception {
        // Initialize the database
        insertedDoula = doulaRepository.saveAndFlush(doula);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the doula using partial update
        Doula partialUpdatedDoula = new Doula();
        partialUpdatedDoula.setId(doula.getId());

        partialUpdatedDoula.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restDoulaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedDoula.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedDoula))
            )
            .andExpect(status().isOk());

        // Validate the Doula in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertDoulaUpdatableFieldsEquals(partialUpdatedDoula, getPersistedDoula(partialUpdatedDoula));
    }

    @Test
    @Transactional
    void patchNonExistingDoula() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        doula.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restDoulaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, doula.getId()).contentType("application/merge-patch+json").content(om.writeValueAsBytes(doula))
            )
            .andExpect(status().isBadRequest());

        // Validate the Doula in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchDoula() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        doula.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restDoulaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(doula))
            )
            .andExpect(status().isBadRequest());

        // Validate the Doula in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamDoula() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        doula.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restDoulaMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(doula)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Doula in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteDoula() throws Exception {
        // Initialize the database
        insertedDoula = doulaRepository.saveAndFlush(doula);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the doula
        restDoulaMockMvc
            .perform(delete(ENTITY_API_URL_ID, doula.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return doulaRepository.count();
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

    protected Doula getPersistedDoula(Doula doula) {
        return doulaRepository.findById(doula.getId()).orElseThrow();
    }

    protected void assertPersistedDoulaToMatchAllProperties(Doula expectedDoula) {
        assertDoulaAllPropertiesEquals(expectedDoula, getPersistedDoula(expectedDoula));
    }

    protected void assertPersistedDoulaToMatchUpdatableProperties(Doula expectedDoula) {
        assertDoulaAllUpdatablePropertiesEquals(expectedDoula, getPersistedDoula(expectedDoula));
    }
}
