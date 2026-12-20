package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.IntercorrenciaDaGestacao;
import io.entrerios.gestarme.repository.IntercorrenciaDaGestacaoRepository;
import io.entrerios.gestarme.web.rest.errors.BadRequestAlertException;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.function.Consumer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link io.entrerios.gestarme.domain.IntercorrenciaDaGestacao}.
 */
@RestController
@RequestMapping("/api/intercorrencia-da-gestacaos")
@Transactional(rollbackFor = Exception.class)
public class IntercorrenciaDaGestacaoResource {

    private static final Logger LOG = LoggerFactory.getLogger(IntercorrenciaDaGestacaoResource.class);

    private static final String ENTITY_NAME = "intercorrenciaDaGestacao";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final IntercorrenciaDaGestacaoRepository intercorrenciaDaGestacaoRepository;

    public IntercorrenciaDaGestacaoResource(IntercorrenciaDaGestacaoRepository intercorrenciaDaGestacaoRepository) {
        this.intercorrenciaDaGestacaoRepository = intercorrenciaDaGestacaoRepository;
    }

    /**
     * {@code POST  /intercorrencia-da-gestacaos} : Create a new intercorrenciaDaGestacao.
     *
     * @param intercorrenciaDaGestacao the intercorrenciaDaGestacao to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new intercorrenciaDaGestacao, or with status {@code 400 (Bad Request)} if the intercorrenciaDaGestacao already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<IntercorrenciaDaGestacao> createIntercorrenciaDaGestacao(
        @RequestBody IntercorrenciaDaGestacao intercorrenciaDaGestacao
    ) throws URISyntaxException {
        LOG.debug("REST request to save IntercorrenciaDaGestacao : {}", intercorrenciaDaGestacao);
        if (intercorrenciaDaGestacao.getId() != null) {
            throw new BadRequestAlertException("A new intercorrenciaDaGestacao cannot already have an ID", ENTITY_NAME, "idexists");
        }
        intercorrenciaDaGestacao = intercorrenciaDaGestacaoRepository.save(intercorrenciaDaGestacao);
        return ResponseEntity.created(new URI("/api/intercorrencia-da-gestacaos/" + intercorrenciaDaGestacao.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, intercorrenciaDaGestacao.getId().toString()))
            .body(intercorrenciaDaGestacao);
    }

    /**
     * {@code PUT  /intercorrencia-da-gestacaos/:id} : Updates an existing intercorrenciaDaGestacao.
     *
     * @param id the id of the intercorrenciaDaGestacao to save.
     * @param intercorrenciaDaGestacao the intercorrenciaDaGestacao to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated intercorrenciaDaGestacao,
     * or with status {@code 400 (Bad Request)} if the intercorrenciaDaGestacao is not valid,
     * or with status {@code 500 (Internal Server Error)} if the intercorrenciaDaGestacao couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<IntercorrenciaDaGestacao> updateIntercorrenciaDaGestacao(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody IntercorrenciaDaGestacao intercorrenciaDaGestacao
    ) throws URISyntaxException {
        LOG.debug("REST request to update IntercorrenciaDaGestacao : {}, {}", id, intercorrenciaDaGestacao);
        if (intercorrenciaDaGestacao.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, intercorrenciaDaGestacao.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!intercorrenciaDaGestacaoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        intercorrenciaDaGestacao = intercorrenciaDaGestacaoRepository.save(intercorrenciaDaGestacao);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, intercorrenciaDaGestacao.getId().toString()))
            .body(intercorrenciaDaGestacao);
    }

    /**
     * {@code PATCH  /intercorrencia-da-gestacaos/:id} : Partial updates given fields of an existing intercorrenciaDaGestacao, field will ignore if it is null
     *
     * @param id the id of the intercorrenciaDaGestacao to save.
     * @param intercorrenciaDaGestacao the intercorrenciaDaGestacao to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated intercorrenciaDaGestacao,
     * or with status {@code 400 (Bad Request)} if the intercorrenciaDaGestacao is not valid,
     * or with status {@code 404 (Not Found)} if the intercorrenciaDaGestacao is not found,
     * or with status {@code 500 (Internal Server Error)} if the intercorrenciaDaGestacao couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<IntercorrenciaDaGestacao> partialUpdateIntercorrenciaDaGestacao(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody IntercorrenciaDaGestacao intercorrenciaDaGestacao
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update IntercorrenciaDaGestacao : {}, {}", id, intercorrenciaDaGestacao);
        if (intercorrenciaDaGestacao.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, intercorrenciaDaGestacao.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!intercorrenciaDaGestacaoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<IntercorrenciaDaGestacao> result = intercorrenciaDaGestacaoRepository
            .findById(intercorrenciaDaGestacao.getId())
            .map(existingIntercorrenciaDaGestacao -> {
                updateIfPresent(existingIntercorrenciaDaGestacao::setNome, intercorrenciaDaGestacao.getNome());
                updateIfPresent(existingIntercorrenciaDaGestacao::setDescricao, intercorrenciaDaGestacao.getDescricao());

                return existingIntercorrenciaDaGestacao;
            })
            .map(intercorrenciaDaGestacaoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, intercorrenciaDaGestacao.getId().toString())
        );
    }

    /**
     * {@code GET  /intercorrencia-da-gestacaos} : get all the Intercorrencia Da Gestacaos.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Intercorrencia Da Gestacaos in body.
     */
    @GetMapping("")
    public List<IntercorrenciaDaGestacao> getAllIntercorrenciaDaGestacaos() {
        LOG.debug("REST request to get all IntercorrenciaDaGestacaos");
        return intercorrenciaDaGestacaoRepository.findAll();
    }

    /**
     * {@code GET  /intercorrencia-da-gestacaos/:id} : get the "id" intercorrenciaDaGestacao.
     *
     * @param id the id of the intercorrenciaDaGestacao to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the intercorrenciaDaGestacao, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<IntercorrenciaDaGestacao> getIntercorrenciaDaGestacao(@PathVariable("id") Long id) {
        LOG.debug("REST request to get IntercorrenciaDaGestacao : {}", id);
        Optional<IntercorrenciaDaGestacao> intercorrenciaDaGestacao = intercorrenciaDaGestacaoRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(intercorrenciaDaGestacao);
    }

    /**
     * {@code DELETE  /intercorrencia-da-gestacaos/:id} : delete the "id" intercorrenciaDaGestacao.
     *
     * @param id the id of the intercorrenciaDaGestacao to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIntercorrenciaDaGestacao(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete IntercorrenciaDaGestacao : {}", id);
        intercorrenciaDaGestacaoRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, true, ENTITY_NAME, id.toString()))
            .build();
    }

    private <T> void updateIfPresent(Consumer<T> setter, T value) {
        if (value != null) {
            setter.accept(value);
        }
    }
}
