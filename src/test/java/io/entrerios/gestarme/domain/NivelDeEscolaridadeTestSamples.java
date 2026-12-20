package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class NivelDeEscolaridadeTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static NivelDeEscolaridade getNivelDeEscolaridadeSample1() {
        return new NivelDeEscolaridade().id(1L).nome("nome1").descricao("descricao1");
    }

    public static NivelDeEscolaridade getNivelDeEscolaridadeSample2() {
        return new NivelDeEscolaridade().id(2L).nome("nome2").descricao("descricao2");
    }

    public static NivelDeEscolaridade getNivelDeEscolaridadeRandomSampleGenerator() {
        return new NivelDeEscolaridade()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
