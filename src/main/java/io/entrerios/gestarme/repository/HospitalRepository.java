package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.Hospital;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Hospital entity.
 */
@Repository
public interface HospitalRepository extends JpaRepository<Hospital, Long> {
    default Optional<Hospital> findOneWithEagerRelationships(Long id) {
        return this.findOneWithToOneRelationships(id);
    }

    default List<Hospital> findAllWithEagerRelationships() {
        return this.findAllWithToOneRelationships();
    }

    default Page<Hospital> findAllWithEagerRelationships(Pageable pageable) {
        return this.findAllWithToOneRelationships(pageable);
    }

    @Query(
        value = "select hospital from Hospital hospital left join fetch hospital.unidadeFederativa",
        countQuery = "select count(hospital) from Hospital hospital"
    )
    Page<Hospital> findAllWithToOneRelationships(Pageable pageable);

    @Query("select hospital from Hospital hospital left join fetch hospital.unidadeFederativa")
    List<Hospital> findAllWithToOneRelationships();

    @Query("select hospital from Hospital hospital left join fetch hospital.unidadeFederativa where hospital.id =:id")
    Optional<Hospital> findOneWithToOneRelationships(@Param("id") Long id);
}
