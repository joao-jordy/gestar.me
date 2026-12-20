package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.RegistroDePartoAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static io.entrerios.gestarme.web.rest.TestUtil.sameInstant;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.Bebe;
import io.entrerios.gestarme.domain.RegistroDeParto;
import io.entrerios.gestarme.repository.RegistroDePartoRepository;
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
 * Integration tests for the {@link RegistroDePartoResource} REST controller.
 */
@IntegrationTest
@ExtendWith(MockitoExtension.class)
@AutoConfigureMockMvc
@WithMockUser
class RegistroDePartoResourceIT {

    private static final ZonedDateTime DEFAULT_DATA_DO_PARTO = ZonedDateTime.ofInstant(Instant.ofEpochMilli(0L), ZoneOffset.UTC);
    private static final ZonedDateTime UPDATED_DATA_DO_PARTO = ZonedDateTime.ofInstant(
        Instant.ofEpochMilli(1703508379146L),
        ZoneOffset.UTC
    );

    private static final Float DEFAULT_DURACAO_EM_HORAS = 1F;
    private static final Float UPDATED_DURACAO_EM_HORAS = 2F;

    private static final String DEFAULT_OBSERVACAO = "AAAAAAAAAA";
    private static final String UPDATED_OBSERVACAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/registro-de-partos";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private RegistroDePartoRepository registroDePartoRepository;

    @Mock
    private RegistroDePartoRepository registroDePartoRepositoryMock;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restRegistroDePartoMockMvc;

    private RegistroDeParto registroDeParto;

    private RegistroDeParto insertedRegistroDeParto;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static RegistroDeParto createEntity(EntityManager em) {
        RegistroDeParto registroDeParto = new RegistroDeParto()
            .dataDoParto(DEFAULT_DATA_DO_PARTO)
            .duracaoEmHoras(DEFAULT_DURACAO_EM_HORAS)
            .observacao(DEFAULT_OBSERVACAO);
        // Add required entity
        Bebe bebe;
        if (TestUtil.findAll(em, Bebe.class).isEmpty()) {
            bebe = BebeResourceIT.createEntity(em);
            em.persist(bebe);
            em.flush();
        } else {
            bebe = TestUtil.findAll(em, Bebe.class).getFirst();
        }
        registroDeParto.setBebe(bebe);
        return registroDeParto;
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static RegistroDeParto createUpdatedEntity(EntityManager em) {
        RegistroDeParto updatedRegistroDeParto = new RegistroDeParto()
            .dataDoParto(UPDATED_DATA_DO_PARTO)
            .duracaoEmHoras(UPDATED_DURACAO_EM_HORAS)
            .observacao(UPDATED_OBSERVACAO);
        // Add required entity
        Bebe bebe;
        if (TestUtil.findAll(em, Bebe.class).isEmpty()) {
            bebe = BebeResourceIT.createUpdatedEntity(em);
            em.persist(bebe);
            em.flush();
        } else {
            bebe = TestUtil.findAll(em, Bebe.class).getFirst();
        }
        updatedRegistroDeParto.setBebe(bebe);
        return updatedRegistroDeParto;
    }

    @BeforeEach
    void initTest() {
        registroDeParto = createEntity(em);
    }

    @AfterEach
    void cleanup() {
        if (insertedRegistroDeParto != null) {
            registroDePartoRepository.delete(insertedRegistroDeParto);
            insertedRegistroDeParto = null;
        }
    }

    @Test
    @Transactional
    void createRegistroDeParto() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the RegistroDeParto
        var returnedRegistroDeParto = om.readValue(
            restRegistroDePartoMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(registroDeParto)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            RegistroDeParto.class
        );

        // Validate the RegistroDeParto in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertRegistroDePartoUpdatableFieldsEquals(returnedRegistroDeParto, getPersistedRegistroDeParto(returnedRegistroDeParto));

        insertedRegistroDeParto = returnedRegistroDeParto;
    }

    @Test
    @Transactional
    void createRegistroDePartoWithExistingId() throws Exception {
        // Create the RegistroDeParto with an existing ID
        registroDeParto.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restRegistroDePartoMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(registroDeParto)))
            .andExpect(status().isBadRequest());

        // Validate the RegistroDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllRegistroDePartos() throws Exception {
        // Initialize the database
        insertedRegistroDeParto = registroDePartoRepository.saveAndFlush(registroDeParto);

        // Get all the registroDePartoList
        restRegistroDePartoMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(registroDeParto.getId().intValue())))
            .andExpect(jsonPath("$.[*].dataDoParto").value(hasItem(sameInstant(DEFAULT_DATA_DO_PARTO))))
            .andExpect(jsonPath("$.[*].duracaoEmHoras").value(hasItem(DEFAULT_DURACAO_EM_HORAS.doubleValue())))
            .andExpect(jsonPath("$.[*].observacao").value(hasItem(DEFAULT_OBSERVACAO)));
    }

    @SuppressWarnings({ "unchecked" })
    void getAllRegistroDePartosWithEagerRelationshipsIsEnabled() throws Exception {
        when(registroDePartoRepositoryMock.findAllWithEagerRelationships()).thenReturn(new ArrayList<>());

        restRegistroDePartoMockMvc.perform(get(ENTITY_API_URL + "?eagerload=true")).andExpect(status().isOk());

        verify(registroDePartoRepositoryMock, times(1)).findAllWithEagerRelationships();
    }

    @SuppressWarnings({ "unchecked" })
    void getAllRegistroDePartosWithEagerRelationshipsIsNotEnabled() throws Exception {
        when(registroDePartoRepositoryMock.findAllWithEagerRelationships()).thenReturn(new ArrayList<>());

        restRegistroDePartoMockMvc.perform(get(ENTITY_API_URL + "?eagerload=false")).andExpect(status().isOk());
        verify(registroDePartoRepositoryMock, times(1)).findAll(any(Pageable.class));
    }

    @Test
    @Transactional
    void getRegistroDeParto() throws Exception {
        // Initialize the database
        insertedRegistroDeParto = registroDePartoRepository.saveAndFlush(registroDeParto);

        // Get the registroDeParto
        restRegistroDePartoMockMvc
            .perform(get(ENTITY_API_URL_ID, registroDeParto.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(registroDeParto.getId().intValue()))
            .andExpect(jsonPath("$.dataDoParto").value(sameInstant(DEFAULT_DATA_DO_PARTO)))
            .andExpect(jsonPath("$.duracaoEmHoras").value(DEFAULT_DURACAO_EM_HORAS.doubleValue()))
            .andExpect(jsonPath("$.observacao").value(DEFAULT_OBSERVACAO));
    }

    @Test
    @Transactional
    void getNonExistingRegistroDeParto() throws Exception {
        // Get the registroDeParto
        restRegistroDePartoMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingRegistroDeParto() throws Exception {
        // Initialize the database
        insertedRegistroDeParto = registroDePartoRepository.saveAndFlush(registroDeParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the registroDeParto
        RegistroDeParto updatedRegistroDeParto = registroDePartoRepository.findById(registroDeParto.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedRegistroDeParto are not directly saved in db
        em.detach(updatedRegistroDeParto);
        updatedRegistroDeParto.dataDoParto(UPDATED_DATA_DO_PARTO).duracaoEmHoras(UPDATED_DURACAO_EM_HORAS).observacao(UPDATED_OBSERVACAO);

        restRegistroDePartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedRegistroDeParto.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedRegistroDeParto))
            )
            .andExpect(status().isOk());

        // Validate the RegistroDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedRegistroDePartoToMatchAllProperties(updatedRegistroDeParto);
    }

    @Test
    @Transactional
    void putNonExistingRegistroDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        registroDeParto.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restRegistroDePartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, registroDeParto.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(registroDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the RegistroDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchRegistroDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        registroDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restRegistroDePartoMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(registroDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the RegistroDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamRegistroDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        registroDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restRegistroDePartoMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(registroDeParto)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the RegistroDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateRegistroDePartoWithPatch() throws Exception {
        // Initialize the database
        insertedRegistroDeParto = registroDePartoRepository.saveAndFlush(registroDeParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the registroDeParto using partial update
        RegistroDeParto partialUpdatedRegistroDeParto = new RegistroDeParto();
        partialUpdatedRegistroDeParto.setId(registroDeParto.getId());

        partialUpdatedRegistroDeParto
            .dataDoParto(UPDATED_DATA_DO_PARTO)
            .duracaoEmHoras(UPDATED_DURACAO_EM_HORAS)
            .observacao(UPDATED_OBSERVACAO);

        restRegistroDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedRegistroDeParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedRegistroDeParto))
            )
            .andExpect(status().isOk());

        // Validate the RegistroDeParto in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertRegistroDePartoUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedRegistroDeParto, registroDeParto),
            getPersistedRegistroDeParto(registroDeParto)
        );
    }

    @Test
    @Transactional
    void fullUpdateRegistroDePartoWithPatch() throws Exception {
        // Initialize the database
        insertedRegistroDeParto = registroDePartoRepository.saveAndFlush(registroDeParto);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the registroDeParto using partial update
        RegistroDeParto partialUpdatedRegistroDeParto = new RegistroDeParto();
        partialUpdatedRegistroDeParto.setId(registroDeParto.getId());

        partialUpdatedRegistroDeParto
            .dataDoParto(UPDATED_DATA_DO_PARTO)
            .duracaoEmHoras(UPDATED_DURACAO_EM_HORAS)
            .observacao(UPDATED_OBSERVACAO);

        restRegistroDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedRegistroDeParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedRegistroDeParto))
            )
            .andExpect(status().isOk());

        // Validate the RegistroDeParto in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertRegistroDePartoUpdatableFieldsEquals(
            partialUpdatedRegistroDeParto,
            getPersistedRegistroDeParto(partialUpdatedRegistroDeParto)
        );
    }

    @Test
    @Transactional
    void patchNonExistingRegistroDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        registroDeParto.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restRegistroDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, registroDeParto.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(registroDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the RegistroDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchRegistroDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        registroDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restRegistroDePartoMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(registroDeParto))
            )
            .andExpect(status().isBadRequest());

        // Validate the RegistroDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamRegistroDeParto() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        registroDeParto.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restRegistroDePartoMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(registroDeParto)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the RegistroDeParto in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteRegistroDeParto() throws Exception {
        // Initialize the database
        insertedRegistroDeParto = registroDePartoRepository.saveAndFlush(registroDeParto);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the registroDeParto
        restRegistroDePartoMockMvc
            .perform(delete(ENTITY_API_URL_ID, registroDeParto.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return registroDePartoRepository.count();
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

    protected RegistroDeParto getPersistedRegistroDeParto(RegistroDeParto registroDeParto) {
        return registroDePartoRepository.findById(registroDeParto.getId()).orElseThrow();
    }

    protected void assertPersistedRegistroDePartoToMatchAllProperties(RegistroDeParto expectedRegistroDeParto) {
        assertRegistroDePartoAllPropertiesEquals(expectedRegistroDeParto, getPersistedRegistroDeParto(expectedRegistroDeParto));
    }

    protected void assertPersistedRegistroDePartoToMatchUpdatableProperties(RegistroDeParto expectedRegistroDeParto) {
        assertRegistroDePartoAllUpdatablePropertiesEquals(expectedRegistroDeParto, getPersistedRegistroDeParto(expectedRegistroDeParto));
    }
}
