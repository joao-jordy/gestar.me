package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.Bebe;
import io.entrerios.gestarme.repository.BebeRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.Bebe}.
 */
@RestController
@RequestMapping("/api/bebes")
@Transactional(rollbackFor = Exception.class)
public class BebeResource {

    private static final Logger LOG = LoggerFactory.getLogger(BebeResource.class);

    private static final String ENTITY_NAME = "bebe";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final BebeRepository bebeRepository;

    public BebeResource(BebeRepository bebeRepository) {
        this.bebeRepository = bebeRepository;
    }

    /**
     * {@code POST  /bebes} : Create a new bebe.
     *
     * @param bebe the bebe to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new bebe, or with status {@code 400 (Bad Request)} if the bebe already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Bebe> createBebe(@Valid @RequestBody Bebe bebe) throws URISyntaxException {
        LOG.debug("REST request to save Bebe : {}", bebe);
        if (bebe.getId() != null) {
            throw new BadRequestAlertException("A new bebe cannot already have an ID", ENTITY_NAME, "idexists");
        }
        bebe = bebeRepository.save(bebe);
        return ResponseEntity.created(new URI("/api/bebes/" + bebe.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, bebe.getId().toString()))
            .body(bebe);
    }

    /**
     * {@code PUT  /bebes/:id} : Updates an existing bebe.
     *
     * @param id the id of the bebe to save.
     * @param bebe the bebe to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated bebe,
     * or with status {@code 400 (Bad Request)} if the bebe is not valid,
     * or with status {@code 500 (Internal Server Error)} if the bebe couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Bebe> updateBebe(@PathVariable(value = "id", required = false) final Long id, @Valid @RequestBody Bebe bebe)
        throws URISyntaxException {
        LOG.debug("REST request to update Bebe : {}, {}", id, bebe);
        if (bebe.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, bebe.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!bebeRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        bebe = bebeRepository.save(bebe);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, bebe.getId().toString()))
            .body(bebe);
    }

    /**
     * {@code PATCH  /bebes/:id} : Partial updates given fields of an existing bebe, field will ignore if it is null
     *
     * @param id the id of the bebe to save.
     * @param bebe the bebe to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated bebe,
     * or with status {@code 400 (Bad Request)} if the bebe is not valid,
     * or with status {@code 404 (Not Found)} if the bebe is not found,
     * or with status {@code 500 (Internal Server Error)} if the bebe couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Bebe> partialUpdateBebe(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody Bebe bebe
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update Bebe : {}, {}", id, bebe);
        if (bebe.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, bebe.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!bebeRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Bebe> result = bebeRepository
            .findById(bebe.getId())
            .map(existingBebe -> {
                updateIfPresent(existingBebe::setNome, bebe.getNome());
                updateIfPresent(existingBebe::setIdadeGestacionalEmSemanas, bebe.getIdadeGestacionalEmSemanas());
                updateIfPresent(existingBebe::setPesoEmGramas, bebe.getPesoEmGramas());
                updateIfPresent(existingBebe::setAlturaEmCentimetros, bebe.getAlturaEmCentimetros());
                updateIfPresent(existingBebe::setIntervaloClampeamentoEmMinutos, bebe.getIntervaloClampeamentoEmMinutos());
                updateIfPresent(existingBebe::setApgar, bebe.getApgar());
                updateIfPresent(existingBebe::setCapurroEmSemanas, bebe.getCapurroEmSemanas());
                updateIfPresent(existingBebe::setObservacao, bebe.getObservacao());

                return existingBebe;
            })
            .map(bebeRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, bebe.getId().toString())
        );
    }

    /**
     * {@code GET  /bebes} : get all the Bebes.
     *
     * @param eagerload flag to eager load entities from relationships (This is applicable for many-to-many).
     * @param filter the filter of the request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Bebes in body.
     */
    @GetMapping("")
    public List<Bebe> getAllBebes(
        @RequestParam(name = "filter", required = false) String filter,
        @RequestParam(name = "eagerload", required = false, defaultValue = "true") boolean eagerload
    ) {
        if ("registrodeparto-is-null".equals(filter)) {
            LOG.debug("REST request to get all Bebes where registroDeParto is null");
            return StreamSupport.stream(bebeRepository.findAll().spliterator(), false)
                .filter(bebe -> bebe.getRegistroDeParto() == null)
                .toList();
        }
        LOG.debug("REST request to get all Bebes");
        if (eagerload) {
            return bebeRepository.findAllWithEagerRelationships();
        } else {
            return bebeRepository.findAll();
        }
    }

    /**
     * {@code GET  /bebes/:id} : get the "id" bebe.
     *
     * @param id the id of the bebe to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the bebe, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Bebe> getBebe(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Bebe : {}", id);
        Optional<Bebe> bebe = bebeRepository.findOneWithEagerRelationships(id);
        return ResponseUtil.wrapOrNotFound(bebe);
    }

    /**
     * {@code DELETE  /bebes/:id} : delete the "id" bebe.
     *
     * @param id the id of the bebe to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBebe(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Bebe : {}", id);
        bebeRepository.deleteById(id);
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
