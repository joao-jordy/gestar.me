package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class RegistroDePartoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static RegistroDeParto getRegistroDePartoSample1() {
        return new RegistroDeParto().id(1L).observacao("observacao1");
    }

    public static RegistroDeParto getRegistroDePartoSample2() {
        return new RegistroDeParto().id(2L).observacao("observacao2");
    }

    public static RegistroDeParto getRegistroDePartoRandomSampleGenerator() {
        return new RegistroDeParto().id(longCount.incrementAndGet()).observacao(UUID.randomUUID().toString());
    }
}
