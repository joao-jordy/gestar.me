package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.EspecialidadeMedica;
import io.entrerios.gestarme.repository.EspecialidadeMedicaRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.EspecialidadeMedica}.
 */
@RestController
@RequestMapping("/api/especialidade-medicas")
@Transactional(rollbackFor = Exception.class)
public class EspecialidadeMedicaResource {

    private static final Logger LOG = LoggerFactory.getLogger(EspecialidadeMedicaResource.class);

    private static final String ENTITY_NAME = "especialidadeMedica";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final EspecialidadeMedicaRepository especialidadeMedicaRepository;

    public EspecialidadeMedicaResource(EspecialidadeMedicaRepository especialidadeMedicaRepository) {
        this.especialidadeMedicaRepository = especialidadeMedicaRepository;
    }

    /**
     * {@code POST  /especialidade-medicas} : Create a new especialidadeMedica.
     *
     * @param especialidadeMedica the especialidadeMedica to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new especialidadeMedica, or with status {@code 400 (Bad Request)} if the especialidadeMedica already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<EspecialidadeMedica> createEspecialidadeMedica(@RequestBody EspecialidadeMedica especialidadeMedica)
        throws URISyntaxException {
        LOG.debug("REST request to save EspecialidadeMedica : {}", especialidadeMedica);
        if (especialidadeMedica.getId() != null) {
            throw new BadRequestAlertException("A new especialidadeMedica cannot already have an ID", ENTITY_NAME, "idexists");
        }
        especialidadeMedica = especialidadeMedicaRepository.save(especialidadeMedica);
        return ResponseEntity.created(new URI("/api/especialidade-medicas/" + especialidadeMedica.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, especialidadeMedica.getId().toString()))
            .body(especialidadeMedica);
    }

    /**
     * {@code PUT  /especialidade-medicas/:id} : Updates an existing especialidadeMedica.
     *
     * @param id the id of the especialidadeMedica to save.
     * @param especialidadeMedica the especialidadeMedica to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated especialidadeMedica,
     * or with status {@code 400 (Bad Request)} if the especialidadeMedica is not valid,
     * or with status {@code 500 (Internal Server Error)} if the especialidadeMedica couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<EspecialidadeMedica> updateEspecialidadeMedica(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody EspecialidadeMedica especialidadeMedica
    ) throws URISyntaxException {
        LOG.debug("REST request to update EspecialidadeMedica : {}, {}", id, especialidadeMedica);
        if (especialidadeMedica.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, especialidadeMedica.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!especialidadeMedicaRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        especialidadeMedica = especialidadeMedicaRepository.save(especialidadeMedica);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, especialidadeMedica.getId().toString()))
            .body(especialidadeMedica);
    }

    /**
     * {@code PATCH  /especialidade-medicas/:id} : Partial updates given fields of an existing especialidadeMedica, field will ignore if it is null
     *
     * @param id the id of the especialidadeMedica to save.
     * @param especialidadeMedica the especialidadeMedica to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated especialidadeMedica,
     * or with status {@code 400 (Bad Request)} if the especialidadeMedica is not valid,
     * or with status {@code 404 (Not Found)} if the especialidadeMedica is not found,
     * or with status {@code 500 (Internal Server Error)} if the especialidadeMedica couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<EspecialidadeMedica> partialUpdateEspecialidadeMedica(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody EspecialidadeMedica especialidadeMedica
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update EspecialidadeMedica : {}, {}", id, especialidadeMedica);
        if (especialidadeMedica.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, especialidadeMedica.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!especialidadeMedicaRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<EspecialidadeMedica> result = especialidadeMedicaRepository
            .findById(especialidadeMedica.getId())
            .map(existingEspecialidadeMedica -> {
                updateIfPresent(existingEspecialidadeMedica::setNome, especialidadeMedica.getNome());
                updateIfPresent(existingEspecialidadeMedica::setDescricao, especialidadeMedica.getDescricao());

                return existingEspecialidadeMedica;
            })
            .map(especialidadeMedicaRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, especialidadeMedica.getId().toString())
        );
    }

    /**
     * {@code GET  /especialidade-medicas} : get all the Especialidade Medicas.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Especialidade Medicas in body.
     */
    @GetMapping("")
    public List<EspecialidadeMedica> getAllEspecialidadeMedicas() {
        LOG.debug("REST request to get all EspecialidadeMedicas");
        return especialidadeMedicaRepository.findAll();
    }

    /**
     * {@code GET  /especialidade-medicas/:id} : get the "id" especialidadeMedica.
     *
     * @param id the id of the especialidadeMedica to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the especialidadeMedica, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<EspecialidadeMedica> getEspecialidadeMedica(@PathVariable("id") Long id) {
        LOG.debug("REST request to get EspecialidadeMedica : {}", id);
        Optional<EspecialidadeMedica> especialidadeMedica = especialidadeMedicaRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(especialidadeMedica);
    }

    /**
     * {@code DELETE  /especialidade-medicas/:id} : delete the "id" especialidadeMedica.
     *
     * @param id the id of the especialidadeMedica to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEspecialidadeMedica(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete EspecialidadeMedica : {}", id);
        especialidadeMedicaRepository.deleteById(id);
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
