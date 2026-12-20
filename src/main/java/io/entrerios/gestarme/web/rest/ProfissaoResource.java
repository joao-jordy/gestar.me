package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.Profissao;
import io.entrerios.gestarme.repository.ProfissaoRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.Profissao}.
 */
@RestController
@RequestMapping("/api/profissaos")
@Transactional(rollbackFor = Exception.class)
public class ProfissaoResource {

    private static final Logger LOG = LoggerFactory.getLogger(ProfissaoResource.class);

    private static final String ENTITY_NAME = "profissao";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final ProfissaoRepository profissaoRepository;

    public ProfissaoResource(ProfissaoRepository profissaoRepository) {
        this.profissaoRepository = profissaoRepository;
    }

    /**
     * {@code POST  /profissaos} : Create a new profissao.
     *
     * @param profissao the profissao to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new profissao, or with status {@code 400 (Bad Request)} if the profissao already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Profissao> createProfissao(@RequestBody Profissao profissao) throws URISyntaxException {
        LOG.debug("REST request to save Profissao : {}", profissao);
        if (profissao.getId() != null) {
            throw new BadRequestAlertException("A new profissao cannot already have an ID", ENTITY_NAME, "idexists");
        }
        profissao = profissaoRepository.save(profissao);
        return ResponseEntity.created(new URI("/api/profissaos/" + profissao.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, profissao.getId().toString()))
            .body(profissao);
    }

    /**
     * {@code PUT  /profissaos/:id} : Updates an existing profissao.
     *
     * @param id the id of the profissao to save.
     * @param profissao the profissao to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated profissao,
     * or with status {@code 400 (Bad Request)} if the profissao is not valid,
     * or with status {@code 500 (Internal Server Error)} if the profissao couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Profissao> updateProfissao(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody Profissao profissao
    ) throws URISyntaxException {
        LOG.debug("REST request to update Profissao : {}, {}", id, profissao);
        if (profissao.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, profissao.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!profissaoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        profissao = profissaoRepository.save(profissao);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, profissao.getId().toString()))
            .body(profissao);
    }

    /**
     * {@code PATCH  /profissaos/:id} : Partial updates given fields of an existing profissao, field will ignore if it is null
     *
     * @param id the id of the profissao to save.
     * @param profissao the profissao to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated profissao,
     * or with status {@code 400 (Bad Request)} if the profissao is not valid,
     * or with status {@code 404 (Not Found)} if the profissao is not found,
     * or with status {@code 500 (Internal Server Error)} if the profissao couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Profissao> partialUpdateProfissao(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody Profissao profissao
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update Profissao : {}, {}", id, profissao);
        if (profissao.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, profissao.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!profissaoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Profissao> result = profissaoRepository
            .findById(profissao.getId())
            .map(existingProfissao -> {
                updateIfPresent(existingProfissao::setNome, profissao.getNome());
                updateIfPresent(existingProfissao::setDescricao, profissao.getDescricao());

                return existingProfissao;
            })
            .map(profissaoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, profissao.getId().toString())
        );
    }

    /**
     * {@code GET  /profissaos} : get all the Profissaos.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Profissaos in body.
     */
    @GetMapping("")
    public List<Profissao> getAllProfissaos() {
        LOG.debug("REST request to get all Profissaos");
        return profissaoRepository.findAll();
    }

    /**
     * {@code GET  /profissaos/:id} : get the "id" profissao.
     *
     * @param id the id of the profissao to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the profissao, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Profissao> getProfissao(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Profissao : {}", id);
        Optional<Profissao> profissao = profissaoRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(profissao);
    }

    /**
     * {@code DELETE  /profissaos/:id} : delete the "id" profissao.
     *
     * @param id the id of the profissao to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProfissao(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Profissao : {}", id);
        profissaoRepository.deleteById(id);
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
