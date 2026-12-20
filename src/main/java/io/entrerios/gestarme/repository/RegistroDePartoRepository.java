package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.RegistroDeParto;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the RegistroDeParto entity.
 *
 * When extending this class, extend RegistroDePartoRepositoryWithBagRelationships too.
 * For more information refer to https://github.com/jhipster/generator-jhipster/issues/17990.
 */
@Repository
public interface RegistroDePartoRepository extends RegistroDePartoRepositoryWithBagRelationships, JpaRepository<RegistroDeParto, Long> {
    default Optional<RegistroDeParto> findOneWithEagerRelationships(Long id) {
        return this.fetchBagRelationships(this.findOneWithToOneRelationships(id));
    }

    default List<RegistroDeParto> findAllWithEagerRelationships() {
        return this.fetchBagRelationships(this.findAllWithToOneRelationships());
    }

    default Page<RegistroDeParto> findAllWithEagerRelationships(Pageable pageable) {
        return this.fetchBagRelationships(this.findAllWithToOneRelationships(pageable));
    }

    @Query(
        value = "select registroDeParto from RegistroDeParto registroDeParto left join fetch registroDeParto.viaDePartoDesejada left join fetch registroDeParto.viaDePartoRealizada left join fetch registroDeParto.bebe left join fetch registroDeParto.doula left join fetch registroDeParto.obstetra left join fetch registroDeParto.pediatra left join fetch registroDeParto.hospital left join fetch registroDeParto.posicaoDeParto left join fetch registroDeParto.localDeNascimento",
        countQuery = "select count(registroDeParto) from RegistroDeParto registroDeParto"
    )
    Page<RegistroDeParto> findAllWithToOneRelationships(Pageable pageable);

    @Query(
        "select registroDeParto from RegistroDeParto registroDeParto left join fetch registroDeParto.viaDePartoDesejada left join fetch registroDeParto.viaDePartoRealizada left join fetch registroDeParto.bebe left join fetch registroDeParto.doula left join fetch registroDeParto.obstetra left join fetch registroDeParto.pediatra left join fetch registroDeParto.hospital left join fetch registroDeParto.posicaoDeParto left join fetch registroDeParto.localDeNascimento"
    )
    List<RegistroDeParto> findAllWithToOneRelationships();

    @Query(
        "select registroDeParto from RegistroDeParto registroDeParto left join fetch registroDeParto.viaDePartoDesejada left join fetch registroDeParto.viaDePartoRealizada left join fetch registroDeParto.bebe left join fetch registroDeParto.doula left join fetch registroDeParto.obstetra left join fetch registroDeParto.pediatra left join fetch registroDeParto.hospital left join fetch registroDeParto.posicaoDeParto left join fetch registroDeParto.localDeNascimento where registroDeParto.id =:id"
    )
    Optional<RegistroDeParto> findOneWithToOneRelationships(@Param("id") Long id);
}
