package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.AspectoDoRecemNascido;
import io.entrerios.gestarme.repository.AspectoDoRecemNascidoRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.AspectoDoRecemNascido}.
 */
@RestController
@RequestMapping("/api/aspecto-do-recem-nascidos")
@Transactional(rollbackFor = Exception.class)
public class AspectoDoRecemNascidoResource {

    private static final Logger LOG = LoggerFactory.getLogger(AspectoDoRecemNascidoResource.class);

    private static final String ENTITY_NAME = "aspectoDoRecemNascido";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final AspectoDoRecemNascidoRepository aspectoDoRecemNascidoRepository;

    public AspectoDoRecemNascidoResource(AspectoDoRecemNascidoRepository aspectoDoRecemNascidoRepository) {
        this.aspectoDoRecemNascidoRepository = aspectoDoRecemNascidoRepository;
    }

    /**
     * {@code POST  /aspecto-do-recem-nascidos} : Create a new aspectoDoRecemNascido.
     *
     * @param aspectoDoRecemNascido the aspectoDoRecemNascido to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new aspectoDoRecemNascido, or with status {@code 400 (Bad Request)} if the aspectoDoRecemNascido already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<AspectoDoRecemNascido> createAspectoDoRecemNascido(@RequestBody AspectoDoRecemNascido aspectoDoRecemNascido)
        throws URISyntaxException {
        LOG.debug("REST request to save AspectoDoRecemNascido : {}", aspectoDoRecemNascido);
        if (aspectoDoRecemNascido.getId() != null) {
            throw new BadRequestAlertException("A new aspectoDoRecemNascido cannot already have an ID", ENTITY_NAME, "idexists");
        }
        aspectoDoRecemNascido = aspectoDoRecemNascidoRepository.save(aspectoDoRecemNascido);
        return ResponseEntity.created(new URI("/api/aspecto-do-recem-nascidos/" + aspectoDoRecemNascido.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, aspectoDoRecemNascido.getId().toString()))
            .body(aspectoDoRecemNascido);
    }

    /**
     * {@code PUT  /aspecto-do-recem-nascidos/:id} : Updates an existing aspectoDoRecemNascido.
     *
     * @param id the id of the aspectoDoRecemNascido to save.
     * @param aspectoDoRecemNascido the aspectoDoRecemNascido to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated aspectoDoRecemNascido,
     * or with status {@code 400 (Bad Request)} if the aspectoDoRecemNascido is not valid,
     * or with status {@code 500 (Internal Server Error)} if the aspectoDoRecemNascido couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<AspectoDoRecemNascido> updateAspectoDoRecemNascido(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody AspectoDoRecemNascido aspectoDoRecemNascido
    ) throws URISyntaxException {
        LOG.debug("REST request to update AspectoDoRecemNascido : {}, {}", id, aspectoDoRecemNascido);
        if (aspectoDoRecemNascido.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, aspectoDoRecemNascido.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!aspectoDoRecemNascidoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        aspectoDoRecemNascido = aspectoDoRecemNascidoRepository.save(aspectoDoRecemNascido);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, aspectoDoRecemNascido.getId().toString()))
            .body(aspectoDoRecemNascido);
    }

    /**
     * {@code PATCH  /aspecto-do-recem-nascidos/:id} : Partial updates given fields of an existing aspectoDoRecemNascido, field will ignore if it is null
     *
     * @param id the id of the aspectoDoRecemNascido to save.
     * @param aspectoDoRecemNascido the aspectoDoRecemNascido to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated aspectoDoRecemNascido,
     * or with status {@code 400 (Bad Request)} if the aspectoDoRecemNascido is not valid,
     * or with status {@code 404 (Not Found)} if the aspectoDoRecemNascido is not found,
     * or with status {@code 500 (Internal Server Error)} if the aspectoDoRecemNascido couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<AspectoDoRecemNascido> partialUpdateAspectoDoRecemNascido(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody AspectoDoRecemNascido aspectoDoRecemNascido
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update AspectoDoRecemNascido : {}, {}", id, aspectoDoRecemNascido);
        if (aspectoDoRecemNascido.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, aspectoDoRecemNascido.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!aspectoDoRecemNascidoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<AspectoDoRecemNascido> result = aspectoDoRecemNascidoRepository
            .findById(aspectoDoRecemNascido.getId())
            .map(existingAspectoDoRecemNascido -> {
                updateIfPresent(existingAspectoDoRecemNascido::setNome, aspectoDoRecemNascido.getNome());
                updateIfPresent(existingAspectoDoRecemNascido::setDescricao, aspectoDoRecemNascido.getDescricao());

                return existingAspectoDoRecemNascido;
            })
            .map(aspectoDoRecemNascidoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, aspectoDoRecemNascido.getId().toString())
        );
    }

    /**
     * {@code GET  /aspecto-do-recem-nascidos} : get all the Aspecto Do Recem Nascidos.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Aspecto Do Recem Nascidos in body.
     */
    @GetMapping("")
    public List<AspectoDoRecemNascido> getAllAspectoDoRecemNascidos() {
        LOG.debug("REST request to get all AspectoDoRecemNascidos");
        return aspectoDoRecemNascidoRepository.findAll();
    }

    /**
     * {@code GET  /aspecto-do-recem-nascidos/:id} : get the "id" aspectoDoRecemNascido.
     *
     * @param id the id of the aspectoDoRecemNascido to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the aspectoDoRecemNascido, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<AspectoDoRecemNascido> getAspectoDoRecemNascido(@PathVariable("id") Long id) {
        LOG.debug("REST request to get AspectoDoRecemNascido : {}", id);
        Optional<AspectoDoRecemNascido> aspectoDoRecemNascido = aspectoDoRecemNascidoRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(aspectoDoRecemNascido);
    }

    /**
     * {@code DELETE  /aspecto-do-recem-nascidos/:id} : delete the "id" aspectoDoRecemNascido.
     *
     * @param id the id of the aspectoDoRecemNascido to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAspectoDoRecemNascido(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete AspectoDoRecemNascido : {}", id);
        aspectoDoRecemNascidoRepository.deleteById(id);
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
