package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.NivelDeEscolaridade;
import io.entrerios.gestarme.repository.NivelDeEscolaridadeRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.NivelDeEscolaridade}.
 */
@RestController
@RequestMapping("/api/nivel-de-escolaridades")
@Transactional(rollbackFor = Exception.class)
public class NivelDeEscolaridadeResource {

    private static final Logger LOG = LoggerFactory.getLogger(NivelDeEscolaridadeResource.class);

    private static final String ENTITY_NAME = "nivelDeEscolaridade";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final NivelDeEscolaridadeRepository nivelDeEscolaridadeRepository;

    public NivelDeEscolaridadeResource(NivelDeEscolaridadeRepository nivelDeEscolaridadeRepository) {
        this.nivelDeEscolaridadeRepository = nivelDeEscolaridadeRepository;
    }

    /**
     * {@code POST  /nivel-de-escolaridades} : Create a new nivelDeEscolaridade.
     *
     * @param nivelDeEscolaridade the nivelDeEscolaridade to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new nivelDeEscolaridade, or with status {@code 400 (Bad Request)} if the nivelDeEscolaridade already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<NivelDeEscolaridade> createNivelDeEscolaridade(@RequestBody NivelDeEscolaridade nivelDeEscolaridade)
        throws URISyntaxException {
        LOG.debug("REST request to save NivelDeEscolaridade : {}", nivelDeEscolaridade);
        if (nivelDeEscolaridade.getId() != null) {
            throw new BadRequestAlertException("A new nivelDeEscolaridade cannot already have an ID", ENTITY_NAME, "idexists");
        }
        nivelDeEscolaridade = nivelDeEscolaridadeRepository.save(nivelDeEscolaridade);
        return ResponseEntity.created(new URI("/api/nivel-de-escolaridades/" + nivelDeEscolaridade.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, nivelDeEscolaridade.getId().toString()))
            .body(nivelDeEscolaridade);
    }

    /**
     * {@code PUT  /nivel-de-escolaridades/:id} : Updates an existing nivelDeEscolaridade.
     *
     * @param id the id of the nivelDeEscolaridade to save.
     * @param nivelDeEscolaridade the nivelDeEscolaridade to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated nivelDeEscolaridade,
     * or with status {@code 400 (Bad Request)} if the nivelDeEscolaridade is not valid,
     * or with status {@code 500 (Internal Server Error)} if the nivelDeEscolaridade couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<NivelDeEscolaridade> updateNivelDeEscolaridade(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody NivelDeEscolaridade nivelDeEscolaridade
    ) throws URISyntaxException {
        LOG.debug("REST request to update NivelDeEscolaridade : {}, {}", id, nivelDeEscolaridade);
        if (nivelDeEscolaridade.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, nivelDeEscolaridade.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!nivelDeEscolaridadeRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        nivelDeEscolaridade = nivelDeEscolaridadeRepository.save(nivelDeEscolaridade);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, nivelDeEscolaridade.getId().toString()))
            .body(nivelDeEscolaridade);
    }

    /**
     * {@code PATCH  /nivel-de-escolaridades/:id} : Partial updates given fields of an existing nivelDeEscolaridade, field will ignore if it is null
     *
     * @param id the id of the nivelDeEscolaridade to save.
     * @param nivelDeEscolaridade the nivelDeEscolaridade to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated nivelDeEscolaridade,
     * or with status {@code 400 (Bad Request)} if the nivelDeEscolaridade is not valid,
     * or with status {@code 404 (Not Found)} if the nivelDeEscolaridade is not found,
     * or with status {@code 500 (Internal Server Error)} if the nivelDeEscolaridade couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<NivelDeEscolaridade> partialUpdateNivelDeEscolaridade(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody NivelDeEscolaridade nivelDeEscolaridade
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update NivelDeEscolaridade : {}, {}", id, nivelDeEscolaridade);
        if (nivelDeEscolaridade.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, nivelDeEscolaridade.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!nivelDeEscolaridadeRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<NivelDeEscolaridade> result = nivelDeEscolaridadeRepository
            .findById(nivelDeEscolaridade.getId())
            .map(existingNivelDeEscolaridade -> {
                updateIfPresent(existingNivelDeEscolaridade::setNome, nivelDeEscolaridade.getNome());
                updateIfPresent(existingNivelDeEscolaridade::setDescricao, nivelDeEscolaridade.getDescricao());

                return existingNivelDeEscolaridade;
            })
            .map(nivelDeEscolaridadeRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, nivelDeEscolaridade.getId().toString())
        );
    }

    /**
     * {@code GET  /nivel-de-escolaridades} : get all the Nivel De Escolaridades.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Nivel De Escolaridades in body.
     */
    @GetMapping("")
    public List<NivelDeEscolaridade> getAllNivelDeEscolaridades() {
        LOG.debug("REST request to get all NivelDeEscolaridades");
        return nivelDeEscolaridadeRepository.findAll();
    }

    /**
     * {@code GET  /nivel-de-escolaridades/:id} : get the "id" nivelDeEscolaridade.
     *
     * @param id the id of the nivelDeEscolaridade to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the nivelDeEscolaridade, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<NivelDeEscolaridade> getNivelDeEscolaridade(@PathVariable("id") Long id) {
        LOG.debug("REST request to get NivelDeEscolaridade : {}", id);
        Optional<NivelDeEscolaridade> nivelDeEscolaridade = nivelDeEscolaridadeRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(nivelDeEscolaridade);
    }

    /**
     * {@code DELETE  /nivel-de-escolaridades/:id} : delete the "id" nivelDeEscolaridade.
     *
     * @param id the id of the nivelDeEscolaridade to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNivelDeEscolaridade(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete NivelDeEscolaridade : {}", id);
        nivelDeEscolaridadeRepository.deleteById(id);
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
