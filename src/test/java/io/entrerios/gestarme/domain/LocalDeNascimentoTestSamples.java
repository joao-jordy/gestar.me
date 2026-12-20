package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class LocalDeNascimentoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static LocalDeNascimento getLocalDeNascimentoSample1() {
        return new LocalDeNascimento().id(1L).nome("nome1").descricao("descricao1");
    }

    public static LocalDeNascimento getLocalDeNascimentoSample2() {
        return new LocalDeNascimento().id(2L).nome("nome2").descricao("descricao2");
    }

    public static LocalDeNascimento getLocalDeNascimentoRandomSampleGenerator() {
        return new LocalDeNascimento()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
