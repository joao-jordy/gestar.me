package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.Sexo;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Sexo entity.
 */
@SuppressWarnings("unused")
@Repository
public interface SexoRepository extends JpaRepository<Sexo, Long> {}
