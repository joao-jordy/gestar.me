package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class MedicoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static Medico getMedicoSample1() {
        return new Medico().id(1L).nome("nome1").descricao("descricao1");
    }

    public static Medico getMedicoSample2() {
        return new Medico().id(2L).nome("nome2").descricao("descricao2");
    }

    public static Medico getMedicoRandomSampleGenerator() {
        return new Medico().id(longCount.incrementAndGet()).nome(UUID.randomUUID().toString()).descricao(UUID.randomUUID().toString());
    }
}
