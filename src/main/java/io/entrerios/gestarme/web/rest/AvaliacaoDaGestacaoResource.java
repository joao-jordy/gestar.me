package io.entrerios.gestarme.web.rest;

import io.entrerios.gestarme.domain.AvaliacaoDaGestacao;
import io.entrerios.gestarme.repository.AvaliacaoDaGestacaoRepository;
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
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.PaginationUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link io.entrerios.gestarme.domain.AvaliacaoDaGestacao}.
 */
@RestController
@RequestMapping("/api/avaliacao-da-gestacaos")
@Transactional(rollbackFor = Exception.class)
public class AvaliacaoDaGestacaoResource {

    private static final Logger LOG = LoggerFactory.getLogger(AvaliacaoDaGestacaoResource.class);

    private static final String ENTITY_NAME = "avaliacaoDaGestacao";

    @Value("${jhipster.clientApp.name:gestarme}")
    private String applicationName;

    private final AvaliacaoDaGestacaoRepository avaliacaoDaGestacaoRepository;

    public AvaliacaoDaGestacaoResource(AvaliacaoDaGestacaoRepository avaliacaoDaGestacaoRepository) {
        this.avaliacaoDaGestacaoRepository = avaliacaoDaGestacaoRepository;
    }

    /**
     * {@code POST  /avaliacao-da-gestacaos} : Create a new avaliacaoDaGestacao.
     *
     * @param avaliacaoDaGestacao the avaliacaoDaGestacao to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new avaliacaoDaGestacao, or with status {@code 400 (Bad Request)} if the avaliacaoDaGestacao already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<AvaliacaoDaGestacao> createAvaliacaoDaGestacao(@RequestBody AvaliacaoDaGestacao avaliacaoDaGestacao)
        throws URISyntaxException {
        LOG.debug("REST request to save AvaliacaoDaGestacao : {}", avaliacaoDaGestacao);
        if (avaliacaoDaGestacao.getId() != null) {
            throw new BadRequestAlertException("A new avaliacaoDaGestacao cannot already have an ID", ENTITY_NAME, "idexists");
        }
        avaliacaoDaGestacao = avaliacaoDaGestacaoRepository.save(avaliacaoDaGestacao);
        return ResponseEntity.created(new URI("/api/avaliacao-da-gestacaos/" + avaliacaoDaGestacao.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, avaliacaoDaGestacao.getId().toString()))
            .body(avaliacaoDaGestacao);
    }

    /**
     * {@code PUT  /avaliacao-da-gestacaos/:id} : Updates an existing avaliacaoDaGestacao.
     *
     * @param id the id of the avaliacaoDaGestacao to save.
     * @param avaliacaoDaGestacao the avaliacaoDaGestacao to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated avaliacaoDaGestacao,
     * or with status {@code 400 (Bad Request)} if the avaliacaoDaGestacao is not valid,
     * or with status {@code 500 (Internal Server Error)} if the avaliacaoDaGestacao couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<AvaliacaoDaGestacao> updateAvaliacaoDaGestacao(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody AvaliacaoDaGestacao avaliacaoDaGestacao
    ) throws URISyntaxException {
        LOG.debug("REST request to update AvaliacaoDaGestacao : {}, {}", id, avaliacaoDaGestacao);
        if (avaliacaoDaGestacao.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, avaliacaoDaGestacao.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!avaliacaoDaGestacaoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        avaliacaoDaGestacao = avaliacaoDaGestacaoRepository.save(avaliacaoDaGestacao);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, avaliacaoDaGestacao.getId().toString()))
            .body(avaliacaoDaGestacao);
    }

    /**
     * {@code PATCH  /avaliacao-da-gestacaos/:id} : Partial updates given fields of an existing avaliacaoDaGestacao, field will ignore if it is null
     *
     * @param id the id of the avaliacaoDaGestacao to save.
     * @param avaliacaoDaGestacao the avaliacaoDaGestacao to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated avaliacaoDaGestacao,
     * or with status {@code 400 (Bad Request)} if the avaliacaoDaGestacao is not valid,
     * or with status {@code 404 (Not Found)} if the avaliacaoDaGestacao is not found,
     * or with status {@code 500 (Internal Server Error)} if the avaliacaoDaGestacao couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<AvaliacaoDaGestacao> partialUpdateAvaliacaoDaGestacao(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody AvaliacaoDaGestacao avaliacaoDaGestacao
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update AvaliacaoDaGestacao : {}, {}", id, avaliacaoDaGestacao);
        if (avaliacaoDaGestacao.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, avaliacaoDaGestacao.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!avaliacaoDaGestacaoRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<AvaliacaoDaGestacao> result = avaliacaoDaGestacaoRepository
            .findById(avaliacaoDaGestacao.getId())
            .map(existingAvaliacaoDaGestacao -> {
                updateIfPresent(existingAvaliacaoDaGestacao::setDataDaAvaliacao, avaliacaoDaGestacao.getDataDaAvaliacao());

                return existingAvaliacaoDaGestacao;
            })
            .map(avaliacaoDaGestacaoRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, avaliacaoDaGestacao.getId().toString())
        );
    }

    /**
     * {@code GET  /avaliacao-da-gestacaos} : get all the Avaliacao Da Gestacaos.
     *
     * @param pageable the pagination information.
     * @param eagerload flag to eager load entities from relationships (This is applicable for many-to-many).
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Avaliacao Da Gestacaos in body.
     */
    @GetMapping("")
    public ResponseEntity<List<AvaliacaoDaGestacao>> getAllAvaliacaoDaGestacaos(
        @org.springdoc.core.annotations.ParameterObject Pageable pageable,
        @RequestParam(name = "eagerload", required = false, defaultValue = "true") boolean eagerload
    ) {
        LOG.debug("REST request to get a page of AvaliacaoDaGestacaos");
        Page<AvaliacaoDaGestacao> page;
        if (eagerload) {
            page = avaliacaoDaGestacaoRepository.findAllWithEagerRelationships(pageable);
        } else {
            page = avaliacaoDaGestacaoRepository.findAll(pageable);
        }
        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(ServletUriComponentsBuilder.fromCurrentRequest(), page);
        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }

    /**
     * {@code GET  /avaliacao-da-gestacaos/:id} : get the "id" avaliacaoDaGestacao.
     *
     * @param id the id of the avaliacaoDaGestacao to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the avaliacaoDaGestacao, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<AvaliacaoDaGestacao> getAvaliacaoDaGestacao(@PathVariable("id") Long id) {
        LOG.debug("REST request to get AvaliacaoDaGestacao : {}", id);
        Optional<AvaliacaoDaGestacao> avaliacaoDaGestacao = avaliacaoDaGestacaoRepository.findOneWithEagerRelationships(id);
        return ResponseUtil.wrapOrNotFound(avaliacaoDaGestacao);
    }

    /**
     * {@code DELETE  /avaliacao-da-gestacaos/:id} : delete the "id" avaliacaoDaGestacao.
     *
     * @param id the id of the avaliacaoDaGestacao to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAvaliacaoDaGestacao(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete AvaliacaoDaGestacao : {}", id);
        avaliacaoDaGestacaoRepository.deleteById(id);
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
