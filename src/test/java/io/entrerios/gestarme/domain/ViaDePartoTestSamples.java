package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class ViaDePartoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static ViaDeParto getViaDePartoSample1() {
        return new ViaDeParto().id(1L).nome("nome1").descricao("descricao1");
    }

    public static ViaDeParto getViaDePartoSample2() {
        return new ViaDeParto().id(2L).nome("nome2").descricao("descricao2");
    }

    public static ViaDeParto getViaDePartoRandomSampleGenerator() {
        return new ViaDeParto().id(longCount.incrementAndGet()).nome(UUID.randomUUID().toString()).descricao(UUID.randomUUID().toString());
    }
}
