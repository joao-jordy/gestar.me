package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.Gestante;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Gestante entity.
 */
@Repository
public interface GestanteRepository extends JpaRepository<Gestante, Long> {
    default Optional<Gestante> findOneWithEagerRelationships(Long id) {
        return this.findOneWithToOneRelationships(id);
    }

    default List<Gestante> findAllWithEagerRelationships() {
        return this.findAllWithToOneRelationships();
    }

    default Page<Gestante> findAllWithEagerRelationships(Pageable pageable) {
        return this.findAllWithToOneRelationships(pageable);
    }

    @Query(
        value = "select gestante from Gestante gestante left join fetch gestante.profissao left join fetch gestante.ocupacao left join fetch gestante.nivelDeEscolaridade left join fetch gestante.planoDeSaude left join fetch gestante.tipoSanguineo left join fetch gestante.estadoCivil left join fetch gestante.unidadeFederativa",
        countQuery = "select count(gestante) from Gestante gestante"
    )
    Page<Gestante> findAllWithToOneRelationships(Pageable pageable);

    @Query(
        "select gestante from Gestante gestante left join fetch gestante.profissao left join fetch gestante.ocupacao left join fetch gestante.nivelDeEscolaridade left join fetch gestante.planoDeSaude left join fetch gestante.tipoSanguineo left join fetch gestante.estadoCivil left join fetch gestante.unidadeFederativa"
    )
    List<Gestante> findAllWithToOneRelationships();

    @Query(
        "select gestante from Gestante gestante left join fetch gestante.profissao left join fetch gestante.ocupacao left join fetch gestante.nivelDeEscolaridade left join fetch gestante.planoDeSaude left join fetch gestante.tipoSanguineo left join fetch gestante.estadoCivil left join fetch gestante.unidadeFederativa where gestante.id =:id"
    )
    Optional<Gestante> findOneWithToOneRelationships(@Param("id") Long id);
}
