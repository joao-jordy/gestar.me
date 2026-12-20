package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class PlanoDeSaudeTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static PlanoDeSaude getPlanoDeSaudeSample1() {
        return new PlanoDeSaude().id(1L).nome("nome1").codigo("codigo1").descricao("descricao1");
    }

    public static PlanoDeSaude getPlanoDeSaudeSample2() {
        return new PlanoDeSaude().id(2L).nome("nome2").codigo("codigo2").descricao("descricao2");
    }

    public static PlanoDeSaude getPlanoDeSaudeRandomSampleGenerator() {
        return new PlanoDeSaude()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .codigo(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString());
    }
}
