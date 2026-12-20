package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.IndicacaoDeCesarea;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the IndicacaoDeCesarea entity.
 */
@SuppressWarnings("unused")
@Repository
public interface IndicacaoDeCesareaRepository extends JpaRepository<IndicacaoDeCesarea, Long> {}
