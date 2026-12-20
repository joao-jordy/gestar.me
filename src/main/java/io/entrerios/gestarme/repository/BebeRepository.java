package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.Bebe;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Bebe entity.
 *
 * When extending this class, extend BebeRepositoryWithBagRelationships too.
 * For more information refer to https://github.com/jhipster/generator-jhipster/issues/17990.
 */
@Repository
public interface BebeRepository extends BebeRepositoryWithBagRelationships, JpaRepository<Bebe, Long> {
    default Optional<Bebe> findOneWithEagerRelationships(Long id) {
        return this.fetchBagRelationships(this.findOneWithToOneRelationships(id));
    }

    default List<Bebe> findAllWithEagerRelationships() {
        return this.fetchBagRelationships(this.findAllWithToOneRelationships());
    }

    default Page<Bebe> findAllWithEagerRelationships(Pageable pageable) {
        return this.fetchBagRelationships(this.findAllWithToOneRelationships(pageable));
    }

    @Query(
        value = "select bebe from Bebe bebe left join fetch bebe.gestante left join fetch bebe.tipoSanguineo left join fetch bebe.sexo",
        countQuery = "select count(bebe) from Bebe bebe"
    )
    Page<Bebe> findAllWithToOneRelationships(Pageable pageable);

    @Query("select bebe from Bebe bebe left join fetch bebe.gestante left join fetch bebe.tipoSanguineo left join fetch bebe.sexo")
    List<Bebe> findAllWithToOneRelationships();

    @Query(
        "select bebe from Bebe bebe left join fetch bebe.gestante left join fetch bebe.tipoSanguineo left join fetch bebe.sexo where bebe.id =:id"
    )
    Optional<Bebe> findOneWithToOneRelationships(@Param("id") Long id);
}
