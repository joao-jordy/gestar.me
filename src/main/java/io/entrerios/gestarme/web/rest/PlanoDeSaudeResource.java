package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.PlanoDeSaude;
import io.entrerios.gestarme.repository.PlanoDeSaudeRepository;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.PlanoDeSaude}.
 */
@RestController
@RequestMapping("/api/plano-de-saudes")
@Transactional(rollbackFor = Exception.class)
public class PlanoDeSaudeResource {

    private static final Logger LOG = LoggerFactory.getLogger(PlanoDeSaudeResource.class);

    private static final String ENTITY_NAME = "planoDeSaude";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final PlanoDeSaudeRepository planoDeSaudeRepository;

    public PlanoDeSaudeResource(PlanoDeSaudeRepository planoDeSaudeRepository) {
        this.planoDeSaudeRepository = planoDeSaudeRepository;
    }

    /**
     * {@code POST  /plano-de-saudes} : Create a new planoDeSaude.
     *
     * @param planoDeSaude the planoDeSaude to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new planoDeSaude, or with status {@code 400 (Bad Request)} if the planoDeSaude already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<PlanoDeSaude> createPlanoDeSaude(@RequestBody PlanoDeSaude planoDeSaude) throws URISyntaxException {
        LOG.debug("REST request to save PlanoDeSaude : {}", planoDeSaude);
        if (planoDeSaude.getId() != null) {
            throw new BadRequestAlertException("A new planoDeSaude cannot already have an ID", ENTITY_NAME, "idexists");
        }
        planoDeSaude = planoDeSaudeRepository.save(planoDeSaude);
        return ResponseEntity.created(new URI("/api/plano-de-saudes/" + planoDeSaude.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, planoDeSaude.getId().toString()))
            .body(planoDeSaude);
    }

    /**
     * {@code PUT  /plano-de-saudes/:id} : Updates an existing planoDeSaude.
     *
     * @param id the id of the planoDeSaude to save.
     * @param planoDeSaude the planoDeSaude to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated planoDeSaude,
     * or with status {@code 400 (Bad Request)} if the planoDeSaude is not valid,
     * or with status {@code 500 (Internal Server Error)} if the planoDeSaude couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<PlanoDeSaude> updatePlanoDeSaude(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody PlanoDeSaude planoDeSaude
    ) throws URISyntaxException {
        LOG.debug("REST request to update PlanoDeSaude : {}, {}", id, planoDeSaude);
        if (planoDeSaude.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, planoDeSaude.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!planoDeSaudeRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        planoDeSaude = planoDeSaudeRepository.save(planoDeSaude);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, planoDeSaude.getId().toString()))
            .body(planoDeSaude);
    }

    /**
     * {@code PATCH  /plano-de-saudes/:id} : Partial updates given fields of an existing planoDeSaude, field will ignore if it is null
     *
     * @param id the id of the planoDeSaude to save.
     * @param planoDeSaude the planoDeSaude to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated planoDeSaude,
     * or with status {@code 400 (Bad Request)} if the planoDeSaude is not valid,
     * or with status {@code 404 (Not Found)} if the planoDeSaude is not found,
     * or with status {@code 500 (Internal Server Error)} if the planoDeSaude couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<PlanoDeSaude> partialUpdatePlanoDeSaude(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody PlanoDeSaude planoDeSaude
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update PlanoDeSaude : {}, {}", id, planoDeSaude);
        if (planoDeSaude.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, planoDeSaude.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!planoDeSaudeRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<PlanoDeSaude> result = planoDeSaudeRepository
            .findById(planoDeSaude.getId())
            .map(existingPlanoDeSaude -> {
                updateIfPresent(existingPlanoDeSaude::setNome, planoDeSaude.getNome());
                updateIfPresent(existingPlanoDeSaude::setCodigo, planoDeSaude.getCodigo());
                updateIfPresent(existingPlanoDeSaude::setDescricao, planoDeSaude.getDescricao());

                return existingPlanoDeSaude;
            })
            .map(planoDeSaudeRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, planoDeSaude.getId().toString())
        );
    }

    /**
     * {@code GET  /plano-de-saudes} : get all the Plano De Saudes.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Plano De Saudes in body.
     */
    @GetMapping("")
    public List<PlanoDeSaude> getAllPlanoDeSaudes() {
        LOG.debug("REST request to get all PlanoDeSaudes");
        return planoDeSaudeRepository.findAll();
    }

    /**
     * {@code GET  /plano-de-saudes/:id} : get the "id" planoDeSaude.
     *
     * @param id the id of the planoDeSaude to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the planoDeSaude, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<PlanoDeSaude> getPlanoDeSaude(@PathVariable("id") Long id) {
        LOG.debug("REST request to get PlanoDeSaude : {}", id);
        Optional<PlanoDeSaude> planoDeSaude = planoDeSaudeRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(planoDeSaude);
    }

    /**
     * {@code DELETE  /plano-de-saudes/:id} : delete the "id" planoDeSaude.
     *
     * @param id the id of the planoDeSaude to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlanoDeSaude(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete PlanoDeSaude : {}", id);
        planoDeSaudeRepository.deleteById(id);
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
