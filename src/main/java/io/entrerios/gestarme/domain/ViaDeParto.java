package io.entrerios.gestarme.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.io.Serial;
import java.io.Serializable;

/**
 * A ViaDeParto.
 */
@Entity
@Table(name = "via_de_parto")
@SuppressWarnings("common-java:DuplicatedBlocks")
public class ViaDeParto implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "nome")
    private String nome;

    @Column(name = "descricao")
    private String descricao;

    @JsonIgnoreProperties(
        value = {
            "viaDePartoDesejada",
            "viaDePartoRealizada",
            "bebe",
            "doula",
            "obstetra",
            "pediatra",
            "hospital",
            "posicaoDeParto",
            "localDeNascimento",
            "intercorrenciaDoPartos",
            "indicacaoDeCesareas",
        },
        allowSetters = true
    )
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "viaDePartoDesejada")
    private RegistroDeParto viaDePartoDesejada;

    @JsonIgnoreProperties(
        value = {
            "viaDePartoDesejada",
            "viaDePartoRealizada",
            "bebe",
            "doula",
            "obstetra",
            "pediatra",
            "hospital",
            "posicaoDeParto",
            "localDeNascimento",
            "intercorrenciaDoPartos",
            "indicacaoDeCesareas",
        },
        allowSetters = true
    )
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "viaDePartoRealizada")
    private RegistroDeParto viaDePartoRealizada;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public ViaDeParto id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return this.nome;
    }

    public ViaDeParto nome(String nome) {
        this.setNome(nome);
        return this;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getDescricao() {
        return this.descricao;
    }

    public ViaDeParto descricao(String descricao) {
        this.setDescricao(descricao);
        return this;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public RegistroDeParto getViaDePartoDesejada() {
        return this.viaDePartoDesejada;
    }

    public void setViaDePartoDesejada(RegistroDeParto registroDeParto) {
        if (this.viaDePartoDesejada != null) {
            this.viaDePartoDesejada.setViaDePartoDesejada(null);
        }
        if (registroDeParto != null) {
            registroDeParto.setViaDePartoDesejada(this);
        }
        this.viaDePartoDesejada = registroDeParto;
    }

    public ViaDeParto viaDePartoDesejada(RegistroDeParto registroDeParto) {
        this.setViaDePartoDesejada(registroDeParto);
        return this;
    }

    public RegistroDeParto getViaDePartoRealizada() {
        return this.viaDePartoRealizada;
    }

    public void setViaDePartoRealizada(RegistroDeParto registroDeParto) {
        if (this.viaDePartoRealizada != null) {
            this.viaDePartoRealizada.setViaDePartoRealizada(null);
        }
        if (registroDeParto != null) {
            registroDeParto.setViaDePartoRealizada(this);
        }
        this.viaDePartoRealizada = registroDeParto;
    }

    public ViaDeParto viaDePartoRealizada(RegistroDeParto registroDeParto) {
        this.setViaDePartoRealizada(registroDeParto);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof ViaDeParto)) {
            return false;
        }
        return getId() != null && getId().equals(((ViaDeParto) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "ViaDeParto{" +
            "id=" + getId() +
            ", nome='" + getNome() + "'" +
            ", descricao='" + getDescricao() + "'" +
            "}";
    }
}
