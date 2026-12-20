package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class IntercorrenciaDoPartoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static IntercorrenciaDoParto getIntercorrenciaDoPartoSample1() {
        return new IntercorrenciaDoParto().id(1L).nome("nome1").descricao("descricao1");
    }

    public static IntercorrenciaDoParto getIntercorrenciaDoPartoSample2() {
        return new IntercorrenciaDoParto().id(2L).nome("nome2").descricao("descricao2");
    }

    public static IntercorrenciaDoParto getIntercorrenciaDoPartoRandomSampleGenerator() {
        return new IntercorrenciaDoParto()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
