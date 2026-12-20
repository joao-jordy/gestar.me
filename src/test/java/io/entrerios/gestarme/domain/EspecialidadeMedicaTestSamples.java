package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class EspecialidadeMedicaTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static EspecialidadeMedica getEspecialidadeMedicaSample1() {
        return new EspecialidadeMedica().id(1L).nome("nome1").descricao("descricao1");
    }

    public static EspecialidadeMedica getEspecialidadeMedicaSample2() {
        return new EspecialidadeMedica().id(2L).nome("nome2").descricao("descricao2");
    }

    public static EspecialidadeMedica getEspecialidadeMedicaRandomSampleGenerator() {
        return new EspecialidadeMedica()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
