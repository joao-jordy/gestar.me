package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.ViaDeParto;
import io.entrerios.gestarme.repository.ViaDePartoRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.ViaDeParto}.
 */
@RestController
@RequestMapping("/api/via-de-partos")
@Transactional(rollbackFor = Exception.class)
public class ViaDePartoResource {

    private static final Logger LOG = LoggerFactory.getLogger(ViaDePartoResource.class);

    private static final String ENTITY_NAME = "viaDeParto";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final ViaDePartoRepository viaDePartoRepository;

    public ViaDePartoResource(ViaDePartoRepository viaDePartoRepository) {
        this.viaDePartoRepository = viaDePartoRepository;
    }

    /**
     * {@code POST  /via-de-partos} : Create a new viaDeParto.
     *
     * @param viaDeParto the viaDeParto to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new viaDeParto, or with status {@code 400 (Bad Request)} if the viaDeParto already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<ViaDeParto> createViaDeParto(@RequestBody ViaDeParto viaDeParto) throws URISyntaxException {
        LOG.debug("REST request to save ViaDeParto : {}", viaDeParto);
        if (viaDeParto.getId() != null) {
            throw new BadRequestAlertException("A new viaDeParto cannot already have an ID", ENTITY_NAME, "idexists");
        }
        viaDeParto = viaDePartoRepository.save(viaDeParto);
        return ResponseEntity.created(new URI("/api/via-de-partos/" + viaDeParto.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, viaDeParto.getId().toString()))
            .body(viaDeParto);
    }

    /**
     * {@code PUT  /via-de-partos/:id} : Updates an existing viaDeParto.
     *
     * @param id the id of the viaDeParto to save.
     * @param viaDeParto the viaDeParto to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated viaDeParto,
     * or with status {@code 400 (Bad Request)} if the viaDeParto is not valid,
     * or with status {@code 500 (Internal Server Error)} if the viaDeParto couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<ViaDeParto> updateViaDeParto(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ViaDeParto viaDeParto
    ) throws URISyntaxException {
        LOG.debug("REST request to update ViaDeParto : {}, {}", id, viaDeParto);
        if (viaDeParto.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, viaDeParto.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!viaDePartoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        viaDeParto = viaDePartoRepository.save(viaDeParto);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, viaDeParto.getId().toString()))
            .body(viaDeParto);
    }

    /**
     * {@code PATCH  /via-de-partos/:id} : Partial updates given fields of an existing viaDeParto, field will ignore if it is null
     *
     * @param id the id of the viaDeParto to save.
     * @param viaDeParto the viaDeParto to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated viaDeParto,
     * or with status {@code 400 (Bad Request)} if the viaDeParto is not valid,
     * or with status {@code 404 (Not Found)} if the viaDeParto is not found,
     * or with status {@code 500 (Internal Server Error)} if the viaDeParto couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<ViaDeParto> partialUpdateViaDeParto(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ViaDeParto viaDeParto
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update ViaDeParto : {}, {}", id, viaDeParto);
        if (viaDeParto.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, viaDeParto.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!viaDePartoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<ViaDeParto> result = viaDePartoRepository
            .findById(viaDeParto.getId())
            .map(existingViaDeParto -> {
                updateIfPresent(existingViaDeParto::setNome, viaDeParto.getNome());
                updateIfPresent(existingViaDeParto::setDescricao, viaDeParto.getDescricao());

                return existingViaDeParto;
            })
            .map(viaDePartoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, viaDeParto.getId().toString())
        );
    }

    /**
     * {@code GET  /via-de-partos} : get all the Via De Partos.
     *
     * @param filter the filter of the request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Via De Partos in body.
     */
    @GetMapping("")
    public List<ViaDeParto> getAllViaDePartos(@RequestParam(name = "filter", required = false) String filter) {
        if ("viadepartodesejada-is-null".equals(filter)) {
            LOG.debug("REST request to get all ViaDePartos where viaDePartoDesejada is null");
            return StreamSupport.stream(viaDePartoRepository.findAll().spliterator(), false)
                .filter(viaDeParto -> viaDeParto.getViaDePartoDesejada() == null)
                .toList();
        }

        if ("viadepartorealizada-is-null".equals(filter)) {
            LOG.debug("REST request to get all ViaDePartos where viaDePartoRealizada is null");
            return StreamSupport.stream(viaDePartoRepository.findAll().spliterator(), false)
                .filter(viaDeParto -> viaDeParto.getViaDePartoRealizada() == null)
                .toList();
        }
        LOG.debug("REST request to get all ViaDePartos");
        return viaDePartoRepository.findAll();
    }

    /**
     * {@code GET  /via-de-partos/:id} : get the "id" viaDeParto.
     *
     * @param id the id of the viaDeParto to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the viaDeParto, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<ViaDeParto> getViaDeParto(@PathVariable("id") Long id) {
        LOG.debug("REST request to get ViaDeParto : {}", id);
        Optional<ViaDeParto> viaDeParto = viaDePartoRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(viaDeParto);
    }

    /**
     * {@code DELETE  /via-de-partos/:id} : delete the "id" viaDeParto.
     *
     * @param id the id of the viaDeParto to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteViaDeParto(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete ViaDeParto : {}", id);
        viaDePartoRepository.deleteById(id);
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
