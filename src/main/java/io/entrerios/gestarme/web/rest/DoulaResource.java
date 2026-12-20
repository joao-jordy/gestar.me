package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.Doula;
import io.entrerios.gestarme.repository.DoulaRepository;
import io.entrerios.gestarme.web.rest.errors.BadRequestAlertException;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.Doula}.
 */
@RestController
@RequestMapping("/api/doulas")
@Transactional(rollbackFor = Exception.class)
public class DoulaResource {

    private static final Logger LOG = LoggerFactory.getLogger(DoulaResource.class);

    private static final String ENTITY_NAME = "doula";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final DoulaRepository doulaRepository;

    public DoulaResource(DoulaRepository doulaRepository) {
        this.doulaRepository = doulaRepository;
    }

    /**
     * {@code POST  /doulas} : Create a new doula.
     *
     * @param doula the doula to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new doula, or with status {@code 400 (Bad Request)} if the doula already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Doula> createDoula(@RequestBody Doula doula) throws URISyntaxException {
        LOG.debug("REST request to save Doula : {}", doula);
        if (doula.getId() != null) {
            throw new BadRequestAlertException("A new doula cannot already have an ID", ENTITY_NAME, "idexists");
        }
        doula = doulaRepository.save(doula);
        return ResponseEntity.created(new URI("/api/doulas/" + doula.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, doula.getId().toString()))
            .body(doula);
    }

    /**
     * {@code PUT  /doulas/:id} : Updates an existing doula.
     *
     * @param id the id of the doula to save.
     * @param doula the doula to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated doula,
     * or with status {@code 400 (Bad Request)} if the doula is not valid,
     * or with status {@code 500 (Internal Server Error)} if the doula couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Doula> updateDoula(@PathVariable(value = "id", required = false) final Long id, @RequestBody Doula doula)
        throws URISyntaxException {
        LOG.debug("REST request to update Doula : {}, {}", id, doula);
        if (doula.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, doula.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!doulaRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        doula = doulaRepository.save(doula);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, doula.getId().toString()))
            .body(doula);
    }

    /**
     * {@code PATCH  /doulas/:id} : Partial updates given fields of an existing doula, field will ignore if it is null
     *
     * @param id the id of the doula to save.
     * @param doula the doula to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated doula,
     * or with status {@code 400 (Bad Request)} if the doula is not valid,
     * or with status {@code 404 (Not Found)} if the doula is not found,
     * or with status {@code 500 (Internal Server Error)} if the doula couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Doula> partialUpdateDoula(@PathVariable(value = "id", required = false) final Long id, @RequestBody Doula doula)
        throws URISyntaxException {
        LOG.debug("REST request to partially update Doula : {}, {}", id, doula);
        if (doula.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, doula.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!doulaRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Doula> result = doulaRepository
            .findById(doula.getId())
            .map(existingDoula -> {
                updateIfPresent(existingDoula::setNome, doula.getNome());
                updateIfPresent(existingDoula::setDescricao, doula.getDescricao());

                return existingDoula;
            })
            .map(doulaRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, doula.getId().toString())
        );
    }

    /**
     * {@code GET  /doulas} : get all the Doulas.
     *
     * @param filter the filter of the request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Doulas in body.
     */
    @GetMapping("")
    public List<Doula> getAllDoulas(@RequestParam(name = "filter", required = false) String filter) {
        if ("registrodeparto-is-null".equals(filter)) {
            LOG.debug("REST request to get all Doulas where registroDeParto is null");
            return StreamSupport.stream(doulaRepository.findAll().spliterator(), false)
                .filter(doula -> doula.getRegistroDeParto() == null)
                .toList();
        }
        LOG.debug("REST request to get all Doulas");
        return doulaRepository.findAll();
    }

    /**
     * {@code GET  /doulas/:id} : get the "id" doula.
     *
     * @param id the id of the doula to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the doula, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Doula> getDoula(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Doula : {}", id);
        Optional<Doula> doula = doulaRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(doula);
    }

    /**
     * {@code DELETE  /doulas/:id} : delete the "id" doula.
     *
     * @param id the id of the doula to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDoula(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Doula : {}", id);
        doulaRepository.deleteById(id);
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
