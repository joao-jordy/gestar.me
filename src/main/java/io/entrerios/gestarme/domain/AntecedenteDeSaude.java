package io.entrerios.gestarme.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;

/**
 * A AntecedenteDeSaude.
 */
@Entity
@Table(name = "antecedente_de_saude")
@SuppressWarnings("common-java:DuplicatedBlocks")
public class AntecedenteDeSaude implements Serializable {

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

    @ManyToOne(optional = false)
    @NotNull
    private GrauDeParentesco grauDeParentesco;

    @ManyToMany(fetch = FetchType.LAZY, mappedBy = "antecedenteDeSaudes")
    @JsonIgnoreProperties(value = { "gestacao", "antecedenteDeSaudes" }, allowSetters = true)
    private Set<AvaliacaoDaGestacao> avaliacaoDaGestacaos = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public AntecedenteDeSaude id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return this.nome;
    }

    public AntecedenteDeSaude nome(String nome) {
        this.setNome(nome);
        return this;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getDescricao() {
        return this.descricao;
    }

    public AntecedenteDeSaude descricao(String descricao) {
        this.setDescricao(descricao);
        return this;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public GrauDeParentesco getGrauDeParentesco() {
        return this.grauDeParentesco;
    }

    public void setGrauDeParentesco(GrauDeParentesco grauDeParentesco) {
        this.grauDeParentesco = grauDeParentesco;
    }

    public AntecedenteDeSaude grauDeParentesco(GrauDeParentesco grauDeParentesco) {
        this.setGrauDeParentesco(grauDeParentesco);
        return this;
    }

    public Set<AvaliacaoDaGestacao> getAvaliacaoDaGestacaos() {
        return this.avaliacaoDaGestacaos;
    }

    public void setAvaliacaoDaGestacaos(Set<AvaliacaoDaGestacao> avaliacaoDaGestacaos) {
        if (this.avaliacaoDaGestacaos != null) {
            this.avaliacaoDaGestacaos.forEach(i -> i.removeAntecedenteDeSaude(this));
        }
        if (avaliacaoDaGestacaos != null) {
            avaliacaoDaGestacaos.forEach(i -> i.addAntecedenteDeSaude(this));
        }
        this.avaliacaoDaGestacaos = avaliacaoDaGestacaos;
    }

    public AntecedenteDeSaude avaliacaoDaGestacaos(Set<AvaliacaoDaGestacao> avaliacaoDaGestacaos) {
        this.setAvaliacaoDaGestacaos(avaliacaoDaGestacaos);
        return this;
    }

    public AntecedenteDeSaude addAvaliacaoDaGestacao(AvaliacaoDaGestacao avaliacaoDaGestacao) {
        this.avaliacaoDaGestacaos.add(avaliacaoDaGestacao);
        avaliacaoDaGestacao.getAntecedenteDeSaudes().add(this);
        return this;
    }

    public AntecedenteDeSaude removeAvaliacaoDaGestacao(AvaliacaoDaGestacao avaliacaoDaGestacao) {
        this.avaliacaoDaGestacaos.remove(avaliacaoDaGestacao);
        avaliacaoDaGestacao.getAntecedenteDeSaudes().remove(this);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof AntecedenteDeSaude)) {
            return false;
        }
        return getId() != null && getId().equals(((AntecedenteDeSaude) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "AntecedenteDeSaude{" +
            "id=" + getId() +
            ", nome='" + getNome() + "'" +
            ", descricao='" + getDescricao() + "'" +
            "}";
    }
}
