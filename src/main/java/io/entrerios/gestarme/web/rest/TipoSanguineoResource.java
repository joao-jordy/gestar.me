package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.TipoSanguineo;
import io.entrerios.gestarme.repository.TipoSanguineoRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.TipoSanguineo}.
 */
@RestController
@RequestMapping("/api/tipo-sanguineos")
@Transactional(rollbackFor = Exception.class)
public class TipoSanguineoResource {

    private static final Logger LOG = LoggerFactory.getLogger(TipoSanguineoResource.class);

    private static final String ENTITY_NAME = "tipoSanguineo";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final TipoSanguineoRepository tipoSanguineoRepository;

    public TipoSanguineoResource(TipoSanguineoRepository tipoSanguineoRepository) {
        this.tipoSanguineoRepository = tipoSanguineoRepository;
    }

    /**
     * {@code POST  /tipo-sanguineos} : Create a new tipoSanguineo.
     *
     * @param tipoSanguineo the tipoSanguineo to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new tipoSanguineo, or with status {@code 400 (Bad Request)} if the tipoSanguineo already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<TipoSanguineo> createTipoSanguineo(@RequestBody TipoSanguineo tipoSanguineo) throws URISyntaxException {
        LOG.debug("REST request to save TipoSanguineo : {}", tipoSanguineo);
        if (tipoSanguineo.getId() != null) {
            throw new BadRequestAlertException("A new tipoSanguineo cannot already have an ID", ENTITY_NAME, "idexists");
        }
        tipoSanguineo = tipoSanguineoRepository.save(tipoSanguineo);
        return ResponseEntity.created(new URI("/api/tipo-sanguineos/" + tipoSanguineo.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, tipoSanguineo.getId().toString()))
            .body(tipoSanguineo);
    }

    /**
     * {@code PUT  /tipo-sanguineos/:id} : Updates an existing tipoSanguineo.
     *
     * @param id the id of the tipoSanguineo to save.
     * @param tipoSanguineo the tipoSanguineo to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated tipoSanguineo,
     * or with status {@code 400 (Bad Request)} if the tipoSanguineo is not valid,
     * or with status {@code 500 (Internal Server Error)} if the tipoSanguineo couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<TipoSanguineo> updateTipoSanguineo(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody TipoSanguineo tipoSanguineo
    ) throws URISyntaxException {
        LOG.debug("REST request to update TipoSanguineo : {}, {}", id, tipoSanguineo);
        if (tipoSanguineo.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, tipoSanguineo.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!tipoSanguineoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        tipoSanguineo = tipoSanguineoRepository.save(tipoSanguineo);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, tipoSanguineo.getId().toString()))
            .body(tipoSanguineo);
    }

    /**
     * {@code PATCH  /tipo-sanguineos/:id} : Partial updates given fields of an existing tipoSanguineo, field will ignore if it is null
     *
     * @param id the id of the tipoSanguineo to save.
     * @param tipoSanguineo the tipoSanguineo to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated tipoSanguineo,
     * or with status {@code 400 (Bad Request)} if the tipoSanguineo is not valid,
     * or with status {@code 404 (Not Found)} if the tipoSanguineo is not found,
     * or with status {@code 500 (Internal Server Error)} if the tipoSanguineo couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<TipoSanguineo> partialUpdateTipoSanguineo(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody TipoSanguineo tipoSanguineo
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update TipoSanguineo : {}, {}", id, tipoSanguineo);
        if (tipoSanguineo.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, tipoSanguineo.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!tipoSanguineoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<TipoSanguineo> result = tipoSanguineoRepository
            .findById(tipoSanguineo.getId())
            .map(existingTipoSanguineo -> {
                updateIfPresent(existingTipoSanguineo::setNome, tipoSanguineo.getNome());
                updateIfPresent(existingTipoSanguineo::setDescricao, tipoSanguineo.getDescricao());

                return existingTipoSanguineo;
            })
            .map(tipoSanguineoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, tipoSanguineo.getId().toString())
        );
    }

    /**
     * {@code GET  /tipo-sanguineos} : get all the Tipo Sanguineos.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Tipo Sanguineos in body.
     */
    @GetMapping("")
    public List<TipoSanguineo> getAllTipoSanguineos() {
        LOG.debug("REST request to get all TipoSanguineos");
        return tipoSanguineoRepository.findAll();
    }

    /**
     * {@code GET  /tipo-sanguineos/:id} : get the "id" tipoSanguineo.
     *
     * @param id the id of the tipoSanguineo to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the tipoSanguineo, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<TipoSanguineo> getTipoSanguineo(@PathVariable("id") Long id) {
        LOG.debug("REST request to get TipoSanguineo : {}", id);
        Optional<TipoSanguineo> tipoSanguineo = tipoSanguineoRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(tipoSanguineo);
    }

    /**
     * {@code DELETE  /tipo-sanguineos/:id} : delete the "id" tipoSanguineo.
     *
     * @param id the id of the tipoSanguineo to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTipoSanguineo(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete TipoSanguineo : {}", id);
        tipoSanguineoRepository.deleteById(id);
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
