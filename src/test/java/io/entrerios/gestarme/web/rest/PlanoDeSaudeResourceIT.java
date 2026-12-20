package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.PlanoDeSaudeAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.PlanoDeSaude;
import io.entrerios.gestarme.repository.PlanoDeSaudeRepository;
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
 * Integration tests for the {@link PlanoDeSaudeResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class PlanoDeSaudeResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_CODIGO = "AAAAAAAAAA";
    private static final String UPDATED_CODIGO = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/plano-de-saudes";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private PlanoDeSaudeRepository planoDeSaudeRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restPlanoDeSaudeMockMvc;

    private PlanoDeSaude planoDeSaude;

    private PlanoDeSaude insertedPlanoDeSaude;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static PlanoDeSaude createEntity() {
        return new PlanoDeSaude().nome(DEFAULT_NOME).codigo(DEFAULT_CODIGO).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static PlanoDeSaude createUpdatedEntity() {
        return new PlanoDeSaude().nome(UPDATED_NOME).codigo(UPDATED_CODIGO).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        planoDeSaude = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedPlanoDeSaude != null) {
            planoDeSaudeRepository.delete(insertedPlanoDeSaude);
            insertedPlanoDeSaude = null;
        }
    }

    @Test
    @Transactional
    void createPlanoDeSaude() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the PlanoDeSaude
        var returnedPlanoDeSaude = om.readValue(
            restPlanoDeSaudeMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(planoDeSaude)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            PlanoDeSaude.class
        );

        // Validate the PlanoDeSaude in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertPlanoDeSaudeUpdatableFieldsEquals(returnedPlanoDeSaude, getPersistedPlanoDeSaude(returnedPlanoDeSaude));

        insertedPlanoDeSaude = returnedPlanoDeSaude;
    }

    @Test
    @Transactional
    void createPlanoDeSaudeWithExistingId() throws Exception {
        // Create the PlanoDeSaude with an existing ID
        planoDeSaude.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restPlanoDeSaudeMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(planoDeSaude)))
            .andExpect(status().isBadRequest());

        // Validate the PlanoDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllPlanoDeSaudes() throws Exception {
        // Initialize the database
        insertedPlanoDeSaude = planoDeSaudeRepository.saveAndFlush(planoDeSaude);

        // Get all the planoDeSaudeList
        restPlanoDeSaudeMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(planoDeSaude.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].codigo").value(hasItem(DEFAULT_CODIGO)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getPlanoDeSaude() throws Exception {
        // Initialize the database
        insertedPlanoDeSaude = planoDeSaudeRepository.saveAndFlush(planoDeSaude);

        // Get the planoDeSaude
        restPlanoDeSaudeMockMvc
            .perform(get(ENTITY_API_URL_ID, planoDeSaude.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(planoDeSaude.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.codigo").value(DEFAULT_CODIGO))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingPlanoDeSaude() throws Exception {
        // Get the planoDeSaude
        restPlanoDeSaudeMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingPlanoDeSaude() throws Exception {
        // Initialize the database
        insertedPlanoDeSaude = planoDeSaudeRepository.saveAndFlush(planoDeSaude);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the planoDeSaude
        PlanoDeSaude updatedPlanoDeSaude = planoDeSaudeRepository.findById(planoDeSaude.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedPlanoDeSaude are not directly saved in db
        em.detach(updatedPlanoDeSaude);
        updatedPlanoDeSaude.nome(UPDATED_NOME).codigo(UPDATED_CODIGO).descricao(UPDATED_DESCRICAO);

        restPlanoDeSaudeMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedPlanoDeSaude.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedPlanoDeSaude))
            )
            .andExpect(status().isOk());

        // Validate the PlanoDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedPlanoDeSaudeToMatchAllProperties(updatedPlanoDeSaude);
    }

    @Test
    @Transactional
    void putNonExistingPlanoDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        planoDeSaude.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restPlanoDeSaudeMockMvc
            .perform(
                put(ENTITY_API_URL_ID, planoDeSaude.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(planoDeSaude))
            )
            .andExpect(status().isBadRequest());

        // Validate the PlanoDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchPlanoDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        planoDeSaude.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restPlanoDeSaudeMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(planoDeSaude))
            )
            .andExpect(status().isBadRequest());

        // Validate the PlanoDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamPlanoDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        planoDeSaude.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restPlanoDeSaudeMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(planoDeSaude)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the PlanoDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdatePlanoDeSaudeWithPatch() throws Exception {
        // Initialize the database
        insertedPlanoDeSaude = planoDeSaudeRepository.saveAndFlush(planoDeSaude);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the planoDeSaude using partial update
        PlanoDeSaude partialUpdatedPlanoDeSaude = new PlanoDeSaude();
        partialUpdatedPlanoDeSaude.setId(planoDeSaude.getId());

        partialUpdatedPlanoDeSaude.nome(UPDATED_NOME);

        restPlanoDeSaudeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedPlanoDeSaude.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedPlanoDeSaude))
            )
            .andExpect(status().isOk());

        // Validate the PlanoDeSaude in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPlanoDeSaudeUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedPlanoDeSaude, planoDeSaude),
            getPersistedPlanoDeSaude(planoDeSaude)
        );
    }

    @Test
    @Transactional
    void fullUpdatePlanoDeSaudeWithPatch() throws Exception {
        // Initialize the database
        insertedPlanoDeSaude = planoDeSaudeRepository.saveAndFlush(planoDeSaude);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the planoDeSaude using partial update
        PlanoDeSaude partialUpdatedPlanoDeSaude = new PlanoDeSaude();
        partialUpdatedPlanoDeSaude.setId(planoDeSaude.getId());

        partialUpdatedPlanoDeSaude.nome(UPDATED_NOME).codigo(UPDATED_CODIGO).descricao(UPDATED_DESCRICAO);

        restPlanoDeSaudeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedPlanoDeSaude.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedPlanoDeSaude))
            )
            .andExpect(status().isOk());

        // Validate the PlanoDeSaude in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPlanoDeSaudeUpdatableFieldsEquals(partialUpdatedPlanoDeSaude, getPersistedPlanoDeSaude(partialUpdatedPlanoDeSaude));
    }

    @Test
    @Transactional
    void patchNonExistingPlanoDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        planoDeSaude.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restPlanoDeSaudeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, planoDeSaude.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(planoDeSaude))
            )
            .andExpect(status().isBadRequest());

        // Validate the PlanoDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchPlanoDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        planoDeSaude.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restPlanoDeSaudeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(planoDeSaude))
            )
            .andExpect(status().isBadRequest());

        // Validate the PlanoDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamPlanoDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        planoDeSaude.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restPlanoDeSaudeMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(planoDeSaude)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the PlanoDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deletePlanoDeSaude() throws Exception {
        // Initialize the database
        insertedPlanoDeSaude = planoDeSaudeRepository.saveAndFlush(planoDeSaude);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the planoDeSaude
        restPlanoDeSaudeMockMvc
            .perform(delete(ENTITY_API_URL_ID, planoDeSaude.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return planoDeSaudeRepository.count();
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

    protected PlanoDeSaude getPersistedPlanoDeSaude(PlanoDeSaude planoDeSaude) {
        return planoDeSaudeRepository.findById(planoDeSaude.getId()).orElseThrow();
    }

    protected void assertPersistedPlanoDeSaudeToMatchAllProperties(PlanoDeSaude expectedPlanoDeSaude) {
        assertPlanoDeSaudeAllPropertiesEquals(expectedPlanoDeSaude, getPersistedPlanoDeSaude(expectedPlanoDeSaude));
    }

    protected void assertPersistedPlanoDeSaudeToMatchUpdatableProperties(PlanoDeSaude expectedPlanoDeSaude) {
        assertPlanoDeSaudeAllUpdatablePropertiesEquals(expectedPlanoDeSaude, getPersistedPlanoDeSaude(expectedPlanoDeSaude));
    }
}
