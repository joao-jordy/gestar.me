package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

public class BebeTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);
    private static final AtomicInteger intCount = new AtomicInteger(random.nextInt() + 2 * Short.MAX_VALUE);

    public static Bebe getBebeSample1() {
        return new Bebe().id(1L).nome("nome1").apgar("apgar1").capurroEmSemanas(1).observacao("observacao1");
    }

    public static Bebe getBebeSample2() {
        return new Bebe().id(2L).nome("nome2").apgar("apgar2").capurroEmSemanas(2).observacao("observacao2");
    }

    public static Bebe getBebeRandomSampleGenerator() {
        return new Bebe()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .apgar(UUID.randomUUID().toString())
            .capurroEmSemanas(intCount.incrementAndGet())
            .observacao(UUID.randomUUID().toString());
    }
}
