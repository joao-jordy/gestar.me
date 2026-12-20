package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.Ocupacao;
import io.entrerios.gestarme.repository.OcupacaoRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.Ocupacao}.
 */
@RestController
@RequestMapping("/api/ocupacaos")
@Transactional(rollbackFor = Exception.class)
public class OcupacaoResource {

    private static final Logger LOG = LoggerFactory.getLogger(OcupacaoResource.class);

    private static final String ENTITY_NAME = "ocupacao";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final OcupacaoRepository ocupacaoRepository;

    public OcupacaoResource(OcupacaoRepository ocupacaoRepository) {
        this.ocupacaoRepository = ocupacaoRepository;
    }

    /**
     * {@code POST  /ocupacaos} : Create a new ocupacao.
     *
     * @param ocupacao the ocupacao to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new ocupacao, or with status {@code 400 (Bad Request)} if the ocupacao already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Ocupacao> createOcupacao(@RequestBody Ocupacao ocupacao) throws URISyntaxException {
        LOG.debug("REST request to save Ocupacao : {}", ocupacao);
        if (ocupacao.getId() != null) {
            throw new BadRequestAlertException("A new ocupacao cannot already have an ID", ENTITY_NAME, "idexists");
        }
        ocupacao = ocupacaoRepository.save(ocupacao);
        return ResponseEntity.created(new URI("/api/ocupacaos/" + ocupacao.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, ocupacao.getId().toString()))
            .body(ocupacao);
    }

    /**
     * {@code PUT  /ocupacaos/:id} : Updates an existing ocupacao.
     *
     * @param id the id of the ocupacao to save.
     * @param ocupacao the ocupacao to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated ocupacao,
     * or with status {@code 400 (Bad Request)} if the ocupacao is not valid,
     * or with status {@code 500 (Internal Server Error)} if the ocupacao couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Ocupacao> updateOcupacao(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody Ocupacao ocupacao
    ) throws URISyntaxException {
        LOG.debug("REST request to update Ocupacao : {}, {}", id, ocupacao);
        if (ocupacao.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, ocupacao.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!ocupacaoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        ocupacao = ocupacaoRepository.save(ocupacao);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, ocupacao.getId().toString()))
            .body(ocupacao);
    }

    /**
     * {@code PATCH  /ocupacaos/:id} : Partial updates given fields of an existing ocupacao, field will ignore if it is null
     *
     * @param id the id of the ocupacao to save.
     * @param ocupacao the ocupacao to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated ocupacao,
     * or with status {@code 400 (Bad Request)} if the ocupacao is not valid,
     * or with status {@code 404 (Not Found)} if the ocupacao is not found,
     * or with status {@code 500 (Internal Server Error)} if the ocupacao couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Ocupacao> partialUpdateOcupacao(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody Ocupacao ocupacao
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update Ocupacao : {}, {}", id, ocupacao);
        if (ocupacao.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, ocupacao.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!ocupacaoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Ocupacao> result = ocupacaoRepository
            .findById(ocupacao.getId())
            .map(existingOcupacao -> {
                updateIfPresent(existingOcupacao::setNome, ocupacao.getNome());
                updateIfPresent(existingOcupacao::setDescricao, ocupacao.getDescricao());

                return existingOcupacao;
            })
            .map(ocupacaoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, ocupacao.getId().toString())
        );
    }

    /**
     * {@code GET  /ocupacaos} : get all the Ocupacaos.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Ocupacaos in body.
     */
    @GetMapping("")
    public List<Ocupacao> getAllOcupacaos() {
        LOG.debug("REST request to get all Ocupacaos");
        return ocupacaoRepository.findAll();
    }

    /**
     * {@code GET  /ocupacaos/:id} : get the "id" ocupacao.
     *
     * @param id the id of the ocupacao to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the ocupacao, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Ocupacao> getOcupacao(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Ocupacao : {}", id);
        Optional<Ocupacao> ocupacao = ocupacaoRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(ocupacao);
    }

    /**
     * {@code DELETE  /ocupacaos/:id} : delete the "id" ocupacao.
     *
     * @param id the id of the ocupacao to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOcupacao(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Ocupacao : {}", id);
        ocupacaoRepository.deleteById(id);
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
