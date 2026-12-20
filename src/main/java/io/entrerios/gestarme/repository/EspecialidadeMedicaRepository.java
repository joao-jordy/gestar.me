package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.EspecialidadeMedica;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the EspecialidadeMedica entity.
 */
@SuppressWarnings("unused")
@Repository
public interface EspecialidadeMedicaRepository extends JpaRepository<EspecialidadeMedica, Long> {}
