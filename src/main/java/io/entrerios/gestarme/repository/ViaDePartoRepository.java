package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.ViaDeParto;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the ViaDeParto entity.
 */
@SuppressWarnings("unused")
@Repository
public interface ViaDePartoRepository extends JpaRepository<ViaDeParto, Long> {}
