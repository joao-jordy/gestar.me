package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class SexoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static Sexo getSexoSample1() {
        return new Sexo().id(1L).nome("nome1").descricao("descricao1");
    }

    public static Sexo getSexoSample2() {
        return new Sexo().id(2L).nome("nome2").descricao("descricao2");
    }

    public static Sexo getSexoRandomSampleGenerator() {
        return new Sexo().id(longCount.incrementAndGet()).nome(UUID.randomUUID().toString()).descricao(UUID.randomUUID().toString());
    }
}
