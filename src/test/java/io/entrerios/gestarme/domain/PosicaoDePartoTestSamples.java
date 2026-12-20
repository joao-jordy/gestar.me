package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class PosicaoDePartoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static PosicaoDeParto getPosicaoDePartoSample1() {
        return new PosicaoDeParto().id(1L).nome("nome1").descricao("descricao1");
    }

    public static PosicaoDeParto getPosicaoDePartoSample2() {
        return new PosicaoDeParto().id(2L).nome("nome2").descricao("descricao2");
    }

    public static PosicaoDeParto getPosicaoDePartoRandomSampleGenerator() {
        return new PosicaoDeParto()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
