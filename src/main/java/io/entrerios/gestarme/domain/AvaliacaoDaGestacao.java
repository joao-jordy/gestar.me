package io.entrerios.gestarme.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.io.Serial;
import java.io.Serializable;
import java.time.ZonedDateTime;
import java.util.HashSet;
import java.util.Set;

/**
 * A AvaliacaoDaGestacao.
 */
@Entity
@Table(name = "avaliacao_da_gestacao")
@SuppressWarnings("common-java:DuplicatedBlocks")
public class AvaliacaoDaGestacao implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "data_da_avaliacao")
    private ZonedDateTime dataDaAvaliacao;

    @JsonIgnoreProperties(value = { "gestante", "avaliacaoDaGestacao", "bebe" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(unique = true)
    private Gestacao gestacao;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "rel_avaliacao_da_gestacao__antecedente_de_saude",
        joinColumns = @JoinColumn(name = "avaliacao_da_gestacao_id"),
        inverseJoinColumns = @JoinColumn(name = "antecedente_de_saude_id")
    )
    @JsonIgnoreProperties(value = { "grauDeParentesco", "avaliacaoDaGestacaos" }, allowSetters = true)
    private Set<AntecedenteDeSaude> antecedenteDeSaudes = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public AvaliacaoDaGestacao id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ZonedDateTime getDataDaAvaliacao() {
        return this.dataDaAvaliacao;
    }

    public AvaliacaoDaGestacao dataDaAvaliacao(ZonedDateTime dataDaAvaliacao) {
        this.setDataDaAvaliacao(dataDaAvaliacao);
        return this;
    }

    public void setDataDaAvaliacao(ZonedDateTime dataDaAvaliacao) {
        this.dataDaAvaliacao = dataDaAvaliacao;
    }

    public Gestacao getGestacao() {
        return this.gestacao;
    }

    public void setGestacao(Gestacao gestacao) {
        this.gestacao = gestacao;
    }

    public AvaliacaoDaGestacao gestacao(Gestacao gestacao) {
        this.setGestacao(gestacao);
        return this;
    }

    public Set<AntecedenteDeSaude> getAntecedenteDeSaudes() {
        return this.antecedenteDeSaudes;
    }

    public void setAntecedenteDeSaudes(Set<AntecedenteDeSaude> antecedenteDeSaudes) {
        this.antecedenteDeSaudes = antecedenteDeSaudes;
    }

    public AvaliacaoDaGestacao antecedenteDeSaudes(Set<AntecedenteDeSaude> antecedenteDeSaudes) {
        this.setAntecedenteDeSaudes(antecedenteDeSaudes);
        return this;
    }

    public AvaliacaoDaGestacao addAntecedenteDeSaude(AntecedenteDeSaude antecedenteDeSaude) {
        this.antecedenteDeSaudes.add(antecedenteDeSaude);
        return this;
    }

    public AvaliacaoDaGestacao removeAntecedenteDeSaude(AntecedenteDeSaude antecedenteDeSaude) {
        this.antecedenteDeSaudes.remove(antecedenteDeSaude);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof AvaliacaoDaGestacao)) {
            return false;
        }
        return getId() != null && getId().equals(((AvaliacaoDaGestacao) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "AvaliacaoDaGestacao{" +
            "id=" + getId() +
            ", dataDaAvaliacao='" + getDataDaAvaliacao() + "'" +
            "}";
    }
}
