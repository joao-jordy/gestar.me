package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.PosicaoDeParto;
import io.entrerios.gestarme.repository.PosicaoDePartoRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.PosicaoDeParto}.
 */
@RestController
@RequestMapping("/api/posicao-de-partos")
@Transactional(rollbackFor = Exception.class)
public class PosicaoDePartoResource {

    private static final Logger LOG = LoggerFactory.getLogger(PosicaoDePartoResource.class);

    private static final String ENTITY_NAME = "posicaoDeParto";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final PosicaoDePartoRepository posicaoDePartoRepository;

    public PosicaoDePartoResource(PosicaoDePartoRepository posicaoDePartoRepository) {
        this.posicaoDePartoRepository = posicaoDePartoRepository;
    }

    /**
     * {@code POST  /posicao-de-partos} : Create a new posicaoDeParto.
     *
     * @param posicaoDeParto the posicaoDeParto to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new posicaoDeParto, or with status {@code 400 (Bad Request)} if the posicaoDeParto already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<PosicaoDeParto> createPosicaoDeParto(@RequestBody PosicaoDeParto posicaoDeParto) throws URISyntaxException {
        LOG.debug("REST request to save PosicaoDeParto : {}", posicaoDeParto);
        if (posicaoDeParto.getId() != null) {
            throw new BadRequestAlertException("A new posicaoDeParto cannot already have an ID", ENTITY_NAME, "idexists");
        }
        posicaoDeParto = posicaoDePartoRepository.save(posicaoDeParto);
        return ResponseEntity.created(new URI("/api/posicao-de-partos/" + posicaoDeParto.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, posicaoDeParto.getId().toString()))
            .body(posicaoDeParto);
    }

    /**
     * {@code PUT  /posicao-de-partos/:id} : Updates an existing posicaoDeParto.
     *
     * @param id the id of the posicaoDeParto to save.
     * @param posicaoDeParto the posicaoDeParto to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated posicaoDeParto,
     * or with status {@code 400 (Bad Request)} if the posicaoDeParto is not valid,
     * or with status {@code 500 (Internal Server Error)} if the posicaoDeParto couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<PosicaoDeParto> updatePosicaoDeParto(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody PosicaoDeParto posicaoDeParto
    ) throws URISyntaxException {
        LOG.debug("REST request to update PosicaoDeParto : {}, {}", id, posicaoDeParto);
        if (posicaoDeParto.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, posicaoDeParto.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!posicaoDePartoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        posicaoDeParto = posicaoDePartoRepository.save(posicaoDeParto);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, posicaoDeParto.getId().toString()))
            .body(posicaoDeParto);
    }

    /**
     * {@code PATCH  /posicao-de-partos/:id} : Partial updates given fields of an existing posicaoDeParto, field will ignore if it is null
     *
     * @param id the id of the posicaoDeParto to save.
     * @param posicaoDeParto the posicaoDeParto to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated posicaoDeParto,
     * or with status {@code 400 (Bad Request)} if the posicaoDeParto is not valid,
     * or with status {@code 404 (Not Found)} if the posicaoDeParto is not found,
     * or with status {@code 500 (Internal Server Error)} if the posicaoDeParto couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<PosicaoDeParto> partialUpdatePosicaoDeParto(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody PosicaoDeParto posicaoDeParto
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update PosicaoDeParto : {}, {}", id, posicaoDeParto);
        if (posicaoDeParto.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, posicaoDeParto.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!posicaoDePartoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<PosicaoDeParto> result = posicaoDePartoRepository
            .findById(posicaoDeParto.getId())
            .map(existingPosicaoDeParto -> {
                updateIfPresent(existingPosicaoDeParto::setNome, posicaoDeParto.getNome());
                updateIfPresent(existingPosicaoDeParto::setDescricao, posicaoDeParto.getDescricao());

                return existingPosicaoDeParto;
            })
            .map(posicaoDePartoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, posicaoDeParto.getId().toString())
        );
    }

    /**
     * {@code GET  /posicao-de-partos} : get all the Posicao De Partos.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Posicao De Partos in body.
     */
    @GetMapping("")
    public List<PosicaoDeParto> getAllPosicaoDePartos() {
        LOG.debug("REST request to get all PosicaoDePartos");
        return posicaoDePartoRepository.findAll();
    }

    /**
     * {@code GET  /posicao-de-partos/:id} : get the "id" posicaoDeParto.
     *
     * @param id the id of the posicaoDeParto to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the posicaoDeParto, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<PosicaoDeParto> getPosicaoDeParto(@PathVariable("id") Long id) {
        LOG.debug("REST request to get PosicaoDeParto : {}", id);
        Optional<PosicaoDeParto> posicaoDeParto = posicaoDePartoRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(posicaoDeParto);
    }

    /**
     * {@code DELETE  /posicao-de-partos/:id} : delete the "id" posicaoDeParto.
     *
     * @param id the id of the posicaoDeParto to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePosicaoDeParto(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete PosicaoDeParto : {}", id);
        posicaoDePartoRepository.deleteById(id);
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
