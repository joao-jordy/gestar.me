package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.NivelDeEscolaridade;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the NivelDeEscolaridade entity.
 */
@SuppressWarnings("unused")
@Repository
public interface NivelDeEscolaridadeRepository extends JpaRepository<NivelDeEscolaridade, Long> {}
