package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.Hospital;
import io.entrerios.gestarme.repository.HospitalRepository;
import io.entrerios.gestarme.web.rest.errors.BadRequestAlertException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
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
 * REST controller for managing {@link io.entrerios.gestarme.domain.Hospital}.
 */
@RestController
@RequestMapping("/api/hospitals")
@Transactional(rollbackFor = Exception.class)
public class HospitalResource {

    private static final Logger LOG = LoggerFactory.getLogger(HospitalResource.class);

    private static final String ENTITY_NAME = "hospital";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final HospitalRepository hospitalRepository;

    public HospitalResource(HospitalRepository hospitalRepository) {
        this.hospitalRepository = hospitalRepository;
    }

    /**
     * {@code POST  /hospitals} : Create a new hospital.
     *
     * @param hospital the hospital to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new hospital, or with status {@code 400 (Bad Request)} if the hospital already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Hospital> createHospital(@Valid @RequestBody Hospital hospital) throws URISyntaxException {
        LOG.debug("REST request to save Hospital : {}", hospital);
        if (hospital.getId() != null) {
            throw new BadRequestAlertException("A new hospital cannot already have an ID", ENTITY_NAME, "idexists");
        }
        hospital = hospitalRepository.save(hospital);
        return ResponseEntity.created(new URI("/api/hospitals/" + hospital.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, hospital.getId().toString()))
            .body(hospital);
    }

    /**
     * {@code PUT  /hospitals/:id} : Updates an existing hospital.
     *
     * @param id the id of the hospital to save.
     * @param hospital the hospital to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated hospital,
     * or with status {@code 400 (Bad Request)} if the hospital is not valid,
     * or with status {@code 500 (Internal Server Error)} if the hospital couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Hospital> updateHospital(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody Hospital hospital
    ) throws URISyntaxException {
        LOG.debug("REST request to update Hospital : {}, {}", id, hospital);
        if (hospital.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, hospital.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!hospitalRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        hospital = hospitalRepository.save(hospital);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, hospital.getId().toString()))
            .body(hospital);
    }

    /**
     * {@code PATCH  /hospitals/:id} : Partial updates given fields of an existing hospital, field will ignore if it is null
     *
     * @param id the id of the hospital to save.
     * @param hospital the hospital to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated hospital,
     * or with status {@code 400 (Bad Request)} if the hospital is not valid,
     * or with status {@code 404 (Not Found)} if the hospital is not found,
     * or with status {@code 500 (Internal Server Error)} if the hospital couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Hospital> partialUpdateHospital(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody Hospital hospital
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update Hospital : {}, {}", id, hospital);
        if (hospital.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, hospital.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!hospitalRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Hospital> result = hospitalRepository
            .findById(hospital.getId())
            .map(existingHospital -> {
                updateIfPresent(existingHospital::setNome, hospital.getNome());
                updateIfPresent(existingHospital::setDescricao, hospital.getDescricao());
                updateIfPresent(existingHospital::setLogradouro, hospital.getLogradouro());
                updateIfPresent(existingHospital::setNumero, hospital.getNumero());
                updateIfPresent(existingHospital::setComplemento, hospital.getComplemento());
                updateIfPresent(existingHospital::setBairro, hospital.getBairro());
                updateIfPresent(existingHospital::setCep, hospital.getCep());
                updateIfPresent(existingHospital::setCidade, hospital.getCidade());

                return existingHospital;
            })
            .map(hospitalRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, hospital.getId().toString())
        );
    }

    /**
     * {@code GET  /hospitals} : get all the Hospitals.
     *
     * @param eagerload flag to eager load entities from relationships (This is applicable for many-to-many).
     * @param filter the filter of the request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Hospitals in body.
     */
    @GetMapping("")
    public List<Hospital> getAllHospitals(
        @RequestParam(name = "filter", required = false) String filter,
        @RequestParam(name = "eagerload", required = false, defaultValue = "true") boolean eagerload
    ) {
        if ("registrodeparto-is-null".equals(filter)) {
            LOG.debug("REST request to get all Hospitals where registroDeParto is null");
            return StreamSupport.stream(hospitalRepository.findAll().spliterator(), false)
                .filter(hospital -> hospital.getRegistroDeParto() == null)
                .toList();
        }
        LOG.debug("REST request to get all Hospitals");
        if (eagerload) {
            return hospitalRepository.findAllWithEagerRelationships();
        } else {
            return hospitalRepository.findAll();
        }
    }

    /**
     * {@code GET  /hospitals/:id} : get the "id" hospital.
     *
     * @param id the id of the hospital to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the hospital, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Hospital> getHospital(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Hospital : {}", id);
        Optional<Hospital> hospital = hospitalRepository.findOneWithEagerRelationships(id);
        return ResponseUtil.wrapOrNotFound(hospital);
    }

    /**
     * {@code DELETE  /hospitals/:id} : delete the "id" hospital.
     *
     * @param id the id of the hospital to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteHospital(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Hospital : {}", id);
        hospitalRepository.deleteById(id);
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
