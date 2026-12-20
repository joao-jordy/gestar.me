package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.Bebe;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.HashMap;
import java.util.List;
import java.util.Optional;
import java.util.stream.IntStream;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;

/**
 * Utility repository to load bag relationships based on https://vladmihalcea.com/hibernate-multiplebagfetchexception/
 */
public class BebeRepositoryWithBagRelationshipsImpl implements BebeRepositoryWithBagRelationships {

    private static final String ID_PARAMETER = "id";
    private static final String BEBES_PARAMETER = "bebes";

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Optional<Bebe> fetchBagRelationships(Optional<Bebe> bebe) {
        return bebe.map(this::fetchAspectoDoRecemNascidos);
    }

    @Override
    public Page<Bebe> fetchBagRelationships(Page<Bebe> bebes) {
        return new PageImpl<>(fetchBagRelationships(bebes.getContent()), bebes.getPageable(), bebes.getTotalElements());
    }

    @Override
    public List<Bebe> fetchBagRelationships(List<Bebe> bebes) {
        return Optional.of(bebes).map(this::fetchAspectoDoRecemNascidos).orElse(List.of());
    }

    Bebe fetchAspectoDoRecemNascidos(Bebe result) {
        return entityManager
            .createQuery("select bebe from Bebe bebe left join fetch bebe.aspectoDoRecemNascidos where bebe.id = :id", Bebe.class)
            .setParameter(ID_PARAMETER, result.getId())
            .getSingleResult();
    }

    List<Bebe> fetchAspectoDoRecemNascidos(List<Bebe> bebes) {
        HashMap<Object, Integer> order = new HashMap<>();
        IntStream.range(0, bebes.size()).forEach(index -> order.put(bebes.get(index).getId(), index));
        List<Bebe> result = entityManager
            .createQuery("select bebe from Bebe bebe left join fetch bebe.aspectoDoRecemNascidos where bebe in :bebes", Bebe.class)
            .setParameter(BEBES_PARAMETER, bebes)
            .getResultList();
        result.sort((o1, o2) -> Integer.compare(order.get(o1.getId()), order.get(o2.getId())));
        return result;
    }
}
