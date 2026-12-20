package io.entrerios.gestarme.web.rest;

import static io.entrerios.gestarme.domain.GestanteAsserts.*;
import static io.entrerios.gestarme.web.rest.TestUtil.createUpdateProxyForBean;
import static io.entrerios.gestarme.web.rest.TestUtil.sameInstant;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import io.entrerios.gestarme.IntegrationTest;
import io.entrerios.gestarme.domain.Gestante;
import io.entrerios.gestarme.domain.Ocupacao;
import io.entrerios.gestarme.domain.Profissao;
import io.entrerios.gestarme.repository.GestanteRepository;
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
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.ObjectMapper;

/**
 * Integration tests for the {@link GestanteResource} REST controller.
 */
@IntegrationTest
@ExtendWith(MockitoExtension.class)
@AutoConfigureMockMvc
@WithMockUser
class GestanteResourceIT {

    private static final ZonedDateTime DEFAULT_DATA_DE_CADASTRO = ZonedDateTime.ofInstant(Instant.ofEpochMilli(0L), ZoneOffset.UTC);
    private static final ZonedDateTime UPDATED_DATA_DE_CADASTRO = ZonedDateTime.ofInstant(
        Instant.ofEpochMilli(1703508379146L),
        ZoneOffset.UTC
    );

    private static final String DEFAULT_NOME_COMPLETO = "AAAAAAAAAA";
    private static final String UPDATED_NOME_COMPLETO = "BBBBBBBBBB";

    private static final String DEFAULT_CPF = "AAAAAAAAAAA";
    private static final String UPDATED_CPF = "BBBBBBBBBBB";

    private static final String DEFAULT_RG = "AAAAAAAAAA";
    private static final String UPDATED_RG = "BBBBBBBBBB";

    private static final ZonedDateTime DEFAULT_DATA_DE_NASCIMENTO = ZonedDateTime.ofInstant(Instant.ofEpochMilli(0L), ZoneOffset.UTC);
    private static final ZonedDateTime UPDATED_DATA_DE_NASCIMENTO = ZonedDateTime.ofInstant(
        Instant.ofEpochMilli(1703508379146L),
        ZoneOffset.UTC
    );

    private static final String DEFAULT_EMAIL = "0@_m.5pp%";
    private static final String UPDATED_EMAIL = "F0a#@lLi.ZFszcc";

    private static final String DEFAULT_CELULAR = "AAAAAAAAAAA";
    private static final String UPDATED_CELULAR = "BBBBBBBBBBB";

    private static final String DEFAULT_TELEFONE_FIXO = "AAAAAAAAAA";
    private static final String UPDATED_TELEFONE_FIXO = "BBBBBBBBBB";

    private static final String DEFAULT_LOGRADOURO = "AAAAAAAAAA";
    private static final String UPDATED_LOGRADOURO = "BBBBBBBBBB";

    private static final String DEFAULT_NUMERO = "AAAAAAAAAA";
    private static final String UPDATED_NUMERO = "BBBBBBBBBB";

    private static final String DEFAULT_COMPLEMENTO = "AAAAAAAAAA";
    private static final String UPDATED_COMPLEMENTO = "BBBBBBBBBB";

    private static final String DEFAULT_BAIRRO = "AAAAAAAAAA";
    private static final String UPDATED_BAIRRO = "BBBBBBBBBB";

    private static final String DEFAULT_CEP = "AAAAAAAA";
    private static final String UPDATED_CEP = "BBBBBBBB";

    private static final String DEFAULT_CIDADE = "AAAAAAAAAA";
    private static final String UPDATED_CIDADE = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/gestantes";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private GestanteRepository gestanteRepository;

    @Mock
    private GestanteRepository gestanteRepositoryMock;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restGestanteMockMvc;

    private Gestante gestante;

    private Gestante insertedGestante;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Gestante createEntity(EntityManager em) {
        Gestante gestante = new Gestante()
            .dataDeCadastro(DEFAULT_DATA_DE_CADASTRO)
            .nomeCompleto(DEFAULT_NOME_COMPLETO)
            .cpf(DEFAULT_CPF)
            .rg(DEFAULT_RG)
            .dataDeNascimento(DEFAULT_DATA_DE_NASCIMENTO)
            .email(DEFAULT_EMAIL)
            .celular(DEFAULT_CELULAR)
            .telefoneFixo(DEFAULT_TELEFONE_FIXO)
            .logradouro(DEFAULT_LOGRADOURO)
            .numero(DEFAULT_NUMERO)
            .complemento(DEFAULT_COMPLEMENTO)
            .bairro(DEFAULT_BAIRRO)
            .cep(DEFAULT_CEP)
            .cidade(DEFAULT_CIDADE);
        // Add required entity
        Profissao profissao;
        if (TestUtil.findAll(em, Profissao.class).isEmpty()) {
            profissao = ProfissaoResourceIT.createEntity();
            em.persist(profissao);
            em.flush();
        } else {
            profissao = TestUtil.findAll(em, Profissao.class).getFirst();
        }
        gestante.setProfissao(profissao);
        // Add required entity
        Ocupacao ocupacao;
        if (TestUtil.findAll(em, Ocupacao.class).isEmpty()) {
            ocupacao = OcupacaoResourceIT.createEntity();
            em.persist(ocupacao);
            em.flush();
        } else {
            ocupacao = TestUtil.findAll(em, Ocupacao.class).getFirst();
        }
        gestante.setOcupacao(ocupacao);
        return gestante;
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Gestante createUpdatedEntity(EntityManager em) {
        Gestante updatedGestante = new Gestante()
            .dataDeCadastro(UPDATED_DATA_DE_CADASTRO)
            .nomeCompleto(UPDATED_NOME_COMPLETO)
            .cpf(UPDATED_CPF)
            .rg(UPDATED_RG)
            .dataDeNascimento(UPDATED_DATA_DE_NASCIMENTO)
            .email(UPDATED_EMAIL)
            .celular(UPDATED_CELULAR)
            .telefoneFixo(UPDATED_TELEFONE_FIXO)
            .logradouro(UPDATED_LOGRADOURO)
            .numero(UPDATED_NUMERO)
            .complemento(UPDATED_COMPLEMENTO)
            .bairro(UPDATED_BAIRRO)
            .cep(UPDATED_CEP)
            .cidade(UPDATED_CIDADE);
        // Add required entity
        Profissao profissao;
        if (TestUtil.findAll(em, Profissao.class).isEmpty()) {
            profissao = ProfissaoResourceIT.createUpdatedEntity();
            em.persist(profissao);
            em.flush();
        } else {
            profissao = TestUtil.findAll(em, Profissao.class).getFirst();
        }
        updatedGestante.setProfissao(profissao);
        // Add required entity
        Ocupacao ocupacao;
        if (TestUtil.findAll(em, Ocupacao.class).isEmpty()) {
            ocupacao = OcupacaoResourceIT.createUpdatedEntity();
            em.persist(ocupacao);
            em.flush();
        } else {
            ocupacao = TestUtil.findAll(em, Ocupacao.class).getFirst();
        }
        updatedGestante.setOcupacao(ocupacao);
        return updatedGestante;
    }

    @BeforeEach
    void initTest() {
        gestante = createEntity(em);
    }

    @AfterEach
    void cleanup() {
        if (insertedGestante != null) {
            gestanteRepository.delete(insertedGestante);
            insertedGestante = null;
        }
    }

    @Test
    @Transactional
    void createGestante() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the Gestante
        var returnedGestante = om.readValue(
            restGestanteMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            Gestante.class
        );

        // Validate the Gestante in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertGestanteUpdatableFieldsEquals(returnedGestante, getPersistedGestante(returnedGestante));

        insertedGestante = returnedGestante;
    }

    @Test
    @Transactional
    void createGestanteWithExistingId() throws Exception {
        // Create the Gestante with an existing ID
        gestante.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restGestanteMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante)))
            .andExpect(status().isBadRequest());

        // Validate the Gestante in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkNomeCompletoIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        gestante.setNomeCompleto(null);

        // Create the Gestante, which fails.

        restGestanteMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkCpfIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        gestante.setCpf(null);

        // Create the Gestante, which fails.

        restGestanteMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkRgIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        gestante.setRg(null);

        // Create the Gestante, which fails.

        restGestanteMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkDataDeNascimentoIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        gestante.setDataDeNascimento(null);

        // Create the Gestante, which fails.

        restGestanteMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkEmailIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        gestante.setEmail(null);

        // Create the Gestante, which fails.

        restGestanteMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkCelularIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        gestante.setCelular(null);

        // Create the Gestante, which fails.

        restGestanteMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkCepIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        gestante.setCep(null);

        // Create the Gestante, which fails.

        restGestanteMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkCidadeIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        gestante.setCidade(null);

        // Create the Gestante, which fails.

        restGestanteMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllGestantes() throws Exception {
        // Initialize the database
        insertedGestante = gestanteRepository.saveAndFlush(gestante);

        // Get all the gestanteList
        restGestanteMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(gestante.getId().intValue())))
            .andExpect(jsonPath("$.[*].dataDeCadastro").value(hasItem(sameInstant(DEFAULT_DATA_DE_CADASTRO))))
            .andExpect(jsonPath("$.[*].nomeCompleto").value(hasItem(DEFAULT_NOME_COMPLETO)))
            .andExpect(jsonPath("$.[*].cpf").value(hasItem(DEFAULT_CPF)))
            .andExpect(jsonPath("$.[*].rg").value(hasItem(DEFAULT_RG)))
            .andExpect(jsonPath("$.[*].dataDeNascimento").value(hasItem(sameInstant(DEFAULT_DATA_DE_NASCIMENTO))))
            .andExpect(jsonPath("$.[*].email").value(hasItem(DEFAULT_EMAIL)))
            .andExpect(jsonPath("$.[*].celular").value(hasItem(DEFAULT_CELULAR)))
            .andExpect(jsonPath("$.[*].telefoneFixo").value(hasItem(DEFAULT_TELEFONE_FIXO)))
            .andExpect(jsonPath("$.[*].logradouro").value(hasItem(DEFAULT_LOGRADOURO)))
            .andExpect(jsonPath("$.[*].numero").value(hasItem(DEFAULT_NUMERO)))
            .andExpect(jsonPath("$.[*].complemento").value(hasItem(DEFAULT_COMPLEMENTO)))
            .andExpect(jsonPath("$.[*].bairro").value(hasItem(DEFAULT_BAIRRO)))
            .andExpect(jsonPath("$.[*].cep").value(hasItem(DEFAULT_CEP)))
            .andExpect(jsonPath("$.[*].cidade").value(hasItem(DEFAULT_CIDADE)));
    }

    @SuppressWarnings({ "unchecked" })
    void getAllGestantesWithEagerRelationshipsIsEnabled() throws Exception {
        when(gestanteRepositoryMock.findAllWithEagerRelationships(any())).thenReturn(new PageImpl(new ArrayList<>()));

        restGestanteMockMvc.perform(get(ENTITY_API_URL + "?eagerload=true")).andExpect(status().isOk());

        verify(gestanteRepositoryMock, times(1)).findAllWithEagerRelationships(any());
    }

    @SuppressWarnings({ "unchecked" })
    void getAllGestantesWithEagerRelationshipsIsNotEnabled() throws Exception {
        when(gestanteRepositoryMock.findAllWithEagerRelationships(any())).thenReturn(new PageImpl(new ArrayList<>()));

        restGestanteMockMvc.perform(get(ENTITY_API_URL + "?eagerload=false")).andExpect(status().isOk());
        verify(gestanteRepositoryMock, times(1)).findAll(any(Pageable.class));
    }

    @Test
    @Transactional
    void getGestante() throws Exception {
        // Initialize the database
        insertedGestante = gestanteRepository.saveAndFlush(gestante);

        // Get the gestante
        restGestanteMockMvc
            .perform(get(ENTITY_API_URL_ID, gestante.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(gestante.getId().intValue()))
            .andExpect(jsonPath("$.dataDeCadastro").value(sameInstant(DEFAULT_DATA_DE_CADASTRO)))
            .andExpect(jsonPath("$.nomeCompleto").value(DEFAULT_NOME_COMPLETO))
            .andExpect(jsonPath("$.cpf").value(DEFAULT_CPF))
            .andExpect(jsonPath("$.rg").value(DEFAULT_RG))
            .andExpect(jsonPath("$.dataDeNascimento").value(sameInstant(DEFAULT_DATA_DE_NASCIMENTO)))
            .andExpect(jsonPath("$.email").value(DEFAULT_EMAIL))
            .andExpect(jsonPath("$.celular").value(DEFAULT_CELULAR))
            .andExpect(jsonPath("$.telefoneFixo").value(DEFAULT_TELEFONE_FIXO))
            .andExpect(jsonPath("$.logradouro").value(DEFAULT_LOGRADOURO))
            .andExpect(jsonPath("$.numero").value(DEFAULT_NUMERO))
            .andExpect(jsonPath("$.complemento").value(DEFAULT_COMPLEMENTO))
            .andExpect(jsonPath("$.bairro").value(DEFAULT_BAIRRO))
            .andExpect(jsonPath("$.cep").value(DEFAULT_CEP))
            .andExpect(jsonPath("$.cidade").value(DEFAULT_CIDADE));
    }

    @Test
    @Transactional
    void getNonExistingGestante() throws Exception {
        // Get the gestante
        restGestanteMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingGestante() throws Exception {
        // Initialize the database
        insertedGestante = gestanteRepository.saveAndFlush(gestante);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the gestante
        Gestante updatedGestante = gestanteRepository.findById(gestante.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedGestante are not directly saved in db
        em.detach(updatedGestante);
        updatedGestante
            .dataDeCadastro(UPDATED_DATA_DE_CADASTRO)
            .nomeCompleto(UPDATED_NOME_COMPLETO)
            .cpf(UPDATED_CPF)
            .rg(UPDATED_RG)
            .dataDeNascimento(UPDATED_DATA_DE_NASCIMENTO)
            .email(UPDATED_EMAIL)
            .celular(UPDATED_CELULAR)
            .telefoneFixo(UPDATED_TELEFONE_FIXO)
            .logradouro(UPDATED_LOGRADOURO)
            .numero(UPDATED_NUMERO)
            .complemento(UPDATED_COMPLEMENTO)
            .bairro(UPDATED_BAIRRO)
            .cep(UPDATED_CEP)
            .cidade(UPDATED_CIDADE);

        restGestanteMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedGestante.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedGestante))
            )
            .andExpect(status().isOk());

        // Validate the Gestante in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedGestanteToMatchAllProperties(updatedGestante);
    }

    @Test
    @Transactional
    void putNonExistingGestante() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestante.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restGestanteMockMvc
            .perform(
                put(ENTITY_API_URL_ID, gestante.getId()).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante))
            )
            .andExpect(status().isBadRequest());

        // Validate the Gestante in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchGestante() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestante.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGestanteMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(gestante))
            )
            .andExpect(status().isBadRequest());

        // Validate the Gestante in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamGestante() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestante.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGestanteMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(gestante)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Gestante in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateGestanteWithPatch() throws Exception {
        // Initialize the database
        insertedGestante = gestanteRepository.saveAndFlush(gestante);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the gestante using partial update
        Gestante partialUpdatedGestante = new Gestante();
        partialUpdatedGestante.setId(gestante.getId());

        partialUpdatedGestante
            .nomeCompleto(UPDATED_NOME_COMPLETO)
            .dataDeNascimento(UPDATED_DATA_DE_NASCIMENTO)
            .telefoneFixo(UPDATED_TELEFONE_FIXO)
            .complemento(UPDATED_COMPLEMENTO)
            .bairro(UPDATED_BAIRRO)
            .cep(UPDATED_CEP);

        restGestanteMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedGestante.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedGestante))
            )
            .andExpect(status().isOk());

        // Validate the Gestante in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertGestanteUpdatableFieldsEquals(createUpdateProxyForBean(partialUpdatedGestante, gestante), getPersistedGestante(gestante));
    }

    @Test
    @Transactional
    void fullUpdateGestanteWithPatch() throws Exception {
        // Initialize the database
        insertedGestante = gestanteRepository.saveAndFlush(gestante);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the gestante using partial update
        Gestante partialUpdatedGestante = new Gestante();
        partialUpdatedGestante.setId(gestante.getId());

        partialUpdatedGestante
            .dataDeCadastro(UPDATED_DATA_DE_CADASTRO)
            .nomeCompleto(UPDATED_NOME_COMPLETO)
            .cpf(UPDATED_CPF)
            .rg(UPDATED_RG)
            .dataDeNascimento(UPDATED_DATA_DE_NASCIMENTO)
            .email(UPDATED_EMAIL)
            .celular(UPDATED_CELULAR)
            .telefoneFixo(UPDATED_TELEFONE_FIXO)
            .logradouro(UPDATED_LOGRADOURO)
            .numero(UPDATED_NUMERO)
            .complemento(UPDATED_COMPLEMENTO)
            .bairro(UPDATED_BAIRRO)
            .cep(UPDATED_CEP)
            .cidade(UPDATED_CIDADE);

        restGestanteMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedGestante.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedGestante))
            )
            .andExpect(status().isOk());

        // Validate the Gestante in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertGestanteUpdatableFieldsEquals(partialUpdatedGestante, getPersistedGestante(partialUpdatedGestante));
    }

    @Test
    @Transactional
    void patchNonExistingGestante() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestante.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restGestanteMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, gestante.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(gestante))
            )
            .andExpect(status().isBadRequest());

        // Validate the Gestante in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchGestante() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestante.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGestanteMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(gestante))
            )
            .andExpect(status().isBadRequest());

        // Validate the Gestante in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamGestante() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        gestante.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restGestanteMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(gestante)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Gestante in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteGestante() throws Exception {
        // Initialize the database
        insertedGestante = gestanteRepository.saveAndFlush(gestante);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the gestante
        restGestanteMockMvc
            .perform(delete(ENTITY_API_URL_ID, gestante.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return gestanteRepository.count();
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

    protected Gestante getPersistedGestante(Gestante gestante) {
        return gestanteRepository.findById(gestante.getId()).orElseThrow();
    }

    protected void assertPersistedGestanteToMatchAllProperties(Gestante expectedGestante) {
        assertGestanteAllPropertiesEquals(expectedGestante, getPersistedGestante(expectedGestante));
    }

    protected void assertPersistedGestanteToMatchUpdatableProperties(Gestante expectedGestante) {
        assertGestanteAllUpdatablePropertiesEquals(expectedGestante, getPersistedGestante(expectedGestante));
    }
}
