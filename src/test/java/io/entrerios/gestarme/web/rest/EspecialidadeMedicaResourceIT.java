package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.EspecialidadeMedicaAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.EspecialidadeMedica;
import io.entrerios.gestarme.repository.EspecialidadeMedicaRepository;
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
 * Integration tests for the {@link EspecialidadeMedicaResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class EspecialidadeMedicaResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/especialidade-medicas";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private EspecialidadeMedicaRepository especialidadeMedicaRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restEspecialidadeMedicaMockMvc;

    private EspecialidadeMedica especialidadeMedica;

    private EspecialidadeMedica insertedEspecialidadeMedica;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static EspecialidadeMedica createEntity() {
        return new EspecialidadeMedica().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static EspecialidadeMedica createUpdatedEntity() {
        return new EspecialidadeMedica().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        especialidadeMedica = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedEspecialidadeMedica != null) {
            especialidadeMedicaRepository.delete(insertedEspecialidadeMedica);
            insertedEspecialidadeMedica = null;
        }
    }

    @Test
    @Transactional
    void createEspecialidadeMedica() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the EspecialidadeMedica
        var returnedEspecialidadeMedica = om.readValue(
            restEspecialidadeMedicaMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(especialidadeMedica)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            EspecialidadeMedica.class
        );

        // Validate the EspecialidadeMedica in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertEspecialidadeMedicaUpdatableFieldsEquals(
            returnedEspecialidadeMedica,
            getPersistedEspecialidadeMedica(returnedEspecialidadeMedica)
        );

        insertedEspecialidadeMedica = returnedEspecialidadeMedica;
    }

    @Test
    @Transactional
    void createEspecialidadeMedicaWithExistingId() throws Exception {
        // Create the EspecialidadeMedica with an existing ID
        especialidadeMedica.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restEspecialidadeMedicaMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(especialidadeMedica)))
            .andExpect(status().isBadRequest());

        // Validate the EspecialidadeMedica in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllEspecialidadeMedicas() throws Exception {
        // Initialize the database
        insertedEspecialidadeMedica = especialidadeMedicaRepository.saveAndFlush(especialidadeMedica);

        // Get all the especialidadeMedicaList
        restEspecialidadeMedicaMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(especialidadeMedica.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getEspecialidadeMedica() throws Exception {
        // Initialize the database
        insertedEspecialidadeMedica = especialidadeMedicaRepository.saveAndFlush(especialidadeMedica);

        // Get the especialidadeMedica
        restEspecialidadeMedicaMockMvc
            .perform(get(ENTITY_API_URL_ID, especialidadeMedica.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(especialidadeMedica.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingEspecialidadeMedica() throws Exception {
        // Get the especialidadeMedica
        restEspecialidadeMedicaMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingEspecialidadeMedica() throws Exception {
        // Initialize the database
        insertedEspecialidadeMedica = especialidadeMedicaRepository.saveAndFlush(especialidadeMedica);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the especialidadeMedica
        EspecialidadeMedica updatedEspecialidadeMedica = especialidadeMedicaRepository.findById(especialidadeMedica.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedEspecialidadeMedica are not directly saved in db
        em.detach(updatedEspecialidadeMedica);
        updatedEspecialidadeMedica.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restEspecialidadeMedicaMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedEspecialidadeMedica.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedEspecialidadeMedica))
            )
            .andExpect(status().isOk());

        // Validate the EspecialidadeMedica in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedEspecialidadeMedicaToMatchAllProperties(updatedEspecialidadeMedica);
    }

    @Test
    @Transactional
    void putNonExistingEspecialidadeMedica() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        especialidadeMedica.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restEspecialidadeMedicaMockMvc
            .perform(
                put(ENTITY_API_URL_ID, especialidadeMedica.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(especialidadeMedica))
            )
            .andExpect(status().isBadRequest());

        // Validate the EspecialidadeMedica in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchEspecialidadeMedica() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        especialidadeMedica.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEspecialidadeMedicaMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(especialidadeMedica))
            )
            .andExpect(status().isBadRequest());

        // Validate the EspecialidadeMedica in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamEspecialidadeMedica() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        especialidadeMedica.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEspecialidadeMedicaMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(especialidadeMedica)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the EspecialidadeMedica in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateEspecialidadeMedicaWithPatch() throws Exception {
        // Initialize the database
        insertedEspecialidadeMedica = especialidadeMedicaRepository.saveAndFlush(especialidadeMedica);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the especialidadeMedica using partial update
        EspecialidadeMedica partialUpdatedEspecialidadeMedica = new EspecialidadeMedica();
        partialUpdatedEspecialidadeMedica.setId(especialidadeMedica.getId());

        restEspecialidadeMedicaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedEspecialidadeMedica.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedEspecialidadeMedica))
            )
            .andExpect(status().isOk());

        // Validate the EspecialidadeMedica in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertEspecialidadeMedicaUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedEspecialidadeMedica, especialidadeMedica),
            getPersistedEspecialidadeMedica(especialidadeMedica)
        );
    }

    @Test
    @Transactional
    void fullUpdateEspecialidadeMedicaWithPatch() throws Exception {
        // Initialize the database
        insertedEspecialidadeMedica = especialidadeMedicaRepository.saveAndFlush(especialidadeMedica);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the especialidadeMedica using partial update
        EspecialidadeMedica partialUpdatedEspecialidadeMedica = new EspecialidadeMedica();
        partialUpdatedEspecialidadeMedica.setId(especialidadeMedica.getId());

        partialUpdatedEspecialidadeMedica.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restEspecialidadeMedicaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedEspecialidadeMedica.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedEspecialidadeMedica))
            )
            .andExpect(status().isOk());

        // Validate the EspecialidadeMedica in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertEspecialidadeMedicaUpdatableFieldsEquals(
            partialUpdatedEspecialidadeMedica,
            getPersistedEspecialidadeMedica(partialUpdatedEspecialidadeMedica)
        );
    }

    @Test
    @Transactional
    void patchNonExistingEspecialidadeMedica() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        especialidadeMedica.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restEspecialidadeMedicaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, especialidadeMedica.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(especialidadeMedica))
            )
            .andExpect(status().isBadRequest());

        // Validate the EspecialidadeMedica in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchEspecialidadeMedica() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        especialidadeMedica.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEspecialidadeMedicaMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(especialidadeMedica))
            )
            .andExpect(status().isBadRequest());

        // Validate the EspecialidadeMedica in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamEspecialidadeMedica() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        especialidadeMedica.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEspecialidadeMedicaMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(especialidadeMedica)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the EspecialidadeMedica in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteEspecialidadeMedica() throws Exception {
        // Initialize the database
        insertedEspecialidadeMedica = especialidadeMedicaRepository.saveAndFlush(especialidadeMedica);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the especialidadeMedica
        restEspecialidadeMedicaMockMvc
            .perform(delete(ENTITY_API_URL_ID, especialidadeMedica.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return especialidadeMedicaRepository.count();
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

    protected EspecialidadeMedica getPersistedEspecialidadeMedica(EspecialidadeMedica especialidadeMedica) {
        return especialidadeMedicaRepository.findById(especialidadeMedica.getId()).orElseThrow();
    }

    protected void assertPersistedEspecialidadeMedicaToMatchAllProperties(EspecialidadeMedica expectedEspecialidadeMedica) {
        assertEspecialidadeMedicaAllPropertiesEquals(
            expectedEspecialidadeMedica,
            getPersistedEspecialidadeMedica(expectedEspecialidadeMedica)
        );
    }

    protected void assertPersistedEspecialidadeMedicaToMatchUpdatableProperties(EspecialidadeMedica expectedEspecialidadeMedica) {
        assertEspecialidadeMedicaAllUpdatablePropertiesEquals(
            expectedEspecialidadeMedica,
            getPersistedEspecialidadeMedica(expectedEspecialidadeMedica)
        );
    }
}
