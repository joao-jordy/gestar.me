package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.AntecedenteDeSaude;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the AntecedenteDeSaude entity.
 */
@Repository
public interface AntecedenteDeSaudeRepository extends JpaRepository<AntecedenteDeSaude, Long> {
    default Optional<AntecedenteDeSaude> findOneWithEagerRelationships(Long id) {
        return this.findOneWithToOneRelationships(id);
    }

    default List<AntecedenteDeSaude> findAllWithEagerRelationships() {
        return this.findAllWithToOneRelationships();
    }

    default Page<AntecedenteDeSaude> findAllWithEagerRelationships(Pageable pageable) {
        return this.findAllWithToOneRelationships(pageable);
    }

    @Query(
        value = "select antecedenteDeSaude from AntecedenteDeSaude antecedenteDeSaude left join fetch antecedenteDeSaude.grauDeParentesco",
        countQuery = "select count(antecedenteDeSaude) from AntecedenteDeSaude antecedenteDeSaude"
    )
    Page<AntecedenteDeSaude> findAllWithToOneRelationships(Pageable pageable);

    @Query("select antecedenteDeSaude from AntecedenteDeSaude antecedenteDeSaude left join fetch antecedenteDeSaude.grauDeParentesco")
    List<AntecedenteDeSaude> findAllWithToOneRelationships();

    @Query(
        "select antecedenteDeSaude from AntecedenteDeSaude antecedenteDeSaude left join fetch antecedenteDeSaude.grauDeParentesco where antecedenteDeSaude.id =:id"
    )
    Optional<AntecedenteDeSaude> findOneWithToOneRelationships(@Param("id") Long id);
}
