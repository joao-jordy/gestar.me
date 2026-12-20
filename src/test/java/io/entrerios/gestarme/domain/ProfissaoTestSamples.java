package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class ProfissaoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static Profissao getProfissaoSample1() {
        return new Profissao().id(1L).nome("nome1").descricao("descricao1");
    }

    public static Profissao getProfissaoSample2() {
        return new Profissao().id(2L).nome("nome2").descricao("descricao2");
    }

    public static Profissao getProfissaoRandomSampleGenerator() {
        return new Profissao().id(longCount.incrementAndGet()).nome(UUID.randomUUID().toString()).descricao(UUID.randomUUID().toString());
    }
}
