package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.Gestacao;
import io.entrerios.gestarme.repository.GestacaoRepository;
import io.entrerios.gestarme.web.rest.errors.BadRequestAlertException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.function.Consumer;
import java.util.stream.StreamSupport;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link io.entrerios.gestarme.domain.Gestacao}.
 */
@RestController
@RequestMapping("/api/gestacaos")
@Transactional(rollbackFor = Exception.class)
public class GestacaoResource {

    private static final Logger LOG = LoggerFactory.getLogger(GestacaoResource.class);

    private static final String ENTITY_NAME = "gestacao";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final GestacaoRepository gestacaoRepository;

    public GestacaoResource(GestacaoRepository gestacaoRepository) {
        this.gestacaoRepository = gestacaoRepository;
    }

    /**
     * {@code POST  /gestacaos} : Create a new gestacao.
     *
     * @param gestacao the gestacao to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new gestacao, or with status {@code 400 (Bad Request)} if the gestacao already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Gestacao> createGestacao(@Valid @RequestBody Gestacao gestacao) throws URISyntaxException {
        LOG.debug("REST request to save Gestacao : {}", gestacao);
        if (gestacao.getId() != null) {
            throw new BadRequestAlertException("A new gestacao cannot already have an ID", ENTITY_NAME, "idexists");
        }
        gestacao = gestacaoRepository.save(gestacao);
        return ResponseEntity.created(new URI("/api/gestacaos/" + gestacao.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, gestacao.getId().toString()))
            .body(gestacao);
    }

    /**
     * {@code PUT  /gestacaos/:id} : Updates an existing gestacao.
     *
     * @param id the id of the gestacao to save.
     * @param gestacao the gestacao to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated gestacao,
     * or with status {@code 400 (Bad Request)} if the gestacao is not valid,
     * or with status {@code 500 (Internal Server Error)} if the gestacao couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Gestacao> updateGestacao(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody Gestacao gestacao
    ) throws URISyntaxException {
        LOG.debug("REST request to update Gestacao : {}, {}", id, gestacao);
        if (gestacao.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, gestacao.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!gestacaoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        gestacao = gestacaoRepository.save(gestacao);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, gestacao.getId().toString()))
            .body(gestacao);
    }

    /**
     * {@code PATCH  /gestacaos/:id} : Partial updates given fields of an existing gestacao, field will ignore if it is null
     *
     * @param id the id of the gestacao to save.
     * @param gestacao the gestacao to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated gestacao,
     * or with status {@code 400 (Bad Request)} if the gestacao is not valid,
     * or with status {@code 404 (Not Found)} if the gestacao is not found,
     * or with status {@code 500 (Internal Server Error)} if the gestacao couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Gestacao> partialUpdateGestacao(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody Gestacao gestacao
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update Gestacao : {}, {}", id, gestacao);
        if (gestacao.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, gestacao.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!gestacaoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Gestacao> result = gestacaoRepository
            .findById(gestacao.getId())
            .map(existingGestacao -> {
                updateIfPresent(existingGestacao::setDataUltimaMenstruacao, gestacao.getDataUltimaMenstruacao());
                updateIfPresent(existingGestacao::setDataDePartoProvavel, gestacao.getDataDePartoProvavel());
                updateIfPresent(existingGestacao::setDataDePartoUltrassom, gestacao.getDataDePartoUltrassom());
                updateIfPresent(existingGestacao::setObservacao, gestacao.getObservacao());

                return existingGestacao;
            })
            .map(gestacaoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, gestacao.getId().toString())
        );
    }

    /**
     * {@code GET  /gestacaos} : get all the Gestacaos.
     *
     * @param eagerload flag to eager load entities from relationships (This is applicable for many-to-many).
     * @param filter the filter of the request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Gestacaos in body.
     */
    @GetMapping("")
    public List<Gestacao> getAllGestacaos(
        @RequestParam(name = "filter", required = false) String filter,
        @RequestParam(name = "eagerload", required = false, defaultValue = "true") boolean eagerload
    ) {
        if ("avaliacaodagestacao-is-null".equals(filter)) {
            LOG.debug("REST request to get all Gestacaos where avaliacaoDaGestacao is null");
            return StreamSupport.stream(gestacaoRepository.findAll().spliterator(), false)
                .filter(gestacao -> gestacao.getAvaliacaoDaGestacao() == null)
                .toList();
        }

        if ("bebe-is-null".equals(filter)) {
            LOG.debug("REST request to get all Gestacaos where bebe is null");
            return StreamSupport.stream(gestacaoRepository.findAll().spliterator(), false)
                .filter(gestacao -> gestacao.getBebe() == null)
                .toList();
        }
        LOG.debug("REST request to get all Gestacaos");
        if (eagerload) {
            return gestacaoRepository.findAllWithEagerRelationships();
        } else {
            return gestacaoRepository.findAll();
        }
    }

    /**
     * {@code GET  /gestacaos/:id} : get the "id" gestacao.
     *
     * @param id the id of the gestacao to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the gestacao, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Gestacao> getGestacao(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Gestacao : {}", id);
        Optional<Gestacao> gestacao = gestacaoRepository.findOneWithEagerRelationships(id);
        return ResponseUtil.wrapOrNotFound(gestacao);
    }

    /**
     * {@code DELETE  /gestacaos/:id} : delete the "id" gestacao.
     *
     * @param id the id of the gestacao to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGestacao(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Gestacao : {}", id);
        gestacaoRepository.deleteById(id);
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
