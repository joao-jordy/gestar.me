package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.AntecedenteDeSaudeAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.AntecedenteDeSaude;
import io.entrerios.gestarme.domain.GrauDeParentesco;
import io.entrerios.gestarme.repository.AntecedenteDeSaudeRepository;
import jakarta.persistence.EntityManager;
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
 * Integration tests for the {@link AntecedenteDeSaudeResource} REST controller.
 */
@IntegrationTest
@ExtendWith(MockitoExtension.class)
@AutoConfigureMockMvc
@WithMockUser
class AntecedenteDeSaudeResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/antecedente-de-saudes";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private AntecedenteDeSaudeRepository antecedenteDeSaudeRepository;

    @Mock
    private AntecedenteDeSaudeRepository antecedenteDeSaudeRepositoryMock;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restAntecedenteDeSaudeMockMvc;

    private AntecedenteDeSaude antecedenteDeSaude;

    private AntecedenteDeSaude insertedAntecedenteDeSaude;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static AntecedenteDeSaude createEntity(EntityManager em) {
        AntecedenteDeSaude antecedenteDeSaude = new AntecedenteDeSaude().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
        // Add required entity
        GrauDeParentesco grauDeParentesco;
        if (TestUtil.findAll(em, GrauDeParentesco.class).isEmpty()) {
            grauDeParentesco = GrauDeParentescoResourceIT.createEntity();
            em.persist(grauDeParentesco);
            em.flush();
        } else {
            grauDeParentesco = TestUtil.findAll(em, GrauDeParentesco.class).getFirst();
        }
        antecedenteDeSaude.setGrauDeParentesco(grauDeParentesco);
        return antecedenteDeSaude;
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static AntecedenteDeSaude createUpdatedEntity(EntityManager em) {
        AntecedenteDeSaude updatedAntecedenteDeSaude = new AntecedenteDeSaude().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
        // Add required entity
        GrauDeParentesco grauDeParentesco;
        if (TestUtil.findAll(em, GrauDeParentesco.class).isEmpty()) {
            grauDeParentesco = GrauDeParentescoResourceIT.createUpdatedEntity();
            em.persist(grauDeParentesco);
            em.flush();
        } else {
            grauDeParentesco = TestUtil.findAll(em, GrauDeParentesco.class).getFirst();
        }
        updatedAntecedenteDeSaude.setGrauDeParentesco(grauDeParentesco);
        return updatedAntecedenteDeSaude;
    }

    @BeforeEach
    void initTest() {
        antecedenteDeSaude = createEntity(em);
    }

    @AfterEach
    void cleanup() {
        if (insertedAntecedenteDeSaude != null) {
            antecedenteDeSaudeRepository.delete(insertedAntecedenteDeSaude);
            insertedAntecedenteDeSaude = null;
        }
    }

    @Test
    @Transactional
    void createAntecedenteDeSaude() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the AntecedenteDeSaude
        var returnedAntecedenteDeSaude = om.readValue(
            restAntecedenteDeSaudeMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(antecedenteDeSaude)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            AntecedenteDeSaude.class
        );

        // Validate the AntecedenteDeSaude in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertAntecedenteDeSaudeUpdatableFieldsEquals(
            returnedAntecedenteDeSaude,
            getPersistedAntecedenteDeSaude(returnedAntecedenteDeSaude)
        );

        insertedAntecedenteDeSaude = returnedAntecedenteDeSaude;
    }

    @Test
    @Transactional
    void createAntecedenteDeSaudeWithExistingId() throws Exception {
        // Create the AntecedenteDeSaude with an existing ID
        antecedenteDeSaude.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restAntecedenteDeSaudeMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(antecedenteDeSaude)))
            .andExpect(status().isBadRequest());

        // Validate the AntecedenteDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllAntecedenteDeSaudes() throws Exception {
        // Initialize the database
        insertedAntecedenteDeSaude = antecedenteDeSaudeRepository.saveAndFlush(antecedenteDeSaude);

        // Get all the antecedenteDeSaudeList
        restAntecedenteDeSaudeMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(antecedenteDeSaude.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @SuppressWarnings({ "unchecked" })
    void getAllAntecedenteDeSaudesWithEagerRelationshipsIsEnabled() throws Exception {
        when(antecedenteDeSaudeRepositoryMock.findAllWithEagerRelationships()).thenReturn(new ArrayList<>());

        restAntecedenteDeSaudeMockMvc.perform(get(ENTITY_API_URL + "?eagerload=true")).andExpect(status().isOk());

        verify(antecedenteDeSaudeRepositoryMock, times(1)).findAllWithEagerRelationships();
    }

    @SuppressWarnings({ "unchecked" })
    void getAllAntecedenteDeSaudesWithEagerRelationshipsIsNotEnabled() throws Exception {
        when(antecedenteDeSaudeRepositoryMock.findAllWithEagerRelationships()).thenReturn(new ArrayList<>());

        restAntecedenteDeSaudeMockMvc.perform(get(ENTITY_API_URL + "?eagerload=false")).andExpect(status().isOk());
        verify(antecedenteDeSaudeRepositoryMock, times(1)).findAll(any(Pageable.class));
    }

    @Test
    @Transactional
    void getAntecedenteDeSaude() throws Exception {
        // Initialize the database
        insertedAntecedenteDeSaude = antecedenteDeSaudeRepository.saveAndFlush(antecedenteDeSaude);

        // Get the antecedenteDeSaude
        restAntecedenteDeSaudeMockMvc
            .perform(get(ENTITY_API_URL_ID, antecedenteDeSaude.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(antecedenteDeSaude.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingAntecedenteDeSaude() throws Exception {
        // Get the antecedenteDeSaude
        restAntecedenteDeSaudeMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingAntecedenteDeSaude() throws Exception {
        // Initialize the database
        insertedAntecedenteDeSaude = antecedenteDeSaudeRepository.saveAndFlush(antecedenteDeSaude);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the antecedenteDeSaude
        AntecedenteDeSaude updatedAntecedenteDeSaude = antecedenteDeSaudeRepository.findById(antecedenteDeSaude.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedAntecedenteDeSaude are not directly saved in db
        em.detach(updatedAntecedenteDeSaude);
        updatedAntecedenteDeSaude.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restAntecedenteDeSaudeMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedAntecedenteDeSaude.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedAntecedenteDeSaude))
            )
            .andExpect(status().isOk());

        // Validate the AntecedenteDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedAntecedenteDeSaudeToMatchAllProperties(updatedAntecedenteDeSaude);
    }

    @Test
    @Transactional
    void putNonExistingAntecedenteDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        antecedenteDeSaude.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restAntecedenteDeSaudeMockMvc
            .perform(
                put(ENTITY_API_URL_ID, antecedenteDeSaude.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(antecedenteDeSaude))
            )
            .andExpect(status().isBadRequest());

        // Validate the AntecedenteDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchAntecedenteDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        antecedenteDeSaude.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAntecedenteDeSaudeMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(antecedenteDeSaude))
            )
            .andExpect(status().isBadRequest());

        // Validate the AntecedenteDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamAntecedenteDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        antecedenteDeSaude.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAntecedenteDeSaudeMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(antecedenteDeSaude)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the AntecedenteDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateAntecedenteDeSaudeWithPatch() throws Exception {
        // Initialize the database
        insertedAntecedenteDeSaude = antecedenteDeSaudeRepository.saveAndFlush(antecedenteDeSaude);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the antecedenteDeSaude using partial update
        AntecedenteDeSaude partialUpdatedAntecedenteDeSaude = new AntecedenteDeSaude();
        partialUpdatedAntecedenteDeSaude.setId(antecedenteDeSaude.getId());

        partialUpdatedAntecedenteDeSaude.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restAntecedenteDeSaudeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedAntecedenteDeSaude.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedAntecedenteDeSaude))
            )
            .andExpect(status().isOk());

        // Validate the AntecedenteDeSaude in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertAntecedenteDeSaudeUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedAntecedenteDeSaude, antecedenteDeSaude),
            getPersistedAntecedenteDeSaude(antecedenteDeSaude)
        );
    }

    @Test
    @Transactional
    void fullUpdateAntecedenteDeSaudeWithPatch() throws Exception {
        // Initialize the database
        insertedAntecedenteDeSaude = antecedenteDeSaudeRepository.saveAndFlush(antecedenteDeSaude);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the antecedenteDeSaude using partial update
        AntecedenteDeSaude partialUpdatedAntecedenteDeSaude = new AntecedenteDeSaude();
        partialUpdatedAntecedenteDeSaude.setId(antecedenteDeSaude.getId());

        partialUpdatedAntecedenteDeSaude.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restAntecedenteDeSaudeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedAntecedenteDeSaude.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedAntecedenteDeSaude))
            )
            .andExpect(status().isOk());

        // Validate the AntecedenteDeSaude in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertAntecedenteDeSaudeUpdatableFieldsEquals(
            partialUpdatedAntecedenteDeSaude,
            getPersistedAntecedenteDeSaude(partialUpdatedAntecedenteDeSaude)
        );
    }

    @Test
    @Transactional
    void patchNonExistingAntecedenteDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        antecedenteDeSaude.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restAntecedenteDeSaudeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, antecedenteDeSaude.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(antecedenteDeSaude))
            )
            .andExpect(status().isBadRequest());

        // Validate the AntecedenteDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchAntecedenteDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        antecedenteDeSaude.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAntecedenteDeSaudeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(antecedenteDeSaude))
            )
            .andExpect(status().isBadRequest());

        // Validate the AntecedenteDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamAntecedenteDeSaude() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        antecedenteDeSaude.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAntecedenteDeSaudeMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(antecedenteDeSaude)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the AntecedenteDeSaude in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteAntecedenteDeSaude() throws Exception {
        // Initialize the database
        insertedAntecedenteDeSaude = antecedenteDeSaudeRepository.saveAndFlush(antecedenteDeSaude);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the antecedenteDeSaude
        restAntecedenteDeSaudeMockMvc
            .perform(delete(ENTITY_API_URL_ID, antecedenteDeSaude.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return antecedenteDeSaudeRepository.count();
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

    protected AntecedenteDeSaude getPersistedAntecedenteDeSaude(AntecedenteDeSaude antecedenteDeSaude) {
        return antecedenteDeSaudeRepository.findById(antecedenteDeSaude.getId()).orElseThrow();
    }

    protected void assertPersistedAntecedenteDeSaudeToMatchAllProperties(AntecedenteDeSaude expectedAntecedenteDeSaude) {
        assertAntecedenteDeSaudeAllPropertiesEquals(expectedAntecedenteDeSaude, getPersistedAntecedenteDeSaude(expectedAntecedenteDeSaude));
    }

    protected void assertPersistedAntecedenteDeSaudeToMatchUpdatableProperties(AntecedenteDeSaude expectedAntecedenteDeSaude) {
        assertAntecedenteDeSaudeAllUpdatablePropertiesEquals(
            expectedAntecedenteDeSaude,
            getPersistedAntecedenteDeSaude(expectedAntecedenteDeSaude)
        );
    }
}
