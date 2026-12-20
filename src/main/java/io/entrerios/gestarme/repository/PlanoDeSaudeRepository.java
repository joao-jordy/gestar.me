package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.PlanoDeSaude;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the PlanoDeSaude entity.
 */
@SuppressWarnings("unused")
@Repository
public interface PlanoDeSaudeRepository extends JpaRepository<PlanoDeSaude, Long> {}
