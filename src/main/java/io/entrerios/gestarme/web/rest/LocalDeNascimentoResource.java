package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.LocalDeNascimento;
import io.entrerios.gestarme.repository.LocalDeNascimentoRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.LocalDeNascimento}.
 */
@RestController
@RequestMapping("/api/local-de-nascimentos")
@Transactional(rollbackFor = Exception.class)
public class LocalDeNascimentoResource {

    private static final Logger LOG = LoggerFactory.getLogger(LocalDeNascimentoResource.class);

    private static final String ENTITY_NAME = "localDeNascimento";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final LocalDeNascimentoRepository localDeNascimentoRepository;

    public LocalDeNascimentoResource(LocalDeNascimentoRepository localDeNascimentoRepository) {
        this.localDeNascimentoRepository = localDeNascimentoRepository;
    }

    /**
     * {@code POST  /local-de-nascimentos} : Create a new localDeNascimento.
     *
     * @param localDeNascimento the localDeNascimento to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new localDeNascimento, or with status {@code 400 (Bad Request)} if the localDeNascimento already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<LocalDeNascimento> createLocalDeNascimento(@RequestBody LocalDeNascimento localDeNascimento)
        throws URISyntaxException {
        LOG.debug("REST request to save LocalDeNascimento : {}", localDeNascimento);
        if (localDeNascimento.getId() != null) {
            throw new BadRequestAlertException("A new localDeNascimento cannot already have an ID", ENTITY_NAME, "idexists");
        }
        localDeNascimento = localDeNascimentoRepository.save(localDeNascimento);
        return ResponseEntity.created(new URI("/api/local-de-nascimentos/" + localDeNascimento.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, localDeNascimento.getId().toString()))
            .body(localDeNascimento);
    }

    /**
     * {@code PUT  /local-de-nascimentos/:id} : Updates an existing localDeNascimento.
     *
     * @param id the id of the localDeNascimento to save.
     * @param localDeNascimento the localDeNascimento to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated localDeNascimento,
     * or with status {@code 400 (Bad Request)} if the localDeNascimento is not valid,
     * or with status {@code 500 (Internal Server Error)} if the localDeNascimento couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<LocalDeNascimento> updateLocalDeNascimento(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody LocalDeNascimento localDeNascimento
    ) throws URISyntaxException {
        LOG.debug("REST request to update LocalDeNascimento : {}, {}", id, localDeNascimento);
        if (localDeNascimento.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, localDeNascimento.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!localDeNascimentoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        localDeNascimento = localDeNascimentoRepository.save(localDeNascimento);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, localDeNascimento.getId().toString()))
            .body(localDeNascimento);
    }

    /**
     * {@code PATCH  /local-de-nascimentos/:id} : Partial updates given fields of an existing localDeNascimento, field will ignore if it is null
     *
     * @param id the id of the localDeNascimento to save.
     * @param localDeNascimento the localDeNascimento to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated localDeNascimento,
     * or with status {@code 400 (Bad Request)} if the localDeNascimento is not valid,
     * or with status {@code 404 (Not Found)} if the localDeNascimento is not found,
     * or with status {@code 500 (Internal Server Error)} if the localDeNascimento couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<LocalDeNascimento> partialUpdateLocalDeNascimento(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody LocalDeNascimento localDeNascimento
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update LocalDeNascimento : {}, {}", id, localDeNascimento);
        if (localDeNascimento.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, localDeNascimento.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!localDeNascimentoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<LocalDeNascimento> result = localDeNascimentoRepository
            .findById(localDeNascimento.getId())
            .map(existingLocalDeNascimento -> {
                updateIfPresent(existingLocalDeNascimento::setNome, localDeNascimento.getNome());
                updateIfPresent(existingLocalDeNascimento::setDescricao, localDeNascimento.getDescricao());

                return existingLocalDeNascimento;
            })
            .map(localDeNascimentoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, localDeNascimento.getId().toString())
        );
    }

    /**
     * {@code GET  /local-de-nascimentos} : get all the Local De Nascimentos.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Local De Nascimentos in body.
     */
    @GetMapping("")
    public List<LocalDeNascimento> getAllLocalDeNascimentos() {
        LOG.debug("REST request to get all LocalDeNascimentos");
        return localDeNascimentoRepository.findAll();
    }

    /**
     * {@code GET  /local-de-nascimentos/:id} : get the "id" localDeNascimento.
     *
     * @param id the id of the localDeNascimento to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the localDeNascimento, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<LocalDeNascimento> getLocalDeNascimento(@PathVariable("id") Long id) {
        LOG.debug("REST request to get LocalDeNascimento : {}", id);
        Optional<LocalDeNascimento> localDeNascimento = localDeNascimentoRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(localDeNascimento);
    }

    /**
     * {@code DELETE  /local-de-nascimentos/:id} : delete the "id" localDeNascimento.
     *
     * @param id the id of the localDeNascimento to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLocalDeNascimento(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete LocalDeNascimento : {}", id);
        localDeNascimentoRepository.deleteById(id);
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
