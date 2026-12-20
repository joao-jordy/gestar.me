package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class AspectoDoRecemNascidoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static AspectoDoRecemNascido getAspectoDoRecemNascidoSample1() {
        return new AspectoDoRecemNascido().id(1L).nome("nome1").descricao("descricao1");
    }

    public static AspectoDoRecemNascido getAspectoDoRecemNascidoSample2() {
        return new AspectoDoRecemNascido().id(2L).nome("nome2").descricao("descricao2");
    }

    public static AspectoDoRecemNascido getAspectoDoRecemNascidoRandomSampleGenerator() {
        return new AspectoDoRecemNascido()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
