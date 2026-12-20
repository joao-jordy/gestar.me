package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class OcupacaoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static Ocupacao getOcupacaoSample1() {
        return new Ocupacao().id(1L).nome("nome1").descricao("descricao1");
    }

    public static Ocupacao getOcupacaoSample2() {
        return new Ocupacao().id(2L).nome("nome2").descricao("descricao2");
    }

    public static Ocupacao getOcupacaoRandomSampleGenerator() {
        return new Ocupacao().id(longCount.incrementAndGet()).nome(UUID.randomUUID().toString()).descricao(UUID.randomUUID().toString());
    }
}
