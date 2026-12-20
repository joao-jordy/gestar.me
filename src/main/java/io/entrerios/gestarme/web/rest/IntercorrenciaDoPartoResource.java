package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.IntercorrenciaDoParto;
import io.entrerios.gestarme.repository.IntercorrenciaDoPartoRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.IntercorrenciaDoParto}.
 */
@RestController
@RequestMapping("/api/intercorrencia-do-partos")
@Transactional(rollbackFor = Exception.class)
public class IntercorrenciaDoPartoResource {

    private static final Logger LOG = LoggerFactory.getLogger(IntercorrenciaDoPartoResource.class);

    private static final String ENTITY_NAME = "intercorrenciaDoParto";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final IntercorrenciaDoPartoRepository intercorrenciaDoPartoRepository;

    public IntercorrenciaDoPartoResource(IntercorrenciaDoPartoRepository intercorrenciaDoPartoRepository) {
        this.intercorrenciaDoPartoRepository = intercorrenciaDoPartoRepository;
    }

    /**
     * {@code POST  /intercorrencia-do-partos} : Create a new intercorrenciaDoParto.
     *
     * @param intercorrenciaDoParto the intercorrenciaDoParto to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new intercorrenciaDoParto, or with status {@code 400 (Bad Request)} if the intercorrenciaDoParto already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<IntercorrenciaDoParto> createIntercorrenciaDoParto(@RequestBody IntercorrenciaDoParto intercorrenciaDoParto)
        throws URISyntaxException {
        LOG.debug("REST request to save IntercorrenciaDoParto : {}", intercorrenciaDoParto);
        if (intercorrenciaDoParto.getId() != null) {
            throw new BadRequestAlertException("A new intercorrenciaDoParto cannot already have an ID", ENTITY_NAME, "idexists");
        }
        intercorrenciaDoParto = intercorrenciaDoPartoRepository.save(intercorrenciaDoParto);
        return ResponseEntity.created(new URI("/api/intercorrencia-do-partos/" + intercorrenciaDoParto.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, intercorrenciaDoParto.getId().toString()))
            .body(intercorrenciaDoParto);
    }

    /**
     * {@code PUT  /intercorrencia-do-partos/:id} : Updates an existing intercorrenciaDoParto.
     *
     * @param id the id of the intercorrenciaDoParto to save.
     * @param intercorrenciaDoParto the intercorrenciaDoParto to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated intercorrenciaDoParto,
     * or with status {@code 400 (Bad Request)} if the intercorrenciaDoParto is not valid,
     * or with status {@code 500 (Internal Server Error)} if the intercorrenciaDoParto couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<IntercorrenciaDoParto> updateIntercorrenciaDoParto(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody IntercorrenciaDoParto intercorrenciaDoParto
    ) throws URISyntaxException {
        LOG.debug("REST request to update IntercorrenciaDoParto : {}, {}", id, intercorrenciaDoParto);
        if (intercorrenciaDoParto.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, intercorrenciaDoParto.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!intercorrenciaDoPartoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        intercorrenciaDoParto = intercorrenciaDoPartoRepository.save(intercorrenciaDoParto);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, intercorrenciaDoParto.getId().toString()))
            .body(intercorrenciaDoParto);
    }

    /**
     * {@code PATCH  /intercorrencia-do-partos/:id} : Partial updates given fields of an existing intercorrenciaDoParto, field will ignore if it is null
     *
     * @param id the id of the intercorrenciaDoParto to save.
     * @param intercorrenciaDoParto the intercorrenciaDoParto to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated intercorrenciaDoParto,
     * or with status {@code 400 (Bad Request)} if the intercorrenciaDoParto is not valid,
     * or with status {@code 404 (Not Found)} if the intercorrenciaDoParto is not found,
     * or with status {@code 500 (Internal Server Error)} if the intercorrenciaDoParto couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<IntercorrenciaDoParto> partialUpdateIntercorrenciaDoParto(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody IntercorrenciaDoParto intercorrenciaDoParto
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update IntercorrenciaDoParto : {}, {}", id, intercorrenciaDoParto);
        if (intercorrenciaDoParto.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, intercorrenciaDoParto.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!intercorrenciaDoPartoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<IntercorrenciaDoParto> result = intercorrenciaDoPartoRepository
            .findById(intercorrenciaDoParto.getId())
            .map(existingIntercorrenciaDoParto -> {
                updateIfPresent(existingIntercorrenciaDoParto::setNome, intercorrenciaDoParto.getNome());
                updateIfPresent(existingIntercorrenciaDoParto::setDescricao, intercorrenciaDoParto.getDescricao());

                return existingIntercorrenciaDoParto;
            })
            .map(intercorrenciaDoPartoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, intercorrenciaDoParto.getId().toString())
        );
    }

    /**
     * {@code GET  /intercorrencia-do-partos} : get all the Intercorrencia Do Partos.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Intercorrencia Do Partos in body.
     */
    @GetMapping("")
    public List<IntercorrenciaDoParto> getAllIntercorrenciaDoPartos() {
        LOG.debug("REST request to get all IntercorrenciaDoPartos");
        return intercorrenciaDoPartoRepository.findAll();
    }

    /**
     * {@code GET  /intercorrencia-do-partos/:id} : get the "id" intercorrenciaDoParto.
     *
     * @param id the id of the intercorrenciaDoParto to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the intercorrenciaDoParto, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<IntercorrenciaDoParto> getIntercorrenciaDoParto(@PathVariable("id") Long id) {
        LOG.debug("REST request to get IntercorrenciaDoParto : {}", id);
        Optional<IntercorrenciaDoParto> intercorrenciaDoParto = intercorrenciaDoPartoRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(intercorrenciaDoParto);
    }

    /**
     * {@code DELETE  /intercorrencia-do-partos/:id} : delete the "id" intercorrenciaDoParto.
     *
     * @param id the id of the intercorrenciaDoParto to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIntercorrenciaDoParto(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete IntercorrenciaDoParto : {}", id);
        intercorrenciaDoPartoRepository.deleteById(id);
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
