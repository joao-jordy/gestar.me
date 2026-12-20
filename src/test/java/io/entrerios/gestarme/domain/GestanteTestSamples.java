package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class GestanteTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static Gestante getGestanteSample1() {
        return new Gestante()
            .id(1L)
            .nomeCompleto("nomeCompleto1")
            .cpf("cpf1")
            .rg("rg1")
            .email("email1")
            .celular("celular1")
            .telefoneFixo("telefoneFixo1")
            .logradouro("logradouro1")
            .numero("numero1")
            .complemento("complemento1")
            .bairro("bairro1")
            .cep("cep1")
            .cidade("cidade1");
    }

    public static Gestante getGestanteSample2() {
        return new Gestante()
            .id(2L)
            .nomeCompleto("nomeCompleto2")
            .cpf("cpf2")
            .rg("rg2")
            .email("email2")
            .celular("celular2")
            .telefoneFixo("telefoneFixo2")
            .logradouro("logradouro2")
            .numero("numero2")
            .complemento("complemento2")
            .bairro("bairro2")
            .cep("cep2")
            .cidade("cidade2");
    }

    public static Gestante getGestanteRandomSampleGenerator() {
        return new Gestante()
            .id(longCount.incrementAndGet())
            .nomeCompleto(UUID.randomUUID().toString())
            .cpf(UUID.randomUUID().toString())
            .rg(UUID.randomUUID().toString())
            .email(UUID.randomUUID().toString())
            .celular(UUID.randomUUID().toString())
            .telefoneFixo(UUID.randomUUID().toString())
            .logradouro(UUID.randomUUID().toString())
            .numero(UUID.randomUUID().toString())
            .complemento(UUID.randomUUID().toString())
            .bairro(UUID.randomUUID().toString())
            .cep(UUID.randomUUID().toString())
            .cidade(UUID.randomUUID().toString());
    }
}
