package io.entrerios.gestarme.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;
import java.time.ZonedDateTime;

/**
 * A Gestacao.
 */
@Entity
@Table(name = "gestacao")
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Gestacao implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "data_ultima_menstruacao")
    private ZonedDateTime dataUltimaMenstruacao;

    @Column(name = "data_de_parto_provavel")
    private ZonedDateTime dataDePartoProvavel;

    @Column(name = "data_de_parto_ultrassom")
    private ZonedDateTime dataDePartoUltrassom;

    @Column(name = "observacao")
    private String observacao;

    @JsonIgnoreProperties(
        value = {
            "profissao",
            "ocupacao",
            "nivelDeEscolaridade",
            "planoDeSaude",
            "tipoSanguineo",
            "estadoCivil",
            "unidadeFederativa",
            "gestacao",
            "bebe",
        },
        allowSetters = true
    )
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @NotNull
    @JoinColumn(unique = true)
    private Gestante gestante;

    @JsonIgnoreProperties(value = { "gestacao", "antecedenteDeSaudes" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "gestacao")
    private AvaliacaoDaGestacao avaliacaoDaGestacao;

    @JsonIgnoreProperties(
        value = { "gestante", "gestacao", "tipoSanguineo", "sexo", "aspectoDoRecemNascidos", "registroDeParto" },
        allowSetters = true
    )
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "gestacao")
    private Bebe bebe;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Gestacao id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ZonedDateTime getDataUltimaMenstruacao() {
        return this.dataUltimaMenstruacao;
    }

    public Gestacao dataUltimaMenstruacao(ZonedDateTime dataUltimaMenstruacao) {
        this.setDataUltimaMenstruacao(dataUltimaMenstruacao);
        return this;
    }

    public void setDataUltimaMenstruacao(ZonedDateTime dataUltimaMenstruacao) {
        this.dataUltimaMenstruacao = dataUltimaMenstruacao;
    }

    public ZonedDateTime getDataDePartoProvavel() {
        return this.dataDePartoProvavel;
    }

    public Gestacao dataDePartoProvavel(ZonedDateTime dataDePartoProvavel) {
        this.setDataDePartoProvavel(dataDePartoProvavel);
        return this;
    }

    public void setDataDePartoProvavel(ZonedDateTime dataDePartoProvavel) {
        this.dataDePartoProvavel = dataDePartoProvavel;
    }

    public ZonedDateTime getDataDePartoUltrassom() {
        return this.dataDePartoUltrassom;
    }

    public Gestacao dataDePartoUltrassom(ZonedDateTime dataDePartoUltrassom) {
        this.setDataDePartoUltrassom(dataDePartoUltrassom);
        return this;
    }

    public void setDataDePartoUltrassom(ZonedDateTime dataDePartoUltrassom) {
        this.dataDePartoUltrassom = dataDePartoUltrassom;
    }

    public String getObservacao() {
        return this.observacao;
    }

    public Gestacao observacao(String observacao) {
        this.setObservacao(observacao);
        return this;
    }

    public void setObservacao(String observacao) {
        this.observacao = observacao;
    }

    public Gestante getGestante() {
        return this.gestante;
    }

    public void setGestante(Gestante gestante) {
        this.gestante = gestante;
    }

    public Gestacao gestante(Gestante gestante) {
        this.setGestante(gestante);
        return this;
    }

    public AvaliacaoDaGestacao getAvaliacaoDaGestacao() {
        return this.avaliacaoDaGestacao;
    }

    public void setAvaliacaoDaGestacao(AvaliacaoDaGestacao avaliacaoDaGestacao) {
        if (this.avaliacaoDaGestacao != null) {
            this.avaliacaoDaGestacao.setGestacao(null);
        }
        if (avaliacaoDaGestacao != null) {
            avaliacaoDaGestacao.setGestacao(this);
        }
        this.avaliacaoDaGestacao = avaliacaoDaGestacao;
    }

    public Gestacao avaliacaoDaGestacao(AvaliacaoDaGestacao avaliacaoDaGestacao) {
        this.setAvaliacaoDaGestacao(avaliacaoDaGestacao);
        return this;
    }

    public Bebe getBebe() {
        return this.bebe;
    }

    public void setBebe(Bebe bebe) {
        if (this.bebe != null) {
            this.bebe.setGestacao(null);
        }
        if (bebe != null) {
            bebe.setGestacao(this);
        }
        this.bebe = bebe;
    }

    public Gestacao bebe(Bebe bebe) {
        this.setBebe(bebe);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Gestacao)) {
            return false;
        }
        return getId() != null && getId().equals(((Gestacao) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Gestacao{" +
            "id=" + getId() +
            ", dataUltimaMenstruacao='" + getDataUltimaMenstruacao() + "'" +
            ", dataDePartoProvavel='" + getDataDePartoProvavel() + "'" +
            ", dataDePartoUltrassom='" + getDataDePartoUltrassom() + "'" +
            ", observacao='" + getObservacao() + "'" +
            "}";
    }
}
