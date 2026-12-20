package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.GrauDeParentesco;
import io.entrerios.gestarme.repository.GrauDeParentescoRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.GrauDeParentesco}.
 */
@RestController
@RequestMapping("/api/grau-de-parentescos")
@Transactional(rollbackFor = Exception.class)
public class GrauDeParentescoResource {

    private static final Logger LOG = LoggerFactory.getLogger(GrauDeParentescoResource.class);

    private static final String ENTITY_NAME = "grauDeParentesco";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final GrauDeParentescoRepository grauDeParentescoRepository;

    public GrauDeParentescoResource(GrauDeParentescoRepository grauDeParentescoRepository) {
        this.grauDeParentescoRepository = grauDeParentescoRepository;
    }

    /**
     * {@code POST  /grau-de-parentescos} : Create a new grauDeParentesco.
     *
     * @param grauDeParentesco the grauDeParentesco to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new grauDeParentesco, or with status {@code 400 (Bad Request)} if the grauDeParentesco already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<GrauDeParentesco> createGrauDeParentesco(@RequestBody GrauDeParentesco grauDeParentesco)
        throws URISyntaxException {
        LOG.debug("REST request to save GrauDeParentesco : {}", grauDeParentesco);
        if (grauDeParentesco.getId() != null) {
            throw new BadRequestAlertException("A new grauDeParentesco cannot already have an ID", ENTITY_NAME, "idexists");
        }
        grauDeParentesco = grauDeParentescoRepository.save(grauDeParentesco);
        return ResponseEntity.created(new URI("/api/grau-de-parentescos/" + grauDeParentesco.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, grauDeParentesco.getId().toString()))
            .body(grauDeParentesco);
    }

    /**
     * {@code PUT  /grau-de-parentescos/:id} : Updates an existing grauDeParentesco.
     *
     * @param id the id of the grauDeParentesco to save.
     * @param grauDeParentesco the grauDeParentesco to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated grauDeParentesco,
     * or with status {@code 400 (Bad Request)} if the grauDeParentesco is not valid,
     * or with status {@code 500 (Internal Server Error)} if the grauDeParentesco couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<GrauDeParentesco> updateGrauDeParentesco(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody GrauDeParentesco grauDeParentesco
    ) throws URISyntaxException {
        LOG.debug("REST request to update GrauDeParentesco : {}, {}", id, grauDeParentesco);
        if (grauDeParentesco.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, grauDeParentesco.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!grauDeParentescoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        grauDeParentesco = grauDeParentescoRepository.save(grauDeParentesco);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, grauDeParentesco.getId().toString()))
            .body(grauDeParentesco);
    }

    /**
     * {@code PATCH  /grau-de-parentescos/:id} : Partial updates given fields of an existing grauDeParentesco, field will ignore if it is null
     *
     * @param id the id of the grauDeParentesco to save.
     * @param grauDeParentesco the grauDeParentesco to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated grauDeParentesco,
     * or with status {@code 400 (Bad Request)} if the grauDeParentesco is not valid,
     * or with status {@code 404 (Not Found)} if the grauDeParentesco is not found,
     * or with status {@code 500 (Internal Server Error)} if the grauDeParentesco couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<GrauDeParentesco> partialUpdateGrauDeParentesco(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody GrauDeParentesco grauDeParentesco
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update GrauDeParentesco : {}, {}", id, grauDeParentesco);
        if (grauDeParentesco.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, grauDeParentesco.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!grauDeParentescoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<GrauDeParentesco> result = grauDeParentescoRepository
            .findById(grauDeParentesco.getId())
            .map(existingGrauDeParentesco -> {
                updateIfPresent(existingGrauDeParentesco::setNome, grauDeParentesco.getNome());
                updateIfPresent(existingGrauDeParentesco::setDescricao, grauDeParentesco.getDescricao());

                return existingGrauDeParentesco;
            })
            .map(grauDeParentescoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, grauDeParentesco.getId().toString())
        );
    }

    /**
     * {@code GET  /grau-de-parentescos} : get all the Grau De Parentescos.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Grau De Parentescos in body.
     */
    @GetMapping("")
    public List<GrauDeParentesco> getAllGrauDeParentescos() {
        LOG.debug("REST request to get all GrauDeParentescos");
        return grauDeParentescoRepository.findAll();
    }

    /**
     * {@code GET  /grau-de-parentescos/:id} : get the "id" grauDeParentesco.
     *
     * @param id the id of the grauDeParentesco to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the grauDeParentesco, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<GrauDeParentesco> getGrauDeParentesco(@PathVariable("id") Long id) {
        LOG.debug("REST request to get GrauDeParentesco : {}", id);
        Optional<GrauDeParentesco> grauDeParentesco = grauDeParentescoRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(grauDeParentesco);
    }

    /**
     * {@code DELETE  /grau-de-parentescos/:id} : delete the "id" grauDeParentesco.
     *
     * @param id the id of the grauDeParentesco to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGrauDeParentesco(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete GrauDeParentesco : {}", id);
        grauDeParentescoRepository.deleteById(id);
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
