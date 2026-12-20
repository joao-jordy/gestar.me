package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.Gestacao;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Gestacao entity.
 */
@Repository
public interface GestacaoRepository extends JpaRepository<Gestacao, Long> {
    default Optional<Gestacao> findOneWithEagerRelationships(Long id) {
        return this.findOneWithToOneRelationships(id);
    }

    default List<Gestacao> findAllWithEagerRelationships() {
        return this.findAllWithToOneRelationships();
    }

    default Page<Gestacao> findAllWithEagerRelationships(Pageable pageable) {
        return this.findAllWithToOneRelationships(pageable);
    }

    @Query(
        value = "select gestacao from Gestacao gestacao left join fetch gestacao.gestante",
        countQuery = "select count(gestacao) from Gestacao gestacao"
    )
    Page<Gestacao> findAllWithToOneRelationships(Pageable pageable);

    @Query("select gestacao from Gestacao gestacao left join fetch gestacao.gestante")
    List<Gestacao> findAllWithToOneRelationships();

    @Query("select gestacao from Gestacao gestacao left join fetch gestacao.gestante where gestacao.id =:id")
    Optional<Gestacao> findOneWithToOneRelationships(@Param("id") Long id);
}
