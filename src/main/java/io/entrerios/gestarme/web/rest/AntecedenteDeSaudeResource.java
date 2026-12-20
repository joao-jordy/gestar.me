package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.AntecedenteDeSaude;
import io.entrerios.gestarme.repository.AntecedenteDeSaudeRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.AntecedenteDeSaude}.
 */
@RestController
@RequestMapping("/api/antecedente-de-saudes")
@Transactional(rollbackFor = Exception.class)
public class AntecedenteDeSaudeResource {

    private static final Logger LOG = LoggerFactory.getLogger(AntecedenteDeSaudeResource.class);

    private static final String ENTITY_NAME = "antecedenteDeSaude";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final AntecedenteDeSaudeRepository antecedenteDeSaudeRepository;

    public AntecedenteDeSaudeResource(AntecedenteDeSaudeRepository antecedenteDeSaudeRepository) {
        this.antecedenteDeSaudeRepository = antecedenteDeSaudeRepository;
    }

    /**
     * {@code POST  /antecedente-de-saudes} : Create a new antecedenteDeSaude.
     *
     * @param antecedenteDeSaude the antecedenteDeSaude to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new antecedenteDeSaude, or with status {@code 400 (Bad Request)} if the antecedenteDeSaude already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<AntecedenteDeSaude> createAntecedenteDeSaude(@Valid @RequestBody AntecedenteDeSaude antecedenteDeSaude)
        throws URISyntaxException {
        LOG.debug("REST request to save AntecedenteDeSaude : {}", antecedenteDeSaude);
        if (antecedenteDeSaude.getId() != null) {
            throw new BadRequestAlertException("A new antecedenteDeSaude cannot already have an ID", ENTITY_NAME, "idexists");
        }
        antecedenteDeSaude = antecedenteDeSaudeRepository.save(antecedenteDeSaude);
        return ResponseEntity.created(new URI("/api/antecedente-de-saudes/" + antecedenteDeSaude.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, antecedenteDeSaude.getId().toString()))
            .body(antecedenteDeSaude);
    }

    /**
     * {@code PUT  /antecedente-de-saudes/:id} : Updates an existing antecedenteDeSaude.
     *
     * @param id the id of the antecedenteDeSaude to save.
     * @param antecedenteDeSaude the antecedenteDeSaude to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated antecedenteDeSaude,
     * or with status {@code 400 (Bad Request)} if the antecedenteDeSaude is not valid,
     * or with status {@code 500 (Internal Server Error)} if the antecedenteDeSaude couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<AntecedenteDeSaude> updateAntecedenteDeSaude(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody AntecedenteDeSaude antecedenteDeSaude
    ) throws URISyntaxException {
        LOG.debug("REST request to update AntecedenteDeSaude : {}, {}", id, antecedenteDeSaude);
        if (antecedenteDeSaude.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, antecedenteDeSaude.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!antecedenteDeSaudeRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        antecedenteDeSaude = antecedenteDeSaudeRepository.save(antecedenteDeSaude);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, antecedenteDeSaude.getId().toString()))
            .body(antecedenteDeSaude);
    }

    /**
     * {@code PATCH  /antecedente-de-saudes/:id} : Partial updates given fields of an existing antecedenteDeSaude, field will ignore if it is null
     *
     * @param id the id of the antecedenteDeSaude to save.
     * @param antecedenteDeSaude the antecedenteDeSaude to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated antecedenteDeSaude,
     * or with status {@code 400 (Bad Request)} if the antecedenteDeSaude is not valid,
     * or with status {@code 404 (Not Found)} if the antecedenteDeSaude is not found,
     * or with status {@code 500 (Internal Server Error)} if the antecedenteDeSaude couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<AntecedenteDeSaude> partialUpdateAntecedenteDeSaude(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody AntecedenteDeSaude antecedenteDeSaude
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update AntecedenteDeSaude : {}, {}", id, antecedenteDeSaude);
        if (antecedenteDeSaude.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, antecedenteDeSaude.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!antecedenteDeSaudeRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<AntecedenteDeSaude> result = antecedenteDeSaudeRepository
            .findById(antecedenteDeSaude.getId())
            .map(existingAntecedenteDeSaude -> {
                updateIfPresent(existingAntecedenteDeSaude::setNome, antecedenteDeSaude.getNome());
                updateIfPresent(existingAntecedenteDeSaude::setDescricao, antecedenteDeSaude.getDescricao());

                return existingAntecedenteDeSaude;
            })
            .map(antecedenteDeSaudeRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, antecedenteDeSaude.getId().toString())
        );
    }

    /**
     * {@code GET  /antecedente-de-saudes} : get all the Antecedente De Saudes.
     *
     * @param eagerload flag to eager load entities from relationships (This is applicable for many-to-many).
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Antecedente De Saudes in body.
     */
    @GetMapping("")
    public List<AntecedenteDeSaude> getAllAntecedenteDeSaudes(
        @RequestParam(name = "eagerload", required = false, defaultValue = "true") boolean eagerload
    ) {
        LOG.debug("REST request to get all AntecedenteDeSaudes");
        if (eagerload) {
            return antecedenteDeSaudeRepository.findAllWithEagerRelationships();
        } else {
            return antecedenteDeSaudeRepository.findAll();
        }
    }

    /**
     * {@code GET  /antecedente-de-saudes/:id} : get the "id" antecedenteDeSaude.
     *
     * @param id the id of the antecedenteDeSaude to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the antecedenteDeSaude, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<AntecedenteDeSaude> getAntecedenteDeSaude(@PathVariable("id") Long id) {
        LOG.debug("REST request to get AntecedenteDeSaude : {}", id);
        Optional<AntecedenteDeSaude> antecedenteDeSaude = antecedenteDeSaudeRepository.findOneWithEagerRelationships(id);
        return ResponseUtil.wrapOrNotFound(antecedenteDeSaude);
    }

    /**
     * {@code DELETE  /antecedente-de-saudes/:id} : delete the "id" antecedenteDeSaude.
     *
     * @param id the id of the antecedenteDeSaude to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAntecedenteDeSaude(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete AntecedenteDeSaude : {}", id);
        antecedenteDeSaudeRepository.deleteById(id);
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
