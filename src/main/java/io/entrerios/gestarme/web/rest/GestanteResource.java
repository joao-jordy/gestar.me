package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.Gestante;
import io.entrerios.gestarme.repository.GestanteRepository;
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
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.PaginationUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link io.entrerios.gestarme.domain.Gestante}.
 */
@RestController
@RequestMapping("/api/gestantes")
@Transactional(rollbackFor = Exception.class)
public class GestanteResource {

    private static final Logger LOG = LoggerFactory.getLogger(GestanteResource.class);

    private static final String ENTITY_NAME = "gestante";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final GestanteRepository gestanteRepository;

    public GestanteResource(GestanteRepository gestanteRepository) {
        this.gestanteRepository = gestanteRepository;
    }

    /**
     * {@code POST  /gestantes} : Create a new gestante.
     *
     * @param gestante the gestante to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new gestante, or with status {@code 400 (Bad Request)} if the gestante already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Gestante> createGestante(@Valid @RequestBody Gestante gestante) throws URISyntaxException {
        LOG.debug("REST request to save Gestante : {}", gestante);
        if (gestante.getId() != null) {
            throw new BadRequestAlertException("A new gestante cannot already have an ID", ENTITY_NAME, "idexists");
        }
        gestante = gestanteRepository.save(gestante);
        return ResponseEntity.created(new URI("/api/gestantes/" + gestante.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, gestante.getId().toString()))
            .body(gestante);
    }

    /**
     * {@code PUT  /gestantes/:id} : Updates an existing gestante.
     *
     * @param id the id of the gestante to save.
     * @param gestante the gestante to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated gestante,
     * or with status {@code 400 (Bad Request)} if the gestante is not valid,
     * or with status {@code 500 (Internal Server Error)} if the gestante couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Gestante> updateGestante(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody Gestante gestante
    ) throws URISyntaxException {
        LOG.debug("REST request to update Gestante : {}, {}", id, gestante);
        if (gestante.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, gestante.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!gestanteRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        gestante = gestanteRepository.save(gestante);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, gestante.getId().toString()))
            .body(gestante);
    }

    /**
     * {@code PATCH  /gestantes/:id} : Partial updates given fields of an existing gestante, field will ignore if it is null
     *
     * @param id the id of the gestante to save.
     * @param gestante the gestante to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated gestante,
     * or with status {@code 400 (Bad Request)} if the gestante is not valid,
     * or with status {@code 404 (Not Found)} if the gestante is not found,
     * or with status {@code 500 (Internal Server Error)} if the gestante couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Gestante> partialUpdateGestante(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody Gestante gestante
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update Gestante : {}, {}", id, gestante);
        if (gestante.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, gestante.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!gestanteRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Gestante> result = gestanteRepository
            .findById(gestante.getId())
            .map(existingGestante -> {
                updateIfPresent(existingGestante::setDataDeCadastro, gestante.getDataDeCadastro());
                updateIfPresent(existingGestante::setNomeCompleto, gestante.getNomeCompleto());
                updateIfPresent(existingGestante::setCpf, gestante.getCpf());
                updateIfPresent(existingGestante::setRg, gestante.getRg());
                updateIfPresent(existingGestante::setDataDeNascimento, gestante.getDataDeNascimento());
                updateIfPresent(existingGestante::setEmail, gestante.getEmail());
                updateIfPresent(existingGestante::setCelular, gestante.getCelular());
                updateIfPresent(existingGestante::setTelefoneFixo, gestante.getTelefoneFixo());
                updateIfPresent(existingGestante::setLogradouro, gestante.getLogradouro());
                updateIfPresent(existingGestante::setNumero, gestante.getNumero());
                updateIfPresent(existingGestante::setComplemento, gestante.getComplemento());
                updateIfPresent(existingGestante::setBairro, gestante.getBairro());
                updateIfPresent(existingGestante::setCep, gestante.getCep());
                updateIfPresent(existingGestante::setCidade, gestante.getCidade());

                return existingGestante;
            })
            .map(gestanteRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, gestante.getId().toString())
        );
    }

    /**
     * {@code GET  /gestantes} : get all the Gestantes.
     *
     * @param pageable the pagination information.
     * @param eagerload flag to eager load entities from relationships (This is applicable for many-to-many).
     * @param filter the filter of the request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Gestantes in body.
     */
    @GetMapping("")
    public ResponseEntity<List<Gestante>> getAllGestantes(
        @org.springdoc.core.annotations.ParameterObject Pageable pageable,
        @RequestParam(name = "filter", required = false) String filter,
        @RequestParam(name = "eagerload", required = false, defaultValue = "true") boolean eagerload
    ) {
        if ("gestacao-is-null".equals(filter)) {
            LOG.debug("REST request to get all Gestantes where gestacao is null");
            return new ResponseEntity<>(
                StreamSupport.stream(gestanteRepository.findAll().spliterator(), false)
                    .filter(gestante -> gestante.getGestacao() == null)
                    .toList(),
                HttpStatus.OK
            );
        }

        if ("bebe-is-null".equals(filter)) {
            LOG.debug("REST request to get all Gestantes where bebe is null");
            return new ResponseEntity<>(
                StreamSupport.stream(gestanteRepository.findAll().spliterator(), false)
                    .filter(gestante -> gestante.getBebe() == null)
                    .toList(),
                HttpStatus.OK
            );
        }
        LOG.debug("REST request to get a page of Gestantes");
        Page<Gestante> page;
        if (eagerload) {
            page = gestanteRepository.findAllWithEagerRelationships(pageable);
        } else {
            page = gestanteRepository.findAll(pageable);
        }
        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(ServletUriComponentsBuilder.fromCurrentRequest(), page);
        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }

    /**
     * {@code GET  /gestantes/:id} : get the "id" gestante.
     *
     * @param id the id of the gestante to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the gestante, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Gestante> getGestante(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Gestante : {}", id);
        Optional<Gestante> gestante = gestanteRepository.findOneWithEagerRelationships(id);
        return ResponseUtil.wrapOrNotFound(gestante);
    }

    /**
     * {@code DELETE  /gestantes/:id} : delete the "id" gestante.
     *
     * @param id the id of the gestante to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGestante(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Gestante : {}", id);
        gestanteRepository.deleteById(id);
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
