package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.UnidadeFederativa;
import io.entrerios.gestarme.repository.UnidadeFederativaRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.UnidadeFederativa}.
 */
@RestController
@RequestMapping("/api/unidade-federativas")
@Transactional(rollbackFor = Exception.class)
public class UnidadeFederativaResource {

    private static final Logger LOG = LoggerFactory.getLogger(UnidadeFederativaResource.class);

    private static final String ENTITY_NAME = "unidadeFederativa";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final UnidadeFederativaRepository unidadeFederativaRepository;

    public UnidadeFederativaResource(UnidadeFederativaRepository unidadeFederativaRepository) {
        this.unidadeFederativaRepository = unidadeFederativaRepository;
    }

    /**
     * {@code POST  /unidade-federativas} : Create a new unidadeFederativa.
     *
     * @param unidadeFederativa the unidadeFederativa to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new unidadeFederativa, or with status {@code 400 (Bad Request)} if the unidadeFederativa already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<UnidadeFederativa> createUnidadeFederativa(@RequestBody UnidadeFederativa unidadeFederativa)
        throws URISyntaxException {
        LOG.debug("REST request to save UnidadeFederativa : {}", unidadeFederativa);
        if (unidadeFederativa.getId() != null) {
            throw new BadRequestAlertException("A new unidadeFederativa cannot already have an ID", ENTITY_NAME, "idexists");
        }
        unidadeFederativa = unidadeFederativaRepository.save(unidadeFederativa);
        return ResponseEntity.created(new URI("/api/unidade-federativas/" + unidadeFederativa.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, unidadeFederativa.getId().toString()))
            .body(unidadeFederativa);
    }

    /**
     * {@code PUT  /unidade-federativas/:id} : Updates an existing unidadeFederativa.
     *
     * @param id the id of the unidadeFederativa to save.
     * @param unidadeFederativa the unidadeFederativa to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated unidadeFederativa,
     * or with status {@code 400 (Bad Request)} if the unidadeFederativa is not valid,
     * or with status {@code 500 (Internal Server Error)} if the unidadeFederativa couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<UnidadeFederativa> updateUnidadeFederativa(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody UnidadeFederativa unidadeFederativa
    ) throws URISyntaxException {
        LOG.debug("REST request to update UnidadeFederativa : {}, {}", id, unidadeFederativa);
        if (unidadeFederativa.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, unidadeFederativa.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!unidadeFederativaRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        unidadeFederativa = unidadeFederativaRepository.save(unidadeFederativa);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, unidadeFederativa.getId().toString()))
            .body(unidadeFederativa);
    }

    /**
     * {@code PATCH  /unidade-federativas/:id} : Partial updates given fields of an existing unidadeFederativa, field will ignore if it is null
     *
     * @param id the id of the unidadeFederativa to save.
     * @param unidadeFederativa the unidadeFederativa to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated unidadeFederativa,
     * or with status {@code 400 (Bad Request)} if the unidadeFederativa is not valid,
     * or with status {@code 404 (Not Found)} if the unidadeFederativa is not found,
     * or with status {@code 500 (Internal Server Error)} if the unidadeFederativa couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<UnidadeFederativa> partialUpdateUnidadeFederativa(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody UnidadeFederativa unidadeFederativa
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update UnidadeFederativa : {}, {}", id, unidadeFederativa);
        if (unidadeFederativa.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, unidadeFederativa.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!unidadeFederativaRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<UnidadeFederativa> result = unidadeFederativaRepository
            .findById(unidadeFederativa.getId())
            .map(existingUnidadeFederativa -> {
                updateIfPresent(existingUnidadeFederativa::setNome, unidadeFederativa.getNome());
                updateIfPresent(existingUnidadeFederativa::setDescricao, unidadeFederativa.getDescricao());

                return existingUnidadeFederativa;
            })
            .map(unidadeFederativaRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, unidadeFederativa.getId().toString())
        );
    }

    /**
     * {@code GET  /unidade-federativas} : get all the Unidade Federativas.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Unidade Federativas in body.
     */
    @GetMapping("")
    public List<UnidadeFederativa> getAllUnidadeFederativas() {
        LOG.debug("REST request to get all UnidadeFederativas");
        return unidadeFederativaRepository.findAll();
    }

    /**
     * {@code GET  /unidade-federativas/:id} : get the "id" unidadeFederativa.
     *
     * @param id the id of the unidadeFederativa to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the unidadeFederativa, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<UnidadeFederativa> getUnidadeFederativa(@PathVariable("id") Long id) {
        LOG.debug("REST request to get UnidadeFederativa : {}", id);
        Optional<UnidadeFederativa> unidadeFederativa = unidadeFederativaRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(unidadeFederativa);
    }

    /**
     * {@code DELETE  /unidade-federativas/:id} : delete the "id" unidadeFederativa.
     *
     * @param id the id of the unidadeFederativa to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUnidadeFederativa(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete UnidadeFederativa : {}", id);
        unidadeFederativaRepository.deleteById(id);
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
