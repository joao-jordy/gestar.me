package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.BebeAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.Bebe;
import io.entrerios.gestarme.domain.Gestacao;
import io.entrerios.gestarme.domain.Gestante;
import io.entrerios.gestarme.repository.BebeRepository;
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
 * Integration tests for the {@link BebeResource} REST controller.
 */
@IntegrationTest
@ExtendWith(MockitoExtension.class)
@AutoConfigureMockMvc
@WithMockUser
class BebeResourceIT {

    private static final String DEFAULT_NOME = "AAAAAAAAAA";
    private static final String UPDATED_NOME = "BBBBBBBBBB";

    private static final Float DEFAULT_IDADE_GESTACIONAL_EM_SEMANAS = 1F;
    private static final Float UPDATED_IDADE_GESTACIONAL_EM_SEMANAS = 2F;

    private static final Float DEFAULT_PESO_EM_GRAMAS = 1F;
    private static final Float UPDATED_PESO_EM_GRAMAS = 2F;

    private static final Float DEFAULT_ALTURA_EM_CENTIMETROS = 1F;
    private static final Float UPDATED_ALTURA_EM_CENTIMETROS = 2F;

    private static final Float DEFAULT_INTERVALO_CLAMPEAMENTO_EM_MINUTOS = 1F;
    private static final Float UPDATED_INTERVALO_CLAMPEAMENTO_EM_MINUTOS = 2F;

    private static final String DEFAULT_APGAR = "AAAAAAAAAA";
    private static final String UPDATED_APGAR = "BBBBBBBBBB";

    private static final Integer DEFAULT_CAPURRO_EM_SEMANAS = 1;
    private static final Integer UPDATED_CAPURRO_EM_SEMANAS = 2;

    private static final String DEFAULT_OBSERVACAO = "AAAAAAAAAA";
    private static final String UPDATED_OBSERVACAO = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/bebes";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private BebeRepository bebeRepository;

    @Mock
    private BebeRepository bebeRepositoryMock;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restBebeMockMvc;

    private Bebe bebe;

    private Bebe insertedBebe;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Bebe createEntity(EntityManager em) {
        Bebe bebe = new Bebe()
            .nome(DEFAULT_NOME)
            .idadeGestacionalEmSemanas(DEFAULT_IDADE_GESTACIONAL_EM_SEMANAS)
            .pesoEmGramas(DEFAULT_PESO_EM_GRAMAS)
            .alturaEmCentimetros(DEFAULT_ALTURA_EM_CENTIMETROS)
            .intervaloClampeamentoEmMinutos(DEFAULT_INTERVALO_CLAMPEAMENTO_EM_MINUTOS)
            .apgar(DEFAULT_APGAR)
            .capurroEmSemanas(DEFAULT_CAPURRO_EM_SEMANAS)
            .observacao(DEFAULT_OBSERVACAO);
        // Add required entity
        Gestante gestante;
        if (TestUtil.findAll(em, Gestante.class).isEmpty()) {
            gestante = GestanteResourceIT.createEntity(em);
            em.persist(gestante);
            em.flush();
        } else {
            gestante = TestUtil.findAll(em, Gestante.class).getFirst();
        }
        bebe.setGestante(gestante);
        // Add required entity
        Gestacao gestacao;
        if (TestUtil.findAll(em, Gestacao.class).isEmpty()) {
            gestacao = GestacaoResourceIT.createEntity(em);
            em.persist(gestacao);
            em.flush();
        } else {
            gestacao = TestUtil.findAll(em, Gestacao.class).getFirst();
        }
        bebe.setGestacao(gestacao);
        return bebe;
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Bebe createUpdatedEntity(EntityManager em) {
        Bebe updatedBebe = new Bebe()
            .nome(UPDATED_NOME)
            .idadeGestacionalEmSemanas(UPDATED_IDADE_GESTACIONAL_EM_SEMANAS)
            .pesoEmGramas(UPDATED_PESO_EM_GRAMAS)
            .alturaEmCentimetros(UPDATED_ALTURA_EM_CENTIMETROS)
            .intervaloClampeamentoEmMinutos(UPDATED_INTERVALO_CLAMPEAMENTO_EM_MINUTOS)
            .apgar(UPDATED_APGAR)
            .capurroEmSemanas(UPDATED_CAPURRO_EM_SEMANAS)
            .observacao(UPDATED_OBSERVACAO);
        // Add required entity
        Gestante gestante;
        if (TestUtil.findAll(em, Gestante.class).isEmpty()) {
            gestante = GestanteResourceIT.createUpdatedEntity(em);
            em.persist(gestante);
            em.flush();
        } else {
            gestante = TestUtil.findAll(em, Gestante.class).getFirst();
        }
        updatedBebe.setGestante(gestante);
        // Add required entity
        Gestacao gestacao;
        if (TestUtil.findAll(em, Gestacao.class).isEmpty()) {
            gestacao = GestacaoResourceIT.createUpdatedEntity(em);
            em.persist(gestacao);
            em.flush();
        } else {
            gestacao = TestUtil.findAll(em, Gestacao.class).getFirst();
        }
        updatedBebe.setGestacao(gestacao);
        return updatedBebe;
    }

    @BeforeEach
    void initTest() {
        bebe = createEntity(em);
    }

    @AfterEach
    void cleanup() {
        if (insertedBebe != null) {
            bebeRepository.delete(insertedBebe);
            insertedBebe = null;
        }
    }

    @Test
    @Transactional
    void createBebe() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the Bebe
        var returnedBebe = om.readValue(
            restBebeMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(bebe)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            Bebe.class
        );

        // Validate the Bebe in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertBebeUpdatableFieldsEquals(returnedBebe, getPersistedBebe(returnedBebe));

        insertedBebe = returnedBebe;
    }

    @Test
    @Transactional
    void createBebeWithExistingId() throws Exception {
        // Create the Bebe with an existing ID
        bebe.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restBebeMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(bebe)))
            .andExpect(status().isBadRequest());

        // Validate the Bebe in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllBebes() throws Exception {
        // Initialize the database
        insertedBebe = bebeRepository.saveAndFlush(bebe);

        // Get all the bebeList
        restBebeMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(bebe.getId().intValue())))
            .andExpect(jsonPath("$.[*].nome").value(hasItem(DEFAULT_NOME)))
            .andExpect(jsonPath("$.[*].idadeGestacionalEmSemanas").value(hasItem(DEFAULT_IDADE_GESTACIONAL_EM_SEMANAS.doubleValue())))
            .andExpect(jsonPath("$.[*].pesoEmGramas").value(hasItem(DEFAULT_PESO_EM_GRAMAS.doubleValue())))
            .andExpect(jsonPath("$.[*].alturaEmCentimetros").value(hasItem(DEFAULT_ALTURA_EM_CENTIMETROS.doubleValue())))
            .andExpect(
                jsonPath("$.[*].intervaloClampeamentoEmMinutos").value(hasItem(DEFAULT_INTERVALO_CLAMPEAMENTO_EM_MINUTOS.doubleValue()))
            )
            .andExpect(jsonPath("$.[*].apgar").value(hasItem(DEFAULT_APGAR)))
            .andExpect(jsonPath("$.[*].capurroEmSemanas").value(hasItem(DEFAULT_CAPURRO_EM_SEMANAS)))
            .andExpect(jsonPath("$.[*].observacao").value(hasItem(DEFAULT_OBSERVACAO)));
    }

    @SuppressWarnings({ "unchecked" })
    void getAllBebesWithEagerRelationshipsIsEnabled() throws Exception {
        when(bebeRepositoryMock.findAllWithEagerRelationships()).thenReturn(new ArrayList<>());

        restBebeMockMvc.perform(get(ENTITY_API_URL + "?eagerload=true")).andExpect(status().isOk());

        verify(bebeRepositoryMock, times(1)).findAllWithEagerRelationships();
    }

    @SuppressWarnings({ "unchecked" })
    void getAllBebesWithEagerRelationshipsIsNotEnabled() throws Exception {
        when(bebeRepositoryMock.findAllWithEagerRelationships()).thenReturn(new ArrayList<>());

        restBebeMockMvc.perform(get(ENTITY_API_URL + "?eagerload=false")).andExpect(status().isOk());
        verify(bebeRepositoryMock, times(1)).findAll(any(Pageable.class));
    }

    @Test
    @Transactional
    void getBebe() throws Exception {
        // Initialize the database
        insertedBebe = bebeRepository.saveAndFlush(bebe);

        // Get the bebe
        restBebeMockMvc
            .perform(get(ENTITY_API_URL_ID, bebe.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(bebe.getId().intValue()))
            .andExpect(jsonPath("$.nome").value(DEFAULT_NOME))
            .andExpect(jsonPath("$.idadeGestacionalEmSemanas").value(DEFAULT_IDADE_GESTACIONAL_EM_SEMANAS.doubleValue()))
            .andExpect(jsonPath("$.pesoEmGramas").value(DEFAULT_PESO_EM_GRAMAS.doubleValue()))
            .andExpect(jsonPath("$.alturaEmCentimetros").value(DEFAULT_ALTURA_EM_CENTIMETROS.doubleValue()))
            .andExpect(jsonPath("$.intervaloClampeamentoEmMinutos").value(DEFAULT_INTERVALO_CLAMPEAMENTO_EM_MINUTOS.doubleValue()))
            .andExpect(jsonPath("$.apgar").value(DEFAULT_APGAR))
            .andExpect(jsonPath("$.capurroEmSemanas").value(DEFAULT_CAPURRO_EM_SEMANAS))
            .andExpect(jsonPath("$.observacao").value(DEFAULT_OBSERVACAO));
    }

    @Test
    @Transactional
    void getNonExistingBebe() throws Exception {
        // Get the bebe
        restBebeMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingBebe() throws Exception {
        // Initialize the database
        insertedBebe = bebeRepository.saveAndFlush(bebe);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the bebe
        Bebe updatedBebe = bebeRepository.findById(bebe.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedBebe are not directly saved in db
        em.detach(updatedBebe);
        updatedBebe
            .nome(UPDATED_NOME)
            .idadeGestacionalEmSemanas(UPDATED_IDADE_GESTACIONAL_EM_SEMANAS)
            .pesoEmGramas(UPDATED_PESO_EM_GRAMAS)
            .alturaEmCentimetros(UPDATED_ALTURA_EM_CENTIMETROS)
            .intervaloClampeamentoEmMinutos(UPDATED_INTERVALO_CLAMPEAMENTO_EM_MINUTOS)
            .apgar(UPDATED_APGAR)
            .capurroEmSemanas(UPDATED_CAPURRO_EM_SEMANAS)
            .observacao(UPDATED_OBSERVACAO);

        restBebeMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedBebe.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedBebe))
            )
            .andExpect(status().isOk());

        // Validate the Bebe in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedBebeToMatchAllProperties(updatedBebe);
    }

    @Test
    @Transactional
    void putNonExistingBebe() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        bebe.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restBebeMockMvc
            .perform(put(ENTITY_API_URL_ID, bebe.getId()).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(bebe)))
            .andExpect(status().isBadRequest());

        // Validate the Bebe in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchBebe() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        bebe.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restBebeMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(bebe))
            )
            .andExpect(status().isBadRequest());

        // Validate the Bebe in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamBebe() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        bebe.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restBebeMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(bebe)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Bebe in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateBebeWithPatch() throws Exception {
        // Initialize the database
        insertedBebe = bebeRepository.saveAndFlush(bebe);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the bebe using partial update
        Bebe partialUpdatedBebe = new Bebe();
        partialUpdatedBebe.setId(bebe.getId());

        partialUpdatedBebe
            .nome(UPDATED_NOME)
            .idadeGestacionalEmSemanas(UPDATED_IDADE_GESTACIONAL_EM_SEMANAS)
            .pesoEmGramas(UPDATED_PESO_EM_GRAMAS)
            .alturaEmCentimetros(UPDATED_ALTURA_EM_CENTIMETROS)
            .apgar(UPDATED_APGAR)
            .capurroEmSemanas(UPDATED_CAPURRO_EM_SEMANAS)
            .observacao(UPDATED_OBSERVACAO);

        restBebeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedBebe.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedBebe))
            )
            .andExpect(status().isOk());

        // Validate the Bebe in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertBebeUpdatableFieldsEquals(createUpdateProxyForBean(partialUpdatedBebe, bebe), getPersistedBebe(bebe));
    }

    @Test
    @Transactional
    void fullUpdateBebeWithPatch() throws Exception {
        // Initialize the database
        insertedBebe = bebeRepository.saveAndFlush(bebe);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the bebe using partial update
        Bebe partialUpdatedBebe = new Bebe();
        partialUpdatedBebe.setId(bebe.getId());

        partialUpdatedBebe
            .nome(UPDATED_NOME)
            .idadeGestacionalEmSemanas(UPDATED_IDADE_GESTACIONAL_EM_SEMANAS)
            .pesoEmGramas(UPDATED_PESO_EM_GRAMAS)
            .alturaEmCentimetros(UPDATED_ALTURA_EM_CENTIMETROS)
            .intervaloClampeamentoEmMinutos(UPDATED_INTERVALO_CLAMPEAMENTO_EM_MINUTOS)
            .apgar(UPDATED_APGAR)
            .capurroEmSemanas(UPDATED_CAPURRO_EM_SEMANAS)
            .observacao(UPDATED_OBSERVACAO);

        restBebeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedBebe.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedBebe))
            )
            .andExpect(status().isOk());

        // Validate the Bebe in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertBebeUpdatableFieldsEquals(partialUpdatedBebe, getPersistedBebe(partialUpdatedBebe));
    }

    @Test
    @Transactional
    void patchNonExistingBebe() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        bebe.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restBebeMockMvc
            .perform(patch(ENTITY_API_URL_ID, bebe.getId()).contentType("application/merge-patch+json").content(om.writeValueAsBytes(bebe)))
            .andExpect(status().isBadRequest());

        // Validate the Bebe in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchBebe() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        bebe.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restBebeMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(bebe))
            )
            .andExpect(status().isBadRequest());

        // Validate the Bebe in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamBebe() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        bebe.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restBebeMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(bebe)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Bebe in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteBebe() throws Exception {
        // Initialize the database
        insertedBebe = bebeRepository.saveAndFlush(bebe);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the bebe
        restBebeMockMvc
            .perform(delete(ENTITY_API_URL_ID, bebe.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return bebeRepository.count();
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

    protected Bebe getPersistedBebe(Bebe bebe) {
        return bebeRepository.findById(bebe.getId()).orElseThrow();
    }

    protected void assertPersistedBebeToMatchAllProperties(Bebe expectedBebe) {
        assertBebeAllPropertiesEquals(expectedBebe, getPersistedBebe(expectedBebe));
    }

    protected void assertPersistedBebeToMatchUpdatableProperties(Bebe expectedBebe) {
        assertBebeAllUpdatablePropertiesEquals(expectedBebe, getPersistedBebe(expectedBebe));
    }
}
