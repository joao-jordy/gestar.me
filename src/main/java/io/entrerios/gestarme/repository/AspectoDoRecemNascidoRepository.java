package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.AspectoDoRecemNascido;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the AspectoDoRecemNascido entity.
 */
@SuppressWarnings("unused")
@Repository
public interface AspectoDoRecemNascidoRepository extends JpaRepository<AspectoDoRecemNascido, Long> {}
