package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;

public class AvaliacaoDaGestacaoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static AvaliacaoDaGestacao getAvaliacaoDaGestacaoSample1() {
        return new AvaliacaoDaGestacao().id(1L);
    }

    public static AvaliacaoDaGestacao getAvaliacaoDaGestacaoSample2() {
        return new AvaliacaoDaGestacao().id(2L);
    }

    public static AvaliacaoDaGestacao getAvaliacaoDaGestacaoRandomSampleGenerator() {
        return new AvaliacaoDaGestacao().id(longCount.incrementAndGet());
    }
}
