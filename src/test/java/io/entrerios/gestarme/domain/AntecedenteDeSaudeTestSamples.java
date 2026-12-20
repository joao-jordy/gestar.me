package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class AntecedenteDeSaudeTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static AntecedenteDeSaude getAntecedenteDeSaudeSample1() {
        return new AntecedenteDeSaude().id(1L).nome("nome1").descricao("descricao1");
    }

    public static AntecedenteDeSaude getAntecedenteDeSaudeSample2() {
        return new AntecedenteDeSaude().id(2L).nome("nome2").descricao("descricao2");
    }

    public static AntecedenteDeSaude getAntecedenteDeSaudeRandomSampleGenerator() {
        return new AntecedenteDeSaude()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
