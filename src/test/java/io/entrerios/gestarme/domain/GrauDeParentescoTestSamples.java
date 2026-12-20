package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class GrauDeParentescoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static GrauDeParentesco getGrauDeParentescoSample1() {
        return new GrauDeParentesco().id(1L).nome("nome1").descricao("descricao1");
    }

    public static GrauDeParentesco getGrauDeParentescoSample2() {
        return new GrauDeParentesco().id(2L).nome("nome2").descricao("descricao2");
    }

    public static GrauDeParentesco getGrauDeParentescoRandomSampleGenerator() {
        return new GrauDeParentesco()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
