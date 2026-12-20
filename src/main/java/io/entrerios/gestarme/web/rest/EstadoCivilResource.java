package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.EstadoCivil;
import io.entrerios.gestarme.repository.EstadoCivilRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.EstadoCivil}.
 */
@RestController
@RequestMapping("/api/estado-civils")
@Transactional(rollbackFor = Exception.class)
public class EstadoCivilResource {

    private static final Logger LOG = LoggerFactory.getLogger(EstadoCivilResource.class);

    private static final String ENTITY_NAME = "estadoCivil";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final EstadoCivilRepository estadoCivilRepository;

    public EstadoCivilResource(EstadoCivilRepository estadoCivilRepository) {
        this.estadoCivilRepository = estadoCivilRepository;
    }

    /**
     * {@code POST  /estado-civils} : Create a new estadoCivil.
     *
     * @param estadoCivil the estadoCivil to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new estadoCivil, or with status {@code 400 (Bad Request)} if the estadoCivil already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<EstadoCivil> createEstadoCivil(@RequestBody EstadoCivil estadoCivil) throws URISyntaxException {
        LOG.debug("REST request to save EstadoCivil : {}", estadoCivil);
        if (estadoCivil.getId() != null) {
            throw new BadRequestAlertException("A new estadoCivil cannot already have an ID", ENTITY_NAME, "idexists");
        }
        estadoCivil = estadoCivilRepository.save(estadoCivil);
        return ResponseEntity.created(new URI("/api/estado-civils/" + estadoCivil.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, estadoCivil.getId().toString()))
            .body(estadoCivil);
    }

    /**
     * {@code PUT  /estado-civils/:id} : Updates an existing estadoCivil.
     *
     * @param id the id of the estadoCivil to save.
     * @param estadoCivil the estadoCivil to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated estadoCivil,
     * or with status {@code 400 (Bad Request)} if the estadoCivil is not valid,
     * or with status {@code 500 (Internal Server Error)} if the estadoCivil couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<EstadoCivil> updateEstadoCivil(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody EstadoCivil estadoCivil
    ) throws URISyntaxException {
        LOG.debug("REST request to update EstadoCivil : {}, {}", id, estadoCivil);
        if (estadoCivil.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, estadoCivil.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!estadoCivilRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        estadoCivil = estadoCivilRepository.save(estadoCivil);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, estadoCivil.getId().toString()))
            .body(estadoCivil);
    }

    /**
     * {@code PATCH  /estado-civils/:id} : Partial updates given fields of an existing estadoCivil, field will ignore if it is null
     *
     * @param id the id of the estadoCivil to save.
     * @param estadoCivil the estadoCivil to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated estadoCivil,
     * or with status {@code 400 (Bad Request)} if the estadoCivil is not valid,
     * or with status {@code 404 (Not Found)} if the estadoCivil is not found,
     * or with status {@code 500 (Internal Server Error)} if the estadoCivil couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<EstadoCivil> partialUpdateEstadoCivil(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody EstadoCivil estadoCivil
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update EstadoCivil : {}, {}", id, estadoCivil);
        if (estadoCivil.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, estadoCivil.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!estadoCivilRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<EstadoCivil> result = estadoCivilRepository
            .findById(estadoCivil.getId())
            .map(existingEstadoCivil -> {
                updateIfPresent(existingEstadoCivil::setNome, estadoCivil.getNome());
                updateIfPresent(existingEstadoCivil::setDescricao, estadoCivil.getDescricao());

                return existingEstadoCivil;
            })
            .map(estadoCivilRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, estadoCivil.getId().toString())
        );
    }

    /**
     * {@code GET  /estado-civils} : get all the Estado Civils.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Estado Civils in body.
     */
    @GetMapping("")
    public List<EstadoCivil> getAllEstadoCivils() {
        LOG.debug("REST request to get all EstadoCivils");
        return estadoCivilRepository.findAll();
    }

    /**
     * {@code GET  /estado-civils/:id} : get the "id" estadoCivil.
     *
     * @param id the id of the estadoCivil to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the estadoCivil, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<EstadoCivil> getEstadoCivil(@PathVariable("id") Long id) {
        LOG.debug("REST request to get EstadoCivil : {}", id);
        Optional<EstadoCivil> estadoCivil = estadoCivilRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(estadoCivil);
    }

    /**
     * {@code DELETE  /estado-civils/:id} : delete the "id" estadoCivil.
     *
     * @param id the id of the estadoCivil to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEstadoCivil(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete EstadoCivil : {}", id);
        estadoCivilRepository.deleteById(id);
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
