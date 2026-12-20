package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.PosicaoDeParto;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the PosicaoDeParto entity.
 */
@SuppressWarnings("unused")
@Repository
public interface PosicaoDePartoRepository extends JpaRepository<PosicaoDeParto, Long> {}
