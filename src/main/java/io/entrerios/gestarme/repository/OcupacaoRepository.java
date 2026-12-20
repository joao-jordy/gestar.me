package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.Ocupacao;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Ocupacao entity.
 */
@SuppressWarnings("unused")
@Repository
public interface OcupacaoRepository extends JpaRepository<Ocupacao, Long> {}
