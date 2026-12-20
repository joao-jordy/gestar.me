package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.TipoSanguineo;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the TipoSanguineo entity.
 */
@SuppressWarnings("unused")
@Repository
public interface TipoSanguineoRepository extends JpaRepository<TipoSanguineo, Long> {}
