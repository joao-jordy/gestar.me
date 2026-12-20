package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.IntercorrenciaDaGestacao;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the IntercorrenciaDaGestacao entity.
 */
@SuppressWarnings("unused")
@Repository
public interface IntercorrenciaDaGestacaoRepository extends JpaRepository<IntercorrenciaDaGestacao, Long> {}
