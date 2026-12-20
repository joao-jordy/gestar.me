package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.IndicacaoDeCesarea;
import io.entrerios.gestarme.repository.IndicacaoDeCesareaRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.IndicacaoDeCesarea}.
 */
@RestController
@RequestMapping("/api/indicacao-de-cesareas")
@Transactional(rollbackFor = Exception.class)
public class IndicacaoDeCesareaResource {

    private static final Logger LOG = LoggerFactory.getLogger(IndicacaoDeCesareaResource.class);

    private static final String ENTITY_NAME = "indicacaoDeCesarea";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final IndicacaoDeCesareaRepository indicacaoDeCesareaRepository;

    public IndicacaoDeCesareaResource(IndicacaoDeCesareaRepository indicacaoDeCesareaRepository) {
        this.indicacaoDeCesareaRepository = indicacaoDeCesareaRepository;
    }

    /**
     * {@code POST  /indicacao-de-cesareas} : Create a new indicacaoDeCesarea.
     *
     * @param indicacaoDeCesarea the indicacaoDeCesarea to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new indicacaoDeCesarea, or with status {@code 400 (Bad Request)} if the indicacaoDeCesarea already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<IndicacaoDeCesarea> createIndicacaoDeCesarea(@RequestBody IndicacaoDeCesarea indicacaoDeCesarea)
        throws URISyntaxException {
        LOG.debug("REST request to save IndicacaoDeCesarea : {}", indicacaoDeCesarea);
        if (indicacaoDeCesarea.getId() != null) {
            throw new BadRequestAlertException("A new indicacaoDeCesarea cannot already have an ID", ENTITY_NAME, "idexists");
        }
        indicacaoDeCesarea = indicacaoDeCesareaRepository.save(indicacaoDeCesarea);
        return ResponseEntity.created(new URI("/api/indicacao-de-cesareas/" + indicacaoDeCesarea.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, indicacaoDeCesarea.getId().toString()))
            .body(indicacaoDeCesarea);
    }

    /**
     * {@code PUT  /indicacao-de-cesareas/:id} : Updates an existing indicacaoDeCesarea.
     *
     * @param id the id of the indicacaoDeCesarea to save.
     * @param indicacaoDeCesarea the indicacaoDeCesarea to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated indicacaoDeCesarea,
     * or with status {@code 400 (Bad Request)} if the indicacaoDeCesarea is not valid,
     * or with status {@code 500 (Internal Server Error)} if the indicacaoDeCesarea couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<IndicacaoDeCesarea> updateIndicacaoDeCesarea(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody IndicacaoDeCesarea indicacaoDeCesarea
    ) throws URISyntaxException {
        LOG.debug("REST request to update IndicacaoDeCesarea : {}, {}", id, indicacaoDeCesarea);
        if (indicacaoDeCesarea.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, indicacaoDeCesarea.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!indicacaoDeCesareaRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        indicacaoDeCesarea = indicacaoDeCesareaRepository.save(indicacaoDeCesarea);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, indicacaoDeCesarea.getId().toString()))
            .body(indicacaoDeCesarea);
    }

    /**
     * {@code PATCH  /indicacao-de-cesareas/:id} : Partial updates given fields of an existing indicacaoDeCesarea, field will ignore if it is null
     *
     * @param id the id of the indicacaoDeCesarea to save.
     * @param indicacaoDeCesarea the indicacaoDeCesarea to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated indicacaoDeCesarea,
     * or with status {@code 400 (Bad Request)} if the indicacaoDeCesarea is not valid,
     * or with status {@code 404 (Not Found)} if the indicacaoDeCesarea is not found,
     * or with status {@code 500 (Internal Server Error)} if the indicacaoDeCesarea couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<IndicacaoDeCesarea> partialUpdateIndicacaoDeCesarea(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody IndicacaoDeCesarea indicacaoDeCesarea
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update IndicacaoDeCesarea : {}, {}", id, indicacaoDeCesarea);
        if (indicacaoDeCesarea.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, indicacaoDeCesarea.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!indicacaoDeCesareaRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<IndicacaoDeCesarea> result = indicacaoDeCesareaRepository
            .findById(indicacaoDeCesarea.getId())
            .map(existingIndicacaoDeCesarea -> {
                updateIfPresent(existingIndicacaoDeCesarea::setNome, indicacaoDeCesarea.getNome());
                updateIfPresent(existingIndicacaoDeCesarea::setDescricao, indicacaoDeCesarea.getDescricao());

                return existingIndicacaoDeCesarea;
            })
            .map(indicacaoDeCesareaRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, indicacaoDeCesarea.getId().toString())
        );
    }

    /**
     * {@code GET  /indicacao-de-cesareas} : get all the Indicacao De Cesareas.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Indicacao De Cesareas in body.
     */
    @GetMapping("")
    public List<IndicacaoDeCesarea> getAllIndicacaoDeCesareas() {
        LOG.debug("REST request to get all IndicacaoDeCesareas");
        return indicacaoDeCesareaRepository.findAll();
    }

    /**
     * {@code GET  /indicacao-de-cesareas/:id} : get the "id" indicacaoDeCesarea.
     *
     * @param id the id of the indicacaoDeCesarea to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the indicacaoDeCesarea, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<IndicacaoDeCesarea> getIndicacaoDeCesarea(@PathVariable("id") Long id) {
        LOG.debug("REST request to get IndicacaoDeCesarea : {}", id);
        Optional<IndicacaoDeCesarea> indicacaoDeCesarea = indicacaoDeCesareaRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(indicacaoDeCesarea);
    }

    /**
     * {@code DELETE  /indicacao-de-cesareas/:id} : delete the "id" indicacaoDeCesarea.
     *
     * @param id the id of the indicacaoDeCesarea to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIndicacaoDeCesarea(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete IndicacaoDeCesarea : {}", id);
        indicacaoDeCesareaRepository.deleteById(id);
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
