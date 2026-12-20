package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class DoulaTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static Doula getDoulaSample1() {
        return new Doula().id(1L).nome("nome1").descricao("descricao1");
    }

    public static Doula getDoulaSample2() {
        return new Doula().id(2L).nome("nome2").descricao("descricao2");
    }

    public static Doula getDoulaRandomSampleGenerator() {
        return new Doula().id(longCount.incrementAndGet()).nome(UUID.randomUUID().toString()).descricao(UUID.randomUUID().toString());
    }
}
