package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.Medico;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Medico entity.
 */
@Repository
public interface MedicoRepository extends JpaRepository<Medico, Long> {
    default Optional<Medico> findOneWithEagerRelationships(Long id) {
        return this.findOneWithToOneRelationships(id);
    }

    default List<Medico> findAllWithEagerRelationships() {
        return this.findAllWithToOneRelationships();
    }

    default Page<Medico> findAllWithEagerRelationships(Pageable pageable) {
        return this.findAllWithToOneRelationships(pageable);
    }

    @Query(
        value = "select medico from Medico medico left join fetch medico.especialidadeMedica",
        countQuery = "select count(medico) from Medico medico"
    )
    Page<Medico> findAllWithToOneRelationships(Pageable pageable);

    @Query("select medico from Medico medico left join fetch medico.especialidadeMedica")
    List<Medico> findAllWithToOneRelationships();

    @Query("select medico from Medico medico left join fetch medico.especialidadeMedica where medico.id =:id")
    Optional<Medico> findOneWithToOneRelationships(@Param("id") Long id);
}
