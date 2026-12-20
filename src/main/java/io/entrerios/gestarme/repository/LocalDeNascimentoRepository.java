package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.LocalDeNascimento;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the LocalDeNascimento entity.
 */
@SuppressWarnings("unused")
@Repository
public interface LocalDeNascimentoRepository extends JpaRepository<LocalDeNascimento, Long> {}
