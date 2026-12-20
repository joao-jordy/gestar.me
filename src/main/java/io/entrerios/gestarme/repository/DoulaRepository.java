package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.Doula;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Doula entity.
 */
@SuppressWarnings("unused")
@Repository
public interface DoulaRepository extends JpaRepository<Doula, Long> {}
