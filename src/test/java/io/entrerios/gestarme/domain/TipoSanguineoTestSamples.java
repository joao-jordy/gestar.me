package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class TipoSanguineoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static TipoSanguineo getTipoSanguineoSample1() {
        return new TipoSanguineo().id(1L).nome("nome1").descricao("descricao1");
    }

    public static TipoSanguineo getTipoSanguineoSample2() {
        return new TipoSanguineo().id(2L).nome("nome2").descricao("descricao2");
    }

    public static TipoSanguineo getTipoSanguineoRandomSampleGenerator() {
        return new TipoSanguineo()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
