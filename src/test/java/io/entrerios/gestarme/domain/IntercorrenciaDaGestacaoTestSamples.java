package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class IntercorrenciaDaGestacaoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static IntercorrenciaDaGestacao getIntercorrenciaDaGestacaoSample1() {
        return new IntercorrenciaDaGestacao().id(1L).nome("nome1").descricao("descricao1");
    }

    public static IntercorrenciaDaGestacao getIntercorrenciaDaGestacaoSample2() {
        return new IntercorrenciaDaGestacao().id(2L).nome("nome2").descricao("descricao2");
    }

    public static IntercorrenciaDaGestacao getIntercorrenciaDaGestacaoRandomSampleGenerator() {
        return new IntercorrenciaDaGestacao()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
