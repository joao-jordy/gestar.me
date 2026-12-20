package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class EstadoCivilTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static EstadoCivil getEstadoCivilSample1() {
        return new EstadoCivil().id(1L).nome("nome1").descricao("descricao1");
    }

    public static EstadoCivil getEstadoCivilSample2() {
        return new EstadoCivil().id(2L).nome("nome2").descricao("descricao2");
    }

    public static EstadoCivil getEstadoCivilRandomSampleGenerator() {
        return new EstadoCivil().id(longCount.incrementAndGet()).nome(UUID.randomUUID().toString()).descricao(UUID.randomUUID().toString());
    }
}
