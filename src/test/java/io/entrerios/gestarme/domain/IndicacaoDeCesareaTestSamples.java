package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class IndicacaoDeCesareaTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static IndicacaoDeCesarea getIndicacaoDeCesareaSample1() {
        return new IndicacaoDeCesarea().id(1L).nome("nome1").descricao("descricao1");
    }

    public static IndicacaoDeCesarea getIndicacaoDeCesareaSample2() {
        return new IndicacaoDeCesarea().id(2L).nome("nome2").descricao("descricao2");
    }

    public static IndicacaoDeCesarea getIndicacaoDeCesareaRandomSampleGenerator() {
        return new IndicacaoDeCesarea()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
