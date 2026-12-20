package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.RegistroDeParto;
import io.entrerios.gestarme.repository.RegistroDePartoRepository;
import io.entrerios.gestarme.web.rest.errors.BadRequestAlertException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.RegistroDeParto}.
 */
@RestController
@RequestMapping("/api/registro-de-partos")
@Transactional(rollbackFor = Exception.class)
public class RegistroDePartoResource {

    private static final Logger LOG = LoggerFactory.getLogger(RegistroDePartoResource.class);

    private static final String ENTITY_NAME = "registroDeParto";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final RegistroDePartoRepository registroDePartoRepository;

    public RegistroDePartoResource(RegistroDePartoRepository registroDePartoRepository) {
        this.registroDePartoRepository = registroDePartoRepository;
    }

    /**
     * {@code POST  /registro-de-partos} : Create a new registroDeParto.
     *
     * @param registroDeParto the registroDeParto to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new registroDeParto, or with status {@code 400 (Bad Request)} if the registroDeParto already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<RegistroDeParto> createRegistroDeParto(@Valid @RequestBody RegistroDeParto registroDeParto)
        throws URISyntaxException {
        LOG.debug("REST request to save RegistroDeParto : {}", registroDeParto);
        if (registroDeParto.getId() != null) {
            throw new BadRequestAlertException("A new registroDeParto cannot already have an ID", ENTITY_NAME, "idexists");
        }
        registroDeParto = registroDePartoRepository.save(registroDeParto);
        return ResponseEntity.created(new URI("/api/registro-de-partos/" + registroDeParto.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, registroDeParto.getId().toString()))
            .body(registroDeParto);
    }

    /**
     * {@code PUT  /registro-de-partos/:id} : Updates an existing registroDeParto.
     *
     * @param id the id of the registroDeParto to save.
     * @param registroDeParto the registroDeParto to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated registroDeParto,
     * or with status {@code 400 (Bad Request)} if the registroDeParto is not valid,
     * or with status {@code 500 (Internal Server Error)} if the registroDeParto couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<RegistroDeParto> updateRegistroDeParto(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody RegistroDeParto registroDeParto
    ) throws URISyntaxException {
        LOG.debug("REST request to update RegistroDeParto : {}, {}", id, registroDeParto);
        if (registroDeParto.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, registroDeParto.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!registroDePartoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        registroDeParto = registroDePartoRepository.save(registroDeParto);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, registroDeParto.getId().toString()))
            .body(registroDeParto);
    }

    /**
     * {@code PATCH  /registro-de-partos/:id} : Partial updates given fields of an existing registroDeParto, field will ignore if it is null
     *
     * @param id the id of the registroDeParto to save.
     * @param registroDeParto the registroDeParto to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated registroDeParto,
     * or with status {@code 400 (Bad Request)} if the registroDeParto is not valid,
     * or with status {@code 404 (Not Found)} if the registroDeParto is not found,
     * or with status {@code 500 (Internal Server Error)} if the registroDeParto couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<RegistroDeParto> partialUpdateRegistroDeParto(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody RegistroDeParto registroDeParto
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update RegistroDeParto : {}, {}", id, registroDeParto);
        if (registroDeParto.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, registroDeParto.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!registroDePartoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<RegistroDeParto> result = registroDePartoRepository
            .findById(registroDeParto.getId())
            .map(existingRegistroDeParto -> {
                updateIfPresent(existingRegistroDeParto::setDataDoParto, registroDeParto.getDataDoParto());
                updateIfPresent(existingRegistroDeParto::setDuracaoEmHoras, registroDeParto.getDuracaoEmHoras());
                updateIfPresent(existingRegistroDeParto::setObservacao, registroDeParto.getObservacao());

                return existingRegistroDeParto;
            })
            .map(registroDePartoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, registroDeParto.getId().toString())
        );
    }

    /**
     * {@code GET  /registro-de-partos} : get all the Registro De Partos.
     *
     * @param eagerload flag to eager load entities from relationships (This is applicable for many-to-many).
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Registro De Partos in body.
     */
    @GetMapping("")
    public List<RegistroDeParto> getAllRegistroDePartos(
        @RequestParam(name = "eagerload", required = false, defaultValue = "true") boolean eagerload
    ) {
        LOG.debug("REST request to get all RegistroDePartos");
        if (eagerload) {
            return registroDePartoRepository.findAllWithEagerRelationships();
        } else {
            return registroDePartoRepository.findAll();
        }
    }

    /**
     * {@code GET  /registro-de-partos/:id} : get the "id" registroDeParto.
     *
     * @param id the id of the registroDeParto to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the registroDeParto, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<RegistroDeParto> getRegistroDeParto(@PathVariable("id") Long id) {
        LOG.debug("REST request to get RegistroDeParto : {}", id);
        Optional<RegistroDeParto> registroDeParto = registroDePartoRepository.findOneWithEagerRelationships(id);
        return ResponseUtil.wrapOrNotFound(registroDeParto);
    }

    /**
     * {@code DELETE  /registro-de-partos/:id} : delete the "id" registroDeParto.
     *
     * @param id the id of the registroDeParto to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRegistroDeParto(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete RegistroDeParto : {}", id);
        registroDePartoRepository.deleteById(id);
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
