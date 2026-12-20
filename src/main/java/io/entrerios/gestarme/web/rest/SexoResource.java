package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.Sexo;
import io.entrerios.gestarme.repository.SexoRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.Sexo}.
 */
@RestController
@RequestMapping("/api/sexos")
@Transactional(rollbackFor = Exception.class)
public class SexoResource {

    private static final Logger LOG = LoggerFactory.getLogger(SexoResource.class);

    private static final String ENTITY_NAME = "sexo";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final SexoRepository sexoRepository;

    public SexoResource(SexoRepository sexoRepository) {
        this.sexoRepository = sexoRepository;
    }

    /**
     * {@code POST  /sexos} : Create a new sexo.
     *
     * @param sexo the sexo to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new sexo, or with status {@code 400 (Bad Request)} if the sexo already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Sexo> createSexo(@RequestBody Sexo sexo) throws URISyntaxException {
        LOG.debug("REST request to save Sexo : {}", sexo);
        if (sexo.getId() != null) {
            throw new BadRequestAlertException("A new sexo cannot already have an ID", ENTITY_NAME, "idexists");
        }
        sexo = sexoRepository.save(sexo);
        return ResponseEntity.created(new URI("/api/sexos/" + sexo.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, sexo.getId().toString()))
            .body(sexo);
    }

    /**
     * {@code PUT  /sexos/:id} : Updates an existing sexo.
     *
     * @param id the id of the sexo to save.
     * @param sexo the sexo to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated sexo,
     * or with status {@code 400 (Bad Request)} if the sexo is not valid,
     * or with status {@code 500 (Internal Server Error)} if the sexo couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Sexo> updateSexo(@PathVariable(value = "id", required = false) final Long id, @RequestBody Sexo sexo)
        throws URISyntaxException {
        LOG.debug("REST request to update Sexo : {}, {}", id, sexo);
        if (sexo.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, sexo.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!sexoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        sexo = sexoRepository.save(sexo);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, sexo.getId().toString()))
            .body(sexo);
    }

    /**
     * {@code PATCH  /sexos/:id} : Partial updates given fields of an existing sexo, field will ignore if it is null
     *
     * @param id the id of the sexo to save.
     * @param sexo the sexo to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated sexo,
     * or with status {@code 400 (Bad Request)} if the sexo is not valid,
     * or with status {@code 404 (Not Found)} if the sexo is not found,
     * or with status {@code 500 (Internal Server Error)} if the sexo couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Sexo> partialUpdateSexo(@PathVariable(value = "id", required = false) final Long id, @RequestBody Sexo sexo)
        throws URISyntaxException {
        LOG.debug("REST request to partially update Sexo : {}, {}", id, sexo);
        if (sexo.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, sexo.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!sexoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Sexo> result = sexoRepository
            .findById(sexo.getId())
            .map(existingSexo -> {
                updateIfPresent(existingSexo::setNome, sexo.getNome());
                updateIfPresent(existingSexo::setDescricao, sexo.getDescricao());

                return existingSexo;
            })
            .map(sexoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, sexo.getId().toString())
        );
    }

    /**
     * {@code GET  /sexos} : get all the Sexos.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Sexos in body.
     */
    @GetMapping("")
    public List<Sexo> getAllSexos() {
        LOG.debug("REST request to get all Sexos");
        return sexoRepository.findAll();
    }

    /**
     * {@code GET  /sexos/:id} : get the "id" sexo.
     *
     * @param id the id of the sexo to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the sexo, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Sexo> getSexo(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Sexo : {}", id);
        Optional<Sexo> sexo = sexoRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(sexo);
    }

    /**
     * {@code DELETE  /sexos/:id} : delete the "id" sexo.
     *
     * @param id the id of the sexo to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSexo(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Sexo : {}", id);
        sexoRepository.deleteById(id);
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
