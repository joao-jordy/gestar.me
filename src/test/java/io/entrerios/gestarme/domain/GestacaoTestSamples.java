package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class GestacaoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static Gestacao getGestacaoSample1() {
        return new Gestacao().id(1L).observacao("observacao1");
    }

    public static Gestacao getGestacaoSample2() {
        return new Gestacao().id(2L).observacao("observacao2");
    }

    public static Gestacao getGestacaoRandomSampleGenerator() {
        return new Gestacao().id(longCount.incrementAndGet()).observacao(UUID.randomUUID().toString());
    }
}
