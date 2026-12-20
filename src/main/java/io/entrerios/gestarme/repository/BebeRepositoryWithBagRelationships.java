package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.Bebe;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;

public interface BebeRepositoryWithBagRelationships {
    Optional<Bebe> fetchBagRelationships(Optional<Bebe> bebe);

    List<Bebe> fetchBagRelationships(List<Bebe> bebes);

    Page<Bebe> fetchBagRelationships(Page<Bebe> bebes);
}
