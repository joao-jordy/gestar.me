package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.UnidadeFederativa;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the UnidadeFederativa entity.
 */
@SuppressWarnings("unused")
@Repository
public interface UnidadeFederativaRepository extends JpaRepository<UnidadeFederativa, Long> {}
