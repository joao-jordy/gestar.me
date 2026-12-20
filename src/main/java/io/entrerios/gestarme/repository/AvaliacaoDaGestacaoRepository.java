package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.AvaliacaoDaGestacao;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the AvaliacaoDaGestacao entity.
 *
 * When extending this class, extend AvaliacaoDaGestacaoRepositoryWithBagRelationships too.
 * For more information refer to https://github.com/jhipster/generator-jhipster/issues/17990.
 */
@Repository
public interface AvaliacaoDaGestacaoRepository
    extends AvaliacaoDaGestacaoRepositoryWithBagRelationships, JpaRepository<AvaliacaoDaGestacao, Long>
{
    default Optional<AvaliacaoDaGestacao> findOneWithEagerRelationships(Long id) {
        return this.fetchBagRelationships(this.findById(id));
    }

    default List<AvaliacaoDaGestacao> findAllWithEagerRelationships() {
        return this.fetchBagRelationships(this.findAll());
    }

    default Page<AvaliacaoDaGestacao> findAllWithEagerRelationships(Pageable pageable) {
        return this.fetchBagRelationships(this.findAll(pageable));
    }
}
