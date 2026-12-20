package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.GrauDeParentesco;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the GrauDeParentesco entity.
 */
@SuppressWarnings("unused")
@Repository
public interface GrauDeParentescoRepository extends JpaRepository<GrauDeParentesco, Long> {}
