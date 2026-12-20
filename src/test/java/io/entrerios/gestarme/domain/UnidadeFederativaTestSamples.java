package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class UnidadeFederativaTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static UnidadeFederativa getUnidadeFederativaSample1() {
        return new UnidadeFederativa().id(1L).nome("nome1").descricao("descricao1");
    }

    public static UnidadeFederativa getUnidadeFederativaSample2() {
        return new UnidadeFederativa().id(2L).nome("nome2").descricao("descricao2");
    }

    public static UnidadeFederativa getUnidadeFederativaRandomSampleGenerator() {
        return new UnidadeFederativa()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
