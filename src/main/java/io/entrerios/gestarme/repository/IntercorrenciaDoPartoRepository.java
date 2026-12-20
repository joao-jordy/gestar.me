package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.IntercorrenciaDoParto;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the IntercorrenciaDoParto entity.
 */
@SuppressWarnings("unused")
@Repository
public interface IntercorrenciaDoPartoRepository extends JpaRepository<IntercorrenciaDoParto, Long> {}
