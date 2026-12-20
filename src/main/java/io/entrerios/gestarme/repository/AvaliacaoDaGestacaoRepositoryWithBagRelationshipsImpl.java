package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.AvaliacaoDaGestacao;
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
public class AvaliacaoDaGestacaoRepositoryWithBagRelationshipsImpl implements AvaliacaoDaGestacaoRepositoryWithBagRelationships {

    private static final String ID_PARAMETER = "id";
    private static final String AVALIACAODAGESTACAOS_PARAMETER = "avaliacaoDaGestacaos";

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Optional<AvaliacaoDaGestacao> fetchBagRelationships(Optional<AvaliacaoDaGestacao> avaliacaoDaGestacao) {
        return avaliacaoDaGestacao.map(this::fetchAntecedenteDeSaudes);
    }

    @Override
    public Page<AvaliacaoDaGestacao> fetchBagRelationships(Page<AvaliacaoDaGestacao> avaliacaoDaGestacaos) {
        return new PageImpl<>(
            fetchBagRelationships(avaliacaoDaGestacaos.getContent()),
            avaliacaoDaGestacaos.getPageable(),
            avaliacaoDaGestacaos.getTotalElements()
        );
    }

    @Override
    public List<AvaliacaoDaGestacao> fetchBagRelationships(List<AvaliacaoDaGestacao> avaliacaoDaGestacaos) {
        return Optional.of(avaliacaoDaGestacaos).map(this::fetchAntecedenteDeSaudes).orElse(List.of());
    }

    AvaliacaoDaGestacao fetchAntecedenteDeSaudes(AvaliacaoDaGestacao result) {
        return entityManager
            .createQuery(
                "select avaliacaoDaGestacao from AvaliacaoDaGestacao avaliacaoDaGestacao left join fetch avaliacaoDaGestacao.antecedenteDeSaudes where avaliacaoDaGestacao.id = :id",
                AvaliacaoDaGestacao.class
            )
            .setParameter(ID_PARAMETER, result.getId())
            .getSingleResult();
    }

    List<AvaliacaoDaGestacao> fetchAntecedenteDeSaudes(List<AvaliacaoDaGestacao> avaliacaoDaGestacaos) {
        HashMap<Object, Integer> order = new HashMap<>();
        IntStream.range(0, avaliacaoDaGestacaos.size()).forEach(index -> order.put(avaliacaoDaGestacaos.get(index).getId(), index));
        List<AvaliacaoDaGestacao> result = entityManager
            .createQuery(
                "select avaliacaoDaGestacao from AvaliacaoDaGestacao avaliacaoDaGestacao left join fetch avaliacaoDaGestacao.antecedenteDeSaudes where avaliacaoDaGestacao in :avaliacaoDaGestacaos",
                AvaliacaoDaGestacao.class
            )
            .setParameter(AVALIACAODAGESTACAOS_PARAMETER, avaliacaoDaGestacaos)
            .getResultList();
        result.sort((o1, o2) -> Integer.compare(order.get(o1.getId()), order.get(o2.getId())));
        return result;
    }
}
