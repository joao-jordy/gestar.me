package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.SexoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.Sexo;
import io.entrerios.gestarme.repository.SexoRepository;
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
 * Integration tests for the {@link SexoResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class SexoResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRICAO = "AAAAAAAAAA";
    private static final String UPDATED_DESCRICAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/sexos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private SexoRepository sexoRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restSexoMockMvc;

    private Sexo sexo;

    private Sexo insertedSexo;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Sexo createEntity() {
        return new Sexo().nome(DEFAULT_NOME).descricao(DEFAULT_DESCRICAO);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Sexo createUpdatedEntity() {
        return new Sexo().nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);
    }

    @BeforeEach
    void initTest() {
        sexo = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedSexo != null) {
            sexoRepository.delete(insertedSexo);
            insertedSexo = null;
        }
    }

    @Test
    @Transactional
    void createSexo() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the Sexo
        var returnedSexo = om.readValue(
            restSexoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(sexo)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            Sexo.class
        );

        // Validate the Sexo in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertSexoUpdatableFieldsEquals(returnedSexo, getPersistedSexo(returnedSexo));

        insertedSexo = returnedSexo;
    }

    @Test
    @Transactional
    void createSexoWithExistingId() throws Exception {
        // Create the Sexo with an existing ID
        sexo.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restSexoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(sexo)))
            .andExpect(status().isBadRequest());

        // Validate the Sexo in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllSexos() throws Exception {
        // Initialize the database
        insertedSexo = sexoRepository.saveAndFlush(sexo);

        // Get all the sexoList
        restSexoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(sexo.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].descricao").value(hasItem(DEFAULT_DESCRICAO)));
    }

    @Test
    @Transactional
    void getSexo() throws Exception {
        // Initialize the database
        insertedSexo = sexoRepository.saveAndFlush(sexo);

        // Get the sexo
        restSexoMockMvc
            .perform(get(ENTITY_API_URL_ID, sexo.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(sexo.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.descricao").value(DEFAULT_DESCRICAO));
    }

    @Test
    @Transactional
    void getNonExistingSexo() throws Exception {
        // Get the sexo
        restSexoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingSexo() throws Exception {
        // Initialize the database
        insertedSexo = sexoRepository.saveAndFlush(sexo);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the sexo
        Sexo updatedSexo = sexoRepository.findById(sexo.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedSexo are not directly saved in db
        em.detach(updatedSexo);
        updatedSexo.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restSexoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedSexo.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedSexo))
            )
            .andExpect(status().isOk());

        // Validate the Sexo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedSexoToMatchAllProperties(updatedSexo);
    }

    @Test
    @Transactional
    void putNonExistingSexo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        sexo.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSexoMockMvc
            .perform(put(ENTITY_API_URL_ID, sexo.getId()).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(sexo)))
            .andExpect(status().isBadRequest());

        // Validate the Sexo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchSexo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        sexo.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSexoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(sexo))
            )
            .andExpect(status().isBadRequest());

        // Validate the Sexo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamSexo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        sexo.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSexoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(sexo)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Sexo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateSexoWithPatch() throws Exception {
        // Initialize the database
        insertedSexo = sexoRepository.saveAndFlush(sexo);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the sexo using partial update
        Sexo partialUpdatedSexo = new Sexo();
        partialUpdatedSexo.setId(sexo.getId());

        partialUpdatedSexo.descricao(UPDATED_DESCRICAO);

        restSexoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSexo.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSexo))
            )
            .andExpect(status().isOk());

        // Validate the Sexo in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSexoUpdatableFieldsEquals(createUpdateProxyForBean(partialUpdatedSexo, sexo), getPersistedSexo(sexo));
    }

    @Test
    @Transactional
    void fullUpdateSexoWithPatch() throws Exception {
        // Initialize the database
        insertedSexo = sexoRepository.saveAndFlush(sexo);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the sexo using partial update
        Sexo partialUpdatedSexo = new Sexo();
        partialUpdatedSexo.setId(sexo.getId());

        partialUpdatedSexo.nome(UPDATED_NOME).descricao(UPDATED_DESCRICAO);

        restSexoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSexo.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSexo))
            )
            .andExpect(status().isOk());

        // Validate the Sexo in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSexoUpdatableFieldsEquals(partialUpdatedSexo, getPersistedSexo(partialUpdatedSexo));
    }

    @Test
    @Transactional
    void patchNonExistingSexo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        sexo.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSexoMockMvc
            .perform(patch(ENTITY_API_URL_ID, sexo.getId()).contentType("application/merge-patch+json").content(om.writeValueAsBytes(sexo)))
            .andExpect(status().isBadRequest());

        // Validate the Sexo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchSexo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        sexo.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSexoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(sexo))
            )
            .andExpect(status().isBadRequest());

        // Validate the Sexo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamSexo() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        sexo.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSexoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(sexo)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Sexo in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteSexo() throws Exception {
        // Initialize the database
        insertedSexo = sexoRepository.saveAndFlush(sexo);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the sexo
        restSexoMockMvc
            .perform(delete(ENTITY_API_URL_ID, sexo.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return sexoRepository.count();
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

    protected Sexo getPersistedSexo(Sexo sexo) {
        return sexoRepository.findById(sexo.getId()).orElseThrow();
    }

    protected void assertPersistedSexoToMatchAllProperties(Sexo expectedSexo) {
        assertSexoAllPropertiesEquals(expectedSexo, getPersistedSexo(expectedSexo));
    }

    protected void assertPersistedSexoToMatchUpdatableProperties(Sexo expectedSexo) {
        assertSexoAllUpdatablePropertiesEquals(expectedSexo, getPersistedSexo(expectedSexo));
    }
}
