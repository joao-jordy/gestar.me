package io.entrerios.gestarme.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;
import java.time.ZonedDateTime;

/**
 * A Gestante.
 */
@Entity
@Table(name = "gestante")
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Gestante implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "data_de_cadastro")
    private ZonedDateTime dataDeCadastro;

    @NotNull
    @Size(min = 3, max = 80)
    @Column(name = "nome_completo", length = 80, nullable = false)
    private String nomeCompleto;

    @NotNull
    @Size(min = 11, max = 11)
    @Column(name = "cpf", length = 11, nullable = false)
    private String cpf;

    @NotNull
    @Size(min = 3, max = 15)
    @Column(name = "rg", length = 15, nullable = false)
    private String rg;

    @NotNull
    @Column(name = "data_de_nascimento", nullable = false)
    private ZonedDateTime dataDeNascimento;

    @NotNull
    @Size(min = 5, max = 40)
    @Pattern(regexp = "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$")
    @Column(name = "email", length = 40, nullable = false)
    private String email;

    @NotNull
    @Size(min = 11, max = 11)
    @Column(name = "celular", length = 11, nullable = false)
    private String celular;

    @Size(min = 10, max = 10)
    @Column(name = "telefone_fixo", length = 10)
    private String telefoneFixo;

    @Size(max = 25)
    @Column(name = "logradouro", length = 25)
    private String logradouro;

    @Size(min = 1, max = 10)
    @Column(name = "numero", length = 10)
    private String numero;

    @Size(min = 3, max = 25)
    @Column(name = "complemento", length = 25)
    private String complemento;

    @Size(min = 3, max = 50)
    @Column(name = "bairro", length = 50)
    private String bairro;

    @NotNull
    @Size(min = 8, max = 8)
    @Column(name = "cep", length = 8, nullable = false)
    private String cep;

    @NotNull
    @Size(min = 3, max = 50)
    @Column(name = "cidade", length = 50, nullable = false)
    private String cidade;

    @ManyToOne(optional = false)
    @NotNull
    private Profissao profissao;

    @ManyToOne(optional = false)
    @NotNull
    private Ocupacao ocupacao;

    @ManyToOne(fetch = FetchType.LAZY)
    private NivelDeEscolaridade nivelDeEscolaridade;

    @ManyToOne(fetch = FetchType.LAZY)
    private PlanoDeSaude planoDeSaude;

    @ManyToOne(fetch = FetchType.LAZY)
    private TipoSanguineo tipoSanguineo;

    @ManyToOne(fetch = FetchType.LAZY)
    private EstadoCivil estadoCivil;

    @ManyToOne(fetch = FetchType.LAZY)
    private UnidadeFederativa unidadeFederativa;

    @JsonIgnoreProperties(value = { "gestante", "avaliacaoDaGestacao", "bebe" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "gestante")
    private Gestacao gestacao;

    @JsonIgnoreProperties(
        value = { "gestante", "gestacao", "tipoSanguineo", "sexo", "aspectoDoRecemNascidos", "registroDeParto" },
        allowSetters = true
    )
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "gestante")
    private Bebe bebe;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Gestante id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ZonedDateTime getDataDeCadastro() {
        return this.dataDeCadastro;
    }

    public Gestante dataDeCadastro(ZonedDateTime dataDeCadastro) {
        this.setDataDeCadastro(dataDeCadastro);
        return this;
    }

    public void setDataDeCadastro(ZonedDateTime dataDeCadastro) {
        this.dataDeCadastro = dataDeCadastro;
    }

    public String getNomeCompleto() {
        return this.nomeCompleto;
    }

    public Gestante nomeCompleto(String nomeCompleto) {
        this.setNomeCompleto(nomeCompleto);
        return this;
    }

    public void setNomeCompleto(String nomeCompleto) {
        this.nomeCompleto = nomeCompleto;
    }

    public String getCpf() {
        return this.cpf;
    }

    public Gestante cpf(String cpf) {
        this.setCpf(cpf);
        return this;
    }

    public void setCpf(String cpf) {
        this.cpf = cpf;
    }

    public String getRg() {
        return this.rg;
    }

    public Gestante rg(String rg) {
        this.setRg(rg);
        return this;
    }

    public void setRg(String rg) {
        this.rg = rg;
    }

    public ZonedDateTime getDataDeNascimento() {
        return this.dataDeNascimento;
    }

    public Gestante dataDeNascimento(ZonedDateTime dataDeNascimento) {
        this.setDataDeNascimento(dataDeNascimento);
        return this;
    }

    public void setDataDeNascimento(ZonedDateTime dataDeNascimento) {
        this.dataDeNascimento = dataDeNascimento;
    }

    public String getEmail() {
        return this.email;
    }

    public Gestante email(String email) {
        this.setEmail(email);
        return this;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCelular() {
        return this.celular;
    }

    public Gestante celular(String celular) {
        this.setCelular(celular);
        return this;
    }

    public void setCelular(String celular) {
        this.celular = celular;
    }

    public String getTelefoneFixo() {
        return this.telefoneFixo;
    }

    public Gestante telefoneFixo(String telefoneFixo) {
        this.setTelefoneFixo(telefoneFixo);
        return this;
    }

    public void setTelefoneFixo(String telefoneFixo) {
        this.telefoneFixo = telefoneFixo;
    }

    public String getLogradouro() {
        return this.logradouro;
    }

    public Gestante logradouro(String logradouro) {
        this.setLogradouro(logradouro);
        return this;
    }

    public void setLogradouro(String logradouro) {
        this.logradouro = logradouro;
    }

    public String getNumero() {
        return this.numero;
    }

    public Gestante numero(String numero) {
        this.setNumero(numero);
        return this;
    }

    public void setNumero(String numero) {
        this.numero = numero;
    }

    public String getComplemento() {
        return this.complemento;
    }

    public Gestante complemento(String complemento) {
        this.setComplemento(complemento);
        return this;
    }

    public void setComplemento(String complemento) {
        this.complemento = complemento;
    }

    public String getBairro() {
        return this.bairro;
    }

    public Gestante bairro(String bairro) {
        this.setBairro(bairro);
        return this;
    }

    public void setBairro(String bairro) {
        this.bairro = bairro;
    }

    public String getCep() {
        return this.cep;
    }

    public Gestante cep(String cep) {
        this.setCep(cep);
        return this;
    }

    public void setCep(String cep) {
        this.cep = cep;
    }

    public String getCidade() {
        return this.cidade;
    }

    public Gestante cidade(String cidade) {
        this.setCidade(cidade);
        return this;
    }

    public void setCidade(String cidade) {
        this.cidade = cidade;
    }

    public Profissao getProfissao() {
        return this.profissao;
    }

    public void setProfissao(Profissao profissao) {
        this.profissao = profissao;
    }

    public Gestante profissao(Profissao profissao) {
        this.setProfissao(profissao);
        return this;
    }

    public Ocupacao getOcupacao() {
        return this.ocupacao;
    }

    public void setOcupacao(Ocupacao ocupacao) {
        this.ocupacao = ocupacao;
    }

    public Gestante ocupacao(Ocupacao ocupacao) {
        this.setOcupacao(ocupacao);
        return this;
    }

    public NivelDeEscolaridade getNivelDeEscolaridade() {
        return this.nivelDeEscolaridade;
    }

    public void setNivelDeEscolaridade(NivelDeEscolaridade nivelDeEscolaridade) {
        this.nivelDeEscolaridade = nivelDeEscolaridade;
    }

    public Gestante nivelDeEscolaridade(NivelDeEscolaridade nivelDeEscolaridade) {
        this.setNivelDeEscolaridade(nivelDeEscolaridade);
        return this;
    }

    public PlanoDeSaude getPlanoDeSaude() {
        return this.planoDeSaude;
    }

    public void setPlanoDeSaude(PlanoDeSaude planoDeSaude) {
        this.planoDeSaude = planoDeSaude;
    }

    public Gestante planoDeSaude(PlanoDeSaude planoDeSaude) {
        this.setPlanoDeSaude(planoDeSaude);
        return this;
    }

    public TipoSanguineo getTipoSanguineo() {
        return this.tipoSanguineo;
    }

    public void setTipoSanguineo(TipoSanguineo tipoSanguineo) {
        this.tipoSanguineo = tipoSanguineo;
    }

    public Gestante tipoSanguineo(TipoSanguineo tipoSanguineo) {
        this.setTipoSanguineo(tipoSanguineo);
        return this;
    }

    public EstadoCivil getEstadoCivil() {
        return this.estadoCivil;
    }

    public void setEstadoCivil(EstadoCivil estadoCivil) {
        this.estadoCivil = estadoCivil;
    }

    public Gestante estadoCivil(EstadoCivil estadoCivil) {
        this.setEstadoCivil(estadoCivil);
        return this;
    }

    public UnidadeFederativa getUnidadeFederativa() {
        return this.unidadeFederativa;
    }

    public void setUnidadeFederativa(UnidadeFederativa unidadeFederativa) {
        this.unidadeFederativa = unidadeFederativa;
    }

    public Gestante unidadeFederativa(UnidadeFederativa unidadeFederativa) {
        this.setUnidadeFederativa(unidadeFederativa);
        return this;
    }

    public Gestacao getGestacao() {
        return this.gestacao;
    }

    public void setGestacao(Gestacao gestacao) {
        if (this.gestacao != null) {
            this.gestacao.setGestante(null);
        }
        if (gestacao != null) {
            gestacao.setGestante(this);
        }
        this.gestacao = gestacao;
    }

    public Gestante gestacao(Gestacao gestacao) {
        this.setGestacao(gestacao);
        return this;
    }

    public Bebe getBebe() {
        return this.bebe;
    }

    public void setBebe(Bebe bebe) {
        if (this.bebe != null) {
            this.bebe.setGestante(null);
        }
        if (bebe != null) {
            bebe.setGestante(this);
        }
        this.bebe = bebe;
    }

    public Gestante bebe(Bebe bebe) {
        this.setBebe(bebe);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Gestante)) {
            return false;
        }
        return getId() != null && getId().equals(((Gestante) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Gestante{" +
            "id=" + getId() +
            ", dataDeCadastro='" + getDataDeCadastro() + "'" +
            ", nomeCompleto='" + getNomeCompleto() + "'" +
            ", cpf='" + getCpf() + "'" +
            ", rg='" + getRg() + "'" +
            ", dataDeNascimento='" + getDataDeNascimento() + "'" +
            ", email='" + getEmail() + "'" +
            ", celular='" + getCelular() + "'" +
            ", telefoneFixo='" + getTelefoneFixo() + "'" +
            ", logradouro='" + getLogradouro() + "'" +
            ", numero='" + getNumero() + "'" +
            ", complemento='" + getComplemento() + "'" +
            ", bairro='" + getBairro() + "'" +
            ", cep='" + getCep() + "'" +
            ", cidade='" + getCidade() + "'" +
            "}";
    }
}
