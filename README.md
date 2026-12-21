# Gestar.me

![Logotipo do Gestar.me](./custom/src/main/webapp/content/images/gestarme.png)

Registro longitudinal da gestação, do parto e do recém-nascido para equipes de cuidado no Brasil.

O Gestar.me organiza, em um único prontuário operacional, quem é a gestante, como a gestação foi acompanhada, como o parto aconteceu e como o bebê nasceu. Não é um sistema de diagnóstico, não sugere conduta e não substitui o julgamento clínico.

|                  |                                                                                 |
| ---------------- | ------------------------------------------------------------------------------- |
| Produto          | Aplicação web para cadastro e acompanhamento perinatal                          |
| Público          | Secretária, especialista, gestora e administração técnica                       |
| Idioma nativo    | Português do Brasil (`pt-br`), com `en` e `es` previstos no gerador             |
| Este repositório | Modelo de domínio, vocabulário clínico, telas customizadas e scripts de geração |
| Gerador          | [JHipster 9.4.0](https://www.jhipster.tech/getting-started/) — monólito         |
| Pacote           | `io.entrerios.gestarme`                                                         |

**Como ler este documento**

- Visão de negócio: problema, valor, limites e o que o registro permite acompanhar.
- Visão do usuário: papéis, menu, jornadas e vocabulário das telas.
- Visão técnica: stack, modelo, cardinalidades, geração, execução e deploy.
- A versão em inglês, logo abaixo, cobre as três perspectivas de forma completa, porém mais compacta. O detalhe operacional está em português, idioma da aplicação.
- Para os achados priorizados e o plano de migração executável em etapas pequenas, veja [`docs/IMPLEMENTATION_REVIEW_AND_MIGRATION.md`](docs/IMPLEMENTATION_REVIEW_AND_MIGRATION.md).

---

## English overview

### Business

Gestar.me is a perinatal operations record for Brazilian care teams — clinics, obstetric practices, doula collectives and maternity services. It replaces scattered paper charts with one longitudinal file: the pregnant person, the pregnancy, a clinical assessment, the birth and the newborn.

The value is operational and clinical, not diagnostic:

- One place for identity, contact, address, schooling, occupation, health plan and blood type.
- A shared vocabulary for family history, birth route, birth position, labor events, cesarean indications and immediate newborn care.
- A record that can later answer quality questions the paper chart usually cannot: desired versus performed route, duration, position, place of birth, doula presence, Apgar, Capurro, cord-clamping interval, skin-to-skin contact, feeding in the first hour, phototherapy and neonatal ICU.
- Brazilian context built in: CPF, RG, CEP, UF and a starter catalog of health plans.

The current JDL does not yet match that longitudinal intent. `Gestacao`, `Bebe` and `RegistroDeParto` are declared `OneToOne` with the person, the pregnancy and the birth team. As generated, one gestante can own only one gestação, one bebê and one parto, and a hospital, doula or physician can be linked from only one birth record. A second pregnancy requires a model change, not only another screen.

It is not a hospital EHR, a billing system, a patient portal or a clinical decision-support tool. The pregnant person is the subject of the record. There is no gestational-person login in the model. Analytic dashboards are not shipped; the data model only makes those questions possible.

Operators store personal and health data. Use in production is the operator's responsibility under the Brazilian General Data Protection Law (LGPD): legal basis, access control, retention, incident response and a rotated production secret. This repository does not implement a consent module or a privacy program by itself.

### User

Intended actors, from [`docs/use-case-gestarme.txt`](docs/use-case-gestarme.txt):

| Actor        | Intended work                                                                  |
| ------------ | ------------------------------------------------------------------------------ |
| Secretária   | Register, update and look up a gestante                                        |
| Especialista | Look up a gestante, open a pregnancy, assess it, record the birth and the baby |
| Gestor       | Create and update application users                                            |

The current navigation overlay is stricter than that diagram. Any authenticated user can open **Registros → Gestante**. Avaliação da gestação, gestação, bebê, registro de parto, every catalog and the administration menu are limited to `ROLE_ADMIN`. Secretária, Especialista and Gestor are use-case names, not separate Spring Security roles in this customization. JHipster's built-in roles are `ROLE_USER` and `ROLE_ADMIN`.

A typical journey:

1. Sign in.
2. Register the gestante: full name, CPF (11 digits), RG, birth date, e-mail, mobile, optional landline, address, required profession and occupation, plus schooling, marital status, blood type, state and health plan.
3. Open a **Gestação**: last menstrual period, probable due date, ultrasound due date, notes.
4. Record an **Avaliação da gestação** and attach family health antecedents (hypertension, diabetes, heart disease, asthma, twin pregnancy), each tied to a degree of kinship.
5. Register the **Bebê**: name, gestational age, weight, length, sex, blood type, Apgar, Capurro, cord-clamping interval, notes, and immediate-care aspects.
6. Record the **Registro de parto**: date, duration, desired versus performed route, position, place, hospital, doula, obstetrician, pediatrician, labor events and cesarean indications.

In-app help points to the FAQ at `https://www.gestar.me/faq/` and to `suporte@gestar.me`. Development-only accounts `admin` / `admin` and `user` / `user` are shown on the home page. They must be removed or replaced before any real deployment.

### Technical

This checkout contains a generated JHipster 9.4.0 application under `src/`, plus Maven/npm manifests and the [`custom/`](custom) overlay. The sources of truth are [`application.jdl`](application.jdl), [`jhipster-jdl.jh`](jhipster-jdl.jh), [`.yo-rc.json`](.yo-rc.json), and the overlay. [`update-project.sh`](update-project.sh) performs isolated application/entity generation and never mutates or publishes the working tree.

Confirmed generator options: monolith, Maven, Angular, npm, Sass, theme Pulse dark, JWT, Ehcache plus Hibernate second-level cache, H2 in memory for development, PostgreSQL in production, i18n on, native language `pt-br`, no websocket, no search engine, no message broker, no service discovery, no Swagger codegen, no extra test frameworks selected. Server port `8080`.

Important model constraints, taken from the JDL rather than from clinical intent:

- `Gestacao` is `OneToOne` to `Gestante`, `Bebe` is `OneToOne` to both, and `RegistroDeParto` is `OneToOne` to `Bebe`, `Hospital`, `Doula` and `Medico`. A second pregnancy, a second baby, or a second birth at the same hospital does not fit the generated schema. `Gestacao` is also `ManyToMany` with `Bebe`, so multiple pregnancy is duplicated in the model rather than solved.
- `RegistroDeParto` does not link directly to `Gestacao` or `Gestante` (those relationships are commented out). Obstetrician and pediatrician are two relationships to the same `Medico` entity.
- `IntercorrenciaDaGestacao` is a catalog with no relationship to `Gestacao` or `AvaliacaoDaGestacao`. It can be maintained and cannot yet be attached to a pregnancy.
- WhatsApp, Instagram and catalog `ativo` flags are commented out.

[`update-project.sh`](update-project.sh) commits, pushes to `origin master`, then hard-resets the worktree. The repository default branch is `main`. Read that script before running it. [`.yo-rc.json`](.yo-rc.json) contains the generator JWT secret; rotate it before production and do not treat the committed value as a production key.

---

## Sumário

1. [Visão de negócio](#visão-de-negócio)
2. [Visão do usuário](#visão-do-usuário)
3. [Visão técnica](#visão-técnica)
4. [Mapa do repositório](#mapa-do-repositório)
5. [Limites conhecidos](#limites-conhecidos)

---

## Visão de negócio

### O problema

O acompanhamento de uma gestação ainda se reparte entre ficha de papel, planilha, mensagem e memória da equipe. Na hora do parto, a via que a gestante desejava, a posição combinada, o antecedente familiar relevante e o plano de saúde não estão no mesmo lugar que o Apgar, o peso e o clampeamento do cordão.

O custo não é só operacional. Sem um vocabulário comum, cada profissional descreve a mesma intercorrência de um jeito. Sem histórico ligado à pessoa, a gestação seguinte recomeça do zero. Sem o contraste entre via desejada e via realizada, a equipe não consegue enxergar o próprio cuidado.

### O que o Gestar.me é

Um prontuário operacional da jornada perinatal, feito para a equipe que cuida — não para a gestante navegar sozinha.

Ele cobre quatro momentos:

1. **Quem é atendida.** Identidade, contato, endereço, formação, ocupação, estado civil, tipo sanguíneo e plano de saúde.
2. **Como a gestação está datada.** Data da última menstruação, data provável do parto e data estimada por ultrassom.
3. **O que a avaliação precisa lembrar.** Antecedentes de saúde familiares, classificados por grau de parentesco.
4. **Como nasceu.** Parto, equipe, hospital, via, posição, intercorrências, indicação de cesárea quando houver, e o recém-nascido com medidas e cuidados imediatos.

O nome do produto é o do acompanhamento: gestar. O domínio da aplicação é `io.entrerios.gestarme`.

### O que o Gestar.me não é

Dizer o limite evita vender um sistema que o código não contém.

- Não diagnostica, não calcula risco e não recomenda cesárea, indução ou internação.
- Não é prontuário hospitalar completo: não há prescrição, exame laboratorial estruturado, evolução diária, leito, faturamento ou integração com o SUS.
- Não é histórico de várias gestações. Do jeito que o modelo está declarado, cada gestante cabe em uma gestação, um bebê e um parto.
- Não é portal da gestante. Não há entidade de conta para a pessoa atendida, nem compartilhamento do próprio prontuário.
- Não é painel gerencial. Não há entidade de relatório. As perguntas de qualidade estão nos campos; as telas de indicador não foram geradas.
- Não é rede social clínica. WhatsApp e Instagram aparecem comentados no modelo e não entram no cadastro.
- A entidade **Intercorrência da gestação** existe como catálogo, mas o modelo não a liga à gestação nem à avaliação. Mantê-la no menu não registra o evento naquela gravidez.

### Quem se beneficia

| Quem                                      | O que ganha                                                                      | O que o sistema não faz por essa pessoa                               |
| ----------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Secretária ou recepção                    | Cadastro único, com CPF, contato e endereço, em vez de ficha solta               | Não conduz a avaliação clínica                                        |
| Obstetra, pediatra e demais especialistas | Gestação, avaliação, parto e bebê no mesmo fio                                   | Não recebe alerta clínico automático                                  |
| Doula                                     | Pode ser vinculada ao registro de parto                                          | Não tem fluxo próprio além do cadastro de doula e do vínculo no parto |
| Gestão da equipe                          | Usuários, hospitais, médicos, planos e vocabulário padronizado                   | Não recebe dashboard pronto                                           |
| Gestante                                  | Um registro mais completo e menos repetido                                       | Não acessa o sistema; é a pessoa do cadastro, não uma usuária         |
| Administração técnica                     | Métricas, saúde da aplicação, logs, auditoria de segurança e documentação da API | Não substitui governança de dados de saúde                            |

Os atores de negócio estão no diagrama de casos de uso: [docs/use-case-gestarme.svg](docs/use-case-gestarme.svg) e [docs/use-case-gestarme.txt](docs/use-case-gestarme.txt).

```mermaid
flowchart LR
    secretaria[Secretária]
    especialista[Especialista]
    gestor[Gestor]
    gestante[Cadastro da gestante]
    gestacao[Gestação]
    avaliacao[Avaliação]
    parto[Registro de parto]
    bebe[Bebê]

    secretaria --> gestante
    especialista --> gestante
    especialista --> gestacao
    gestacao --> avaliacao
    especialista --> parto
    parto --> bebe
    gestor --> usuarios[Usuários da aplicação]
```

### Proposta de valor

**Um fio só, para uma gestação.** Da ficha da gestante ao registro do bebê, a equipe deixa de remontar essa história. O modelo atual não abre uma segunda gestação para a mesma pessoa: a ligação é um-para-um. A proposta de um histórico ao longo da vida fértil ainda não está no JDL.

**Vocabulário comum.** Cesárea e parto normal, posições de parto, indicações de cesárea, eventos do parto e aspectos do recém-nascido deixam de ser texto livre. O catálogo pode ser ajustado pela gestão; a semente já vem em português clínico.

**Contexto brasileiro.** CPF e RG obrigatórios, CEP de 8 dígitos, UF, cidade e um catálogo inicial de planos (Bradesco Saúde, Cassi, Unimed, Amil, Saúde Caixa, TRE-Saúde). Profissão e ocupação também nascem preenchidas para o cadastro não começar vazio.

**Cuidado que se pode revisitar.** O modelo guarda, lado a lado, a via desejada e a via realizada, a posição, o local (maternidade, hospital, residência ou outros), a duração, a doula, o obstetra e o pediatra. No bebê, guarda idade gestacional, peso, altura, Apgar, Capurro, intervalo de clampeamento e aspectos como contato pele a pele, mamada na primeira hora, clampeamento tardio ou imediato, oxigênio, ventilação com pressão positiva, icterícia, fototerapia e UTI neonatal.

**Operação separada de clínica.** Hospitais, doulas, médicos e listas de apoio ficam em Configuração. O dia a dia fica em Registros. Quem administra o vocabulário não precisa estar no meio do cadastro da gestante.

### Perguntas que o registro sustenta

Estas perguntas podem ser respondidas a partir dos campos. O aplicativo atual não entrega a resposta pronta em gráfico ou relatório.

- A via realizada foi a via desejada?
- Quanto durou o parto, em que posição e em que local?
- Houve doula? Qual hospital, qual obstetra, qual pediatra?
- Qual indicação foi registrada quando a via foi cesárea?
- Houve indução, início espontâneo, bolsa rota, episiotomia ou laceração?
- Qual o Apgar, o Capurro, o peso, a altura e a idade gestacional?
- O clampeamento foi imediato ou tardio, e qual o intervalo em minutos?
- Houve pele a pele, mamada na primeira hora, fototerapia ou internação em UTI neonatal?
- Qual o plano de saúde, o tipo sanguíneo e o antecedente familiar de primeiro, segundo ou terceiro grau?

### Adoção

O Gestar.me cabe numa equipe pequena que quer sair do papel sem implantar um hospital digital. A adoção realista é:

1. A gestão revisa os catálogos (planos, hospitais, médicos, doulas, vocabulário) antes de cadastrar gente de verdade.
2. A recepção passa a abrir a ficha da gestante no sistema.
3. O especialista passa a abrir a gestação e, no nascimento, o parto e o bebê.
4. A gestão trata usuário, senha e backup como parte do cuidado, não como detalhe de TI.

Não há, neste repositório, trilha de implantação, termo de consentimento ou política de retenção. Isso é processo da organização que operar o sistema.

### Dados pessoais e de saúde

O cadastro guarda CPF, contato, endereço e história clínica familiar. Isso é dado pessoal e, no trecho clínico, dado sensível. A LGPD exige base legal, minimização, controle de acesso, registro de quem acessa e um plano para incidente. O que o software já oferece nessa direção é autenticação, papéis de administrador e a auditoria padrão do JHipster. O que ele não oferece é gestão de consentimento, anonimização, portal de titular ou trilha de alteração campo a campo do prontuário.

Contas e segredo de desenvolvimento não servem para produção. Veja [Segurança](#segurança).

---

## Visão do usuário

### Papéis pretendidos e acesso que a tela realmente aplica

O desenho de produto e a navegação customizada não dizem a mesma coisa. Quem for treinar a equipe deve usar a coluna da direita.

| Ator no caso de uso | Trabalho pretendido                                                     | O que a navegação customizada faz hoje                                    |
| ------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Secretária          | Cadastrar, alterar e consultar gestante                                 | Qualquer pessoa autenticada vê **Registros → Gestante**                   |
| Especialista        | Consultar gestante, registrar gestação, avaliar, registrar parto e bebê | Gestação, avaliação, bebê e parto só aparecem para `ROLE_ADMIN`           |
| Gestor              | Cadastrar e alterar usuário                                             | Gestão de usuários está em **Administração**, também só para `ROLE_ADMIN` |
| Admin técnico       | Métricas, saúde, configuração, logs, auditoria, API                     | Menu **Administração**, `ROLE_ADMIN`                                      |

Fonte do desenho: [funcionalidades-do-menu.txt](funcionalidades-do-menu.txt) e [docs/use-case-gestarme.txt](docs/use-case-gestarme.txt). Fonte da navegação: [`custom/src/main/webapp/app/layouts/navbar/navbar.component.html`](custom/src/main/webapp/app/layouts/navbar/navbar.component.html).

Não existem, nesta customização, os papéis `ROLE_SECRETARIA`, `ROLE_ESPECIALISTA` ou `ROLE_GESTOR`. Até que isso seja modelado, "gestor" e "especialista" entram como administrador, ou não veem o menu clínico além da gestante.

### Mapa do menu

**Início.** Mensagem de sessão e, para quem não entrou, o aviso das contas de desenvolvimento. Um cartão aponta a FAQ e o e-mail de suporte.

**Registros**, para quem está autenticado.

- Gestante — visível a qualquer usuário logado.
- Avaliação da gestação, Gestação, Bebê e Registro de parto — visíveis só a `ROLE_ADMIN`.

**Configuração**, só `ROLE_ADMIN`. É o vocabulário e o cadastro de apoio:

- Operação: Hospital, Doula, Médico.
- Listas clínicas editáveis: Antecedente de saúde, Intercorrência da gestação, Intercorrência do parto, Plano de saúde, Profissão, Especialidade médica, Ocupação, Aspecto do recém-nascido, Indicação de cesárea, Via de parto, Posição de parto.
- Listas tratadas como dados fixos no documento de menu, mas expostas no mesmo menu: Grau de parentesco, Nível de escolaridade, Sexo, Estado civil, UF, Local de nascimento, Tipo sanguíneo.

**Administração**, só `ROLE_ADMIN`: usuários, métricas, estado do sistema, configuração, auditorias, logs e, quando o Swagger da instância está ligado, a API.

**Conta:** configuração, senha, sessões, entrar, sair e criar conta.

O título da aplicação na barra é **Gestarme**. O rodapé usa **gestar.me**.

### Jornada 1 — Entrar

1. Abra a aplicação. Em desenvolvimento, depois de gerada, o endereço local é `http://localhost:8080`.
2. Se não houver sessão, a página inicial oferece entrar ou criar conta.
3. Entre com o usuário que a gestão criou. As contas `admin` / `admin` e `user` / `user` existem para desenvolvimento e estão escritas na própria tela inicial. Não as use com dado real.
4. A confirmação mostra o login da sessão: "Você está logado como …".
5. Em dúvida, use os links do cartão: [FAQ](https://www.gestar.me/faq/) e [suporte@gestar.me](mailto:suporte@gestar.me).

O título e o subtítulo traduzidos da home estão vazios em [`custom/src/main/webapp/i18n/pt-br/home.json`](custom/src/main/webapp/i18n/pt-br/home.json). A identidade visual fica no logotipo e no tema escuro Pulse.

### Jornada 2 — Cadastrar a gestante

Caminho: **Registros → Gestante → Cadastrar Gestante**.

A ficha customizada está em [`custom/src/main/webapp/app/entities/gestante/`](custom/src/main/webapp/app/entities/gestante). Há uma cópia de reserva em `gestante_bkp`; a tela em uso é a pasta `gestante`, não o backup.

A lista pagina os cadastros. De cada linha dá para abrir, editar ou excluir. A exclusão pede confirmação: "Tem certeza de que deseja excluir o cadastro de Gestante …?".

| Campo                 | Obrigatório | Regra na tela e no modelo                                                                          |
| --------------------- | ----------- | -------------------------------------------------------------------------------------------------- |
| Data de cadastro      | Não         | Data e hora                                                                                        |
| Nome completo         | Sim         | 3 a 80 caracteres                                                                                  |
| CPF                   | Sim         | 11 caracteres. Não há, no modelo, validação de dígito verificador                                  |
| RG                    | Sim         | 3 a 15 caracteres                                                                                  |
| Data de nascimento    | Sim         | Data e hora                                                                                        |
| E-mail                | Sim         | 5 a 40 caracteres, no formato de e-mail                                                            |
| Celular               | Sim         | 11 caracteres                                                                                      |
| Telefone fixo         | Não         | 10 caracteres, se preenchido                                                                       |
| Logradouro            | Não         | Até 25 caracteres                                                                                  |
| Número                | Não         | 1 a 10 caracteres, se preenchido                                                                   |
| Complemento           | Não         | 3 a 25 caracteres, se preenchido                                                                   |
| Bairro                | Não         | 3 a 50 caracteres, se preenchido                                                                   |
| CEP                   | Sim         | 8 caracteres                                                                                       |
| Cidade                | Sim         | 3 a 50 caracteres                                                                                  |
| Profissão             | Sim         | Lista. Semente em [`profissao.csv`](custom/src/main/resources/config/liquibase/data/profissao.csv) |
| Ocupação              | Sim         | Lista. Semente em [`ocupacao.csv`](custom/src/main/resources/config/liquibase/data/ocupacao.csv)   |
| Nível de escolaridade | Não         | Fundamental a doutorado                                                                            |
| Estado civil          | Não         | Solteira, casada, união estável, divorciada, viúva                                                 |
| Tipo sanguíneo        | Não         | A, B, AB e O, com Rh                                                                               |
| UF                    | Não         | Unidade federativa                                                                                 |
| Plano de saúde        | Não         | Lista editável                                                                                     |

WhatsApp e Instagram constam do arquivo de tradução, mas estão comentados no modelo e não fazem parte do cadastro ativo.

Antes do primeiro cadastro real, confira se profissão e ocupação necessárias existem. As duas são obrigatórias: sem elas a ficha não fecha.

### Jornada 3 — Abrir a gestação

Caminho pretendido: **Registros → Gestação**. Hoje, só administrador vê o item.

| Campo                       | Uso                                                      |
| --------------------------- | -------------------------------------------------------- |
| Data da última menstruação  | Marco para a idade gestacional                           |
| Data de parto provável      | Estimativa clínica                                       |
| Data de parto por ultrassom | Estimativa de imagem, guardada separada da data provável |
| Observação                  | Texto livre                                              |
| Gestante                    | Obrigatória. A gestação não existe solta                 |

Cada gestação aponta uma gestante, e o JDL declara essa ligação como um-para-um. A pessoa não recebe uma segunda ficha de gestação: o banco gerado aceita no máximo uma. Não há campo de número da gestação nem de paridade. Gemelaridade aparece apenas como antecedente familiar ("Ocorrência de Gravidez Gemelear"), não como estrutura da gestação atual.

### Jornada 4 — Avaliar a gestação

Caminho pretendido: **Registros → Avaliação da gestação**, também restrito a administrador na navegação atual. O caso de uso encadeia "Registrar gestação" em "Avaliar gestação".

A avaliação tem a data e um conjunto de antecedentes de saúde. Cada antecedente aponta um grau de parentesco obrigatório.

Graus entregues na semente:

| Grau    | Quem inclui                         |
| ------- | ----------------------------------- |
| 1º grau | Pai, mãe e filhos                   |
| 2º grau | Irmãos, avós e netos                |
| 3º grau | Tios, sobrinhos, bisavós e bisnetos |

Antecedentes semeados, repetidos por grau: hipertensão arterial, diabetes tipo I, diabetes tipo II, cardiopatia, asma, bronquite asmática e ocorrência de gravidez gemelar.

A avaliação está em relação um-para-um com a gestação. Na prática do modelo, uma gestação tem no máximo uma avaliação ligada dessa forma. Não há evolução com várias consultas datadas.

### Jornada 5 — Registrar o bebê

O bebê exige gestante e gestação. Campos:

| Campo                                | Sentido para a equipe                        |
| ------------------------------------ | -------------------------------------------- |
| Nome                                 | Pode ser provisório                          |
| Idade gestacional em semanas         | Número                                       |
| Peso em gramas                       | Número                                       |
| Altura em centímetros                | Número                                       |
| Sexo                                 | Masculino ou feminino na semente             |
| Tipo sanguíneo                       | Opcional                                     |
| Apgar                                | Texto, não escore estruturado em dois tempos |
| Capurro em semanas                   | Inteiro                                      |
| Intervalo de clampeamento em minutos | Número                                       |
| Observação                           | Texto livre                                  |
| Aspectos do recém-nascido            | Vários por bebê                              |

Aspectos semeados: oxigênio inalatório, VPP (ventilação com pressão positiva), manobra de ressuscitação, mamou na primeira hora, icterícia nas primeiras 48 horas, indicação de fototerapia, contato pele a pele, clampeamento tardio, clampeamento imediato e internação na UTI neonatal.

### Jornada 6 — Registrar o parto

O registro de parto exige um bebê. É por esse vínculo que ele alcança a gestação e a gestante; o modelo não liga o parto diretamente às duas.

| Campo ou vínculo         | Obrigatório no modelo | Sentido                                                                                               |
| ------------------------ | --------------------- | ----------------------------------------------------------------------------------------------------- |
| Data do parto            | Não                   | Quando nasceu                                                                                         |
| Duração em horas         | Não                   | Quanto durou                                                                                          |
| Observação               | Não                   | Texto livre                                                                                           |
| Bebê                     | Sim                   | Quem nasceu                                                                                           |
| Via desejada             | Não                   | Cesárea ou parto normal, na semente                                                                   |
| Via realizada            | Não                   | A mesma lista, guardada à parte                                                                       |
| Posição                  | Não                   | Litotômica, lateral, em pé, sentada em banqueta, semissentada, quatro apoios, de cócoras              |
| Local de nascimento      | Não                   | Maternidade, hospital, residência, outros                                                             |
| Hospital                 | Não                   | Cadastro de hospital, com endereço. A ligação é um-para-um: o mesmo hospital não entra em dois partos |
| Doula                    | Não                   | Cadastro de doula                                                                                     |
| Obstetra                 | Não                   | Um médico                                                                                             |
| Pediatra                 | Não                   | Outro médico, mesma entidade                                                                          |
| Intercorrências do parto | Não                   | Várias                                                                                                |
| Indicações de cesárea    | Não                   | Várias. O modelo não impede marcar indicação quando a via não foi cesárea                             |

Intercorrências semeadas: com indução, início espontâneo, bolsa rota espontânea, bolsa rompida artificialmente, episiotomia, laceração de grau I a IV e versão cefálica externa.

Indicações de cesárea semeadas: placenta prévia, bebê em situação transversa, herpes ativa, ausência de dilatação, desproporção céfalo-pélvica, parada de progressão, sofrimento fetal agudo, mãe HIV positivo, eclâmpsia, prolapso de cordão, descolamento prematuro de placenta, hemorragia, ligadura de trompas, bolsa rota e circular de cordão.

### Jornada 7 — Manter catálogos

Quem administra prepara o sistema antes da equipe clínica depender dele.

- **Hospital:** nome, descrição e endereço completo, com UF.
- **Médico:** nome, descrição e especialidade obrigatória. A semente de especialidade inclui clínica geral, obstetrícia, ginecologia, pediatria, anestesiologia e outras.
- **Doula:** nome e descrição.
- **Plano, profissão, ocupação e listas clínicas:** nome e, quando existe, código ou descrição. Plano de saúde tem código.

As listas são editáveis na aplicação gerada, no padrão de cadastro do JHipster: listar, criar, abrir, editar, excluir. Não há fluxo de aprovação.

Algumas descrições da semente estão inconsistentes ou com grafia a revisar — por exemplo, descrições de tipo sanguíneo que repetem "Tipo A", e grafias como "Gemelear" e "Ressucitação". Como a gestão pode editar o catálogo, vale uma leitura antes de usar a base com paciente real. Os arquivos estão em [`custom/src/main/resources/config/liquibase/data/`](custom/src/main/resources/config/liquibase/data).

### O que a pessoa usuária não encontra

- Uma segunda gestação da mesma pessoa. A ligação é um-para-um.
- Várias consultas de pré-natal ao longo das semanas. A avaliação é um registro ligado à gestação, não uma agenda.
- Intercorrência desta gestação presa na ficha. A lista existe; o vínculo não.
- Mais de um bebê. O um-para-um não representa gemelaridade, e o muitos-para-muitos paralelo não tem tela que o explique.
- O mesmo hospital, a mesma doula ou o mesmo médico em dois partos. Essas ligações também são um-para-um. Posição e local de nascimento podem ser reutilizados.
- Exame, receita, vacina, curva de peso materno ou cartão da gestante impresso.
- Área logada da própria gestante.
- Relatório de taxa de cesárea, de pele a pele ou de via desejada versus realizada.

### Suporte no produto

| Canal  | Onde aparece                                                                                                                                               |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FAQ    | `https://www.gestar.me/faq/`, cartão da página inicial                                                                                                     |
| E-mail | `suporte@gestar.me`                                                                                                                                        |
| Idioma | Português do Brasil na interface customizada. Inglês tem arquivo global customizado. Espanhol está previsto no gerador, sem pasta de tradução em `custom/` |

---

## Visão técnica

### Natureza deste repositório

Clonar o repositório não produz uma aplicação que sobe. O que está versionado é o projeto JHipster antes da geração completa, mais o que a equipe decidiu preservar por cima do código gerado.

| Peça                                                         | Papel                                                                                                         |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| [`.yo-rc.json`](.yo-rc.json)                                 | Opções do gerador. É a memória do `jhipster`                                                                  |
| [`jhipster-jdl.jh`](jhipster-jdl.jh)                         | Entidades, campos, validações e relacionamentos                                                               |
| [`custom/`](custom)                                          | Overlay copiado sobre o código gerado: navegação, home, i18n, ficha da gestante, logotipo e CSV de referência |
| [`setup-default-data.sh`](setup-default-data.sh)             | Troca, nos changelogs, a carga fake pela carga real e inclui o contexto `prod`                                |
| [`update-project.sh`](update-project.sh)                     | Gera em diretório isolado, com Node/JHipster pinados, sem commits, reset ou push                              |
| [`deploy-project.sh`](deploy-project.sh)                     | Executa verificação Maven com perfil `prod`; o destino de deploy é externo                                    |
| [`docs/`](docs)                                              | Caso de uso                                                                                                   |
| [`funcionalidades-do-menu.txt`](funcionalidades-do-menu.txt) | Desenho do menu, não a implementação                                                                          |

O [`.gitignore`](.gitignore) ignora `target/`, `node_modules/`, `.build/` e artefatos de IDE. O código gerado está versionado neste branch; [`update-project.sh`](update-project.sh) gera uma cópia isolada e não sobrescreve nem publica o diretório atual.

### Stack confirmada no gerador

Tudo abaixo está em [`.yo-rc.json`](.yo-rc.json) e em [`application.jdl`](application.jdl). O baseline atualmente gerado usa JHipster 9.4.0, Spring Boot 4.1.1, Angular 22.1.6 e Java 21 como compilação.

| Opção                  | Valor                                                                          |
| ---------------------- | ------------------------------------------------------------------------------ |
| `jhipsterVersion`      | 9.4.0                                                                          |
| `applicationType`      | `monolith`                                                                     |
| `baseName`             | `gestarme`                                                                     |
| `packageName`          | `io.entrerios.gestarme`                                                        |
| `serverPort`           | 8080                                                                           |
| `authenticationType`   | `jwt`                                                                          |
| `cacheProvider`        | `no`                                                                           |
| `enableHibernateCache` | `false`                                                                        |
| `databaseType`         | `sql`                                                                          |
| `devDatabaseType`      | `h2Memory`                                                                     |
| `prodDatabaseType`     | `postgresql`                                                                   |
| `buildTool`            | `maven`                                                                        |
| `clientFramework`      | `angular`                                                                      |
| `clientPackageManager` | `npm`                                                                          |
| `useSass`              | `true`                                                                         |
| `clientTheme`          | `pulse`                                                                        |
| `clientThemeVariant`   | `dark`                                                                         |
| `enableTranslation`    | `true`                                                                         |
| `nativeLanguage`       | `pt-br`                                                                        |
| `languages`            | `pt-br`, `en`, `es`                                                            |
| `websocket`            | desligado                                                                      |
| `searchEngine`         | desligado                                                                      |
| `messageBroker`        | desligado                                                                      |
| `serviceDiscoveryType` | desligado                                                                      |
| `enableSwaggerCodegen` | `false`                                                                        |
| `testFrameworks`       | Vitest/Cypress dependente do perfil gerado; Cypress não é executado na geração |
| `blueprints`           | nenhum                                                                         |

Arquitetura resultante, no desenho padrão desse gerador: API REST em Spring, persistência JPA com Liquibase, segunda via de cache Hibernate em Ehcache, cliente Angular servido pelo próprio monólito, autenticação JWT stateless. Desenvolvimento sobe com H2 em memória. Produção espera PostgreSQL.

Não há, nas opções, busca textual, fila, WebSocket nem descoberta de serviço. Escalar isso para vários nós exige cuidado extra com Ehcache local e com o segredo JWT compartilhado — nada disso está configurado aqui.

### Modelo de domínio

```mermaid
erDiagram
    Gestante ||--o| Gestacao : "OneToOne obrigatório"
    Gestante ||--o| Bebe : "OneToOne obrigatório"
    Gestacao ||--o| Bebe : "OneToOne obrigatório"
    Gestacao }o--o{ Bebe : "ManyToMany adicional"
    Gestacao ||--o| AvaliacaoDaGestacao : "OneToOne"
    AvaliacaoDaGestacao }o--o{ AntecedenteDeSaude : "história familiar"
    AntecedenteDeSaude }o--|| GrauDeParentesco : "obrigatório"
    Bebe ||--o| RegistroDeParto : "OneToOne obrigatório no parto"
    Bebe }o--o{ AspectoDoRecemNascido : "cuidados imediatos"
    Bebe }o--o| Sexo : "ManyToOne"
    Bebe }o--o| TipoSanguineo : "ManyToOne"
    RegistroDeParto ||--o| ViaDeParto : "desejada, OneToOne"
    RegistroDeParto ||--o| ViaDeParto : "realizada, OneToOne"
    RegistroDeParto }o--o| PosicaoDeParto : "ManyToOne"
    RegistroDeParto }o--o| LocalDeNascimento : "ManyToOne"
    RegistroDeParto ||--o| Hospital : "OneToOne"
    RegistroDeParto ||--o| Doula : "OneToOne"
    RegistroDeParto ||--o| Medico : "obstetra, OneToOne"
    RegistroDeParto ||--o| Medico : "pediatra, OneToOne"
    RegistroDeParto }o--o{ IntercorrenciaDoParto : ""
    RegistroDeParto }o--o{ IndicacaoDeCesarea : ""
    Gestante }o--|| Profissao : "ManyToOne obrigatória"
    Gestante }o--|| Ocupacao : "ManyToOne obrigatória"
    Gestante }o--o| NivelDeEscolaridade : "ManyToOne"
    Gestante }o--o| PlanoDeSaude : "ManyToOne"
    Gestante }o--o| EstadoCivil : "ManyToOne"
    Gestante }o--o| TipoSanguineo : "ManyToOne"
    Gestante }o--o| UnidadeFederativa : "ManyToOne"
    Hospital }o--o| UnidadeFederativa : "ManyToOne"
    Medico }o--|| EspecialidadeMedica : "ManyToOne obrigatória"
```

A cardinalidade do diagrama segue o JDL, não o desejo clínico. Onde o JDL diz `OneToOne`, a geração trata os dois lados como um só par.

Entidades de registro:

| Entidade              | Campos próprios                                                  | Liga-se a                                                                                                |
| --------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `Gestante`            | Cadastro, contato, endereço                                      | Profissão e ocupação obrigatórias; escolaridade, plano, tipo sanguíneo, estado civil, UF                 |
| `Gestacao`            | DUM, DPP, DPP de ultrassom, observação                           | Gestante obrigatória, em um-para-um. Também muitos-para-muitos com bebê                                  |
| `AvaliacaoDaGestacao` | Data                                                             | Um-para-um com gestação; muitos-para-muitos com antecedente                                              |
| `Bebe`                | Nome, IG, peso, altura, Apgar, Capurro, clampeamento, observação | Gestante e gestação obrigatórias; sexo, tipo sanguíneo, aspectos                                         |
| `RegistroDeParto`     | Data, duração, observação                                        | Bebê obrigatório; vias, posição, local, hospital, doula, obstetra, pediatra, intercorrências, indicações |

Entidades de catálogo, sem fluxo clínico próprio: `Hospital`, `Doula`, `Medico`, `AntecedenteDeSaude`, `IntercorrenciaDaGestacao`, `IntercorrenciaDoParto`, `PlanoDeSaude`, `Profissao`, `EspecialidadeMedica`, `Ocupacao`, `AspectoDoRecemNascido`, `IndicacaoDeCesarea`, `GrauDeParentesco`, `ViaDeParto`, `NivelDeEscolaridade`, `Sexo`, `EstadoCivil`, `UnidadeFederativa`, `LocalDeNascimento`, `PosicaoDeParto`, `TipoSanguineo`.

Paginação declarada no JDL: `Gestante` e `AvaliacaoDaGestacao`. As demais listas seguem o padrão do gerador na importação.

Comentários que o JDL deixa de fora de propósito, e que portanto não existem na aplicação gerada:

- WhatsApp e Instagram na gestante.
- Flag `ativo` nos catálogos.
- `RegistroDeParto` → `Gestacao` e `RegistroDeParto` → `Gestante`.
- Um vínculo genérico de médico no parto, substituído pelos relacionamentos nomeados Obstetra e Pediatra.

`IntercorrenciaDaGestacao` não está comentada: a entidade é gerada. O que falta é relacionamento. Ela não aparece na avaliação nem na gestação.

### Cardinalidades que o time clínico precisa conhecer

O bloco `relationship OneToOne` do JDL inclui vínculos que, no cuidado, são muitos-para-um. O gerador não corrige essa escolha. O bloco `ManyToOne` — profissão, ocupação, plano, posição, local, sexo, tipo sanguíneo — permite reutilizar o mesmo item. O bloco `OneToOne` não.

- **Uma gestação por gestante.** A segunda gravidez não é outro registro de `Gestacao`. Exige mudança de modelo.
- **Um bebê por gestante e um bebê por gestação.** O muitos-para-muitos paralelo não corrige a tela; duplica o conceito.
- **Uma avaliação por gestação.** Não há lista de consultas.
- **Um registro de parto por bebê.**
- **Um parto por hospital, por doula e por médico em cada papel.** O mesmo hospital não pode ser escolhido num segundo registro enquanto a ligação for um-para-um. Posição e local de nascimento não têm esse teto: estão em `ManyToOne`.
- **Obstetra e pediatra são a mesma tabela `Medico`.** A especialidade não restringe o papel. Um clínico geral pode ser gravado como obstetra. As duas ligações continuam um-para-um, cada uma com o seu nome.
- **Via desejada e via realizada são duas associações um-para-um com `ViaDeParto`.** A semente só tem cesárea e parto normal. Fórceps, vácuo-extrator ou parto na água não existem até alguém incluí-los — e a cardinalidade atual também impede a mesma via de ser referenciada por dois partos.
- **Apgar é `String`.** Não há Apgar de 1 e de 5 minutos como números.
- **CPF, celular e CEP são tamanho, não formato validado por algoritmo.**

### API e cliente depois da geração

O JHipster 9.4.0, com essas opções, gera para cada entidade um recurso REST sob `/api`, serviço, repositório e telas Angular de lista, detalhe, edição e exclusão. O código gerado está versionado; customizações específicas devem ser integradas sem destruir o baseline.

Traduções customizadas:

- [`custom/src/main/webapp/i18n/pt-br/global.json`](custom/src/main/webapp/i18n/pt-br/global.json) — menu, inclusive "Registros" e "Configuração".
- [`custom/src/main/webapp/i18n/pt-br/gestante.json`](custom/src/main/webapp/i18n/pt-br/gestante.json) — rótulos da ficha.
- [`custom/src/main/webapp/i18n/pt-br/home.json`](custom/src/main/webapp/i18n/pt-br/home.json) — sessão, FAQ e e-mail.
- [`custom/src/main/webapp/i18n/en/global.json`](custom/src/main/webapp/i18n/en/global.json) — global em inglês.
- `pt-br_OFF/` — cópia inativa, não é a pasta que o Angular carrega.

Não há `custom/src/main/webapp/i18n/es`. Espanhol só passa a existir de fato se a geração criar a pasta e alguém traduzir.

O logotipo usado pela marca fica em [`custom/src/main/webapp/content/images/gestarme.png`](custom/src/main/webapp/content/images/gestarme.png).

### Dados de referência

Os CSV usam `;` como separador e vivem em [`custom/src/main/resources/config/liquibase/data/`](custom/src/main/resources/config/liquibase/data). [`setup-default-data.sh`](setup-default-data.sh) só roda depois da geração, porque edita XML que ainda não está no repositório. Para cada catálogo listado no script, ele:

1. Troca `config/liquibase/fake-data` por `config/liquibase/data`.
2. Inclui `prod` ao lado de `faker` no contexto do changeset.

Assim a semente real entra em desenvolvimento e em produção, em vez do gerador fictício do JHipster. O script não altera o changelog da gestante, da gestação, do bebê nem do parto: esses continuam sem carga de paciente.

Há um `grau_de_parentesco.csv.bak` ao lado do CSV ativo. O script não o carrega.

### Rewrite Next.js/TypeScript

A próxima implementação mantenível vive em [`apps/web/`](apps/web). Ela usa Next.js, TypeScript, PostgreSQL, Drizzle e migrations SQL versionadas.

```bash
# executar migrations e iniciar o servidor Next
./scripts/run-next.sh

# lint e build do rewrite
./scripts/test-next.sh
```

O aplicativo Next é servido em `http://localhost:3000`. O backend legado continua disponível em `http://localhost:8080` até o rewrite completar a migração funcional e os dados serem migrados. Não use o banco de desenvolvimento H2 ou os usuários padrão para dado real.

Detalhes operacionais e de implantação estão em [`docs/NEXT_REWRITE_OPERATIONS.md`](docs/NEXT_REWRITE_OPERATIONS.md).

### Como regenerar

Pré-requisitos: JDK 21-25, Node.js 24 LTS, npm, Maven wrapper versionado e Git. JHipster 9.4.0 é executado pela versão isolada definida no script, sem depender de uma instalação global.

[`update-project.sh`](update-project.sh) não é um script de "atualizar dependência". Ele faz, nesta ordem:

1. `git add` e commit de `jhipster-jdl.jh`.
2. `git add` e commit de `custom/`.
3. `git push origin master`.
4. `git reset --hard HEAD`, `git clean -fd`, fetch e `git pull --rebase`.
5. `jhipster --skip-prompts --force`.
6. `jhipster import-jdl jhipster-jdl.jh --skip-prompts --force`.
7. Se o argumento não for `nocustom`, copia `custom/*` para a raiz gerada e roda [`setup-default-data.sh`](setup-default-data.sh).
8. `mvn clean` e `./mvnw`.

Consequências práticas:

- O push vai para `master`. O branch padrão deste repositório é `main`. Não rode o script esperando que ele publique em `main`.
- `reset --hard` e `clean -fd` apagam trabalho não commitado, inclusive `src/` gerado.
- Rodar de novo o gerador por cima de uma edição feita só em `src/` perde a edição. O que deve sobreviver mora em `custom/` ou no JDL.
- `nocustom` regenera sem overlay e sem a troca dos CSV.

Não há, no repositório, um `docker-compose` de produção nem um pipeline de CI.

### Executar em desenvolvimento

Backend e frontend podem ser iniciados com os scripts versionados:

```bash
./scripts/run-dev.sh
```

O comando inicia o Spring Boot em `http://localhost:8080` usando o perfil `dev` e H2 em memória.

Para iniciar apenas o Maven antigo/gerado:

```bash
./mvnw
```

A aplicação escuta a porta 8080. O H2 em memória não sobrevive a uma reinicialização. O console H2, no desenho padrão do gerador, fica sob o caminho de desenvolvimento; o script de atualização deixa comentada a abertura de `http://localhost:8080` e de `http://localhost:8080/h2-console`.

Perfil de produção, ainda local, exige PostgreSQL e as variáveis que o JHipster documenta para o datasource. O atalho do repositório é:

[`deploy-project.sh`](deploy-project.sh) executa Maven com o perfil `prod` e não pula testes ou verificações. Produção ainda requer configuração externa de banco, segredo JWT e credenciais.

### Deploy

### Testes

O pipeline local e o CI usam os mesmos comandos:

```bash
./scripts/test.sh backend
./scripts/test.sh frontend
```

Use `./scripts/test.sh all` para executar ambos. O backend usa JDK 21-25 e o frontend usa Node.js 24 LTS. A GitHub Actions workflow em [`.github/workflows/ci.yml`](.github/workflows/ci.yml) separa backend e frontend em jobs independentes.

[`deploy-project.sh`](deploy-project.sh) executa `./mvnw --batch-mode --activate-profiles prod verify` e valida o artefato sem publicar em um provedor específico. O deploy é uma etapa separada, que deve usar um OCI artifact digestado e credenciais externas.

Antes de apontar esse deploy para dado de paciente: troque senhas padrão, troque o segredo JWT, confirme que os CSV de catálogo são os desejados em produção e restrinja quem recebe `ROLE_ADMIN`.

### Segurança

- Autenticação JWT, sem sessão de servidor. O cliente guarda o token.
- Papéis efetivos nesta customização: autenticado e `ROLE_ADMIN`. O usuário comum alcança a gestante. O restante do prontuário e todos os catálogos estão no administrador.
- A página inicial e [`global.json`](custom/src/main/webapp/i18n/pt-br/global.json) publicam `admin` / `admin` e `user` / `user`. Isso é conta de desenvolvimento do gerador.
- [`.yo-rc.json`](.yo-rc.json) guarda `jwtSecretKey` do gerador. Não copie esse valor para produção. Gere outro segredo no ambiente e considere o valor commitado como comprometido para qualquer uso real, porque o repositório é público.
- Os recursos REST gerados exigem autenticação no desenho padrão do JHipster. Ainda assim, a navegação não substitui autorização server-side: adicione e teste papéis específicos antes de usar dado real.
- Auditoria do JHipster cobre eventos de segurança da plataforma, não cada campo clínico alterado.
- O overlay não adiciona criptografia de campo, mascaramento de CPF na lista nem trilha de consentimento.

### Fluxo de uma alteração de domínio

1. Edite [`jhipster-jdl.jh`](jhipster-jdl.jh). Relacionamento novo, campo novo ou validação nova nascem aí.
2. Se a tela, o menu, o texto ou o CSV precisarem sobreviver à próxima geração, edite o arquivo correspondente em `custom/`.
3. Regenere com o procedimento acima, ciente do push e do reset.
4. Confira se `setup-default-data.sh` ainda aponta para os changelogs certos quando uma entidade de catálogo nova for criada. O script lista os arquivos pelo nome; entidade nova não entra sozinha.
5. Não corrija só o Java ou o Angular gerados se a correção tiver de durar. A próxima importação do JDL apaga essa correção.

---

## Mapa do repositório

```text
.
├── .yo-rc.json                  # configuração gerada do JHipster 9.4.0
├── application.jdl             # aplicação monólito moderna
├── jhipster-jdl.jh              # modelo de domínio
├── funcionalidades-do-menu.txt  # menu desejado
├── update-project.sh            # regenera, copia custom/, recarrega CSV
├── setup-default-data.sh        # aponta o Liquibase para os CSV reais
├── deploy-project.sh            # mvnw --activate-profiles prod verify
├── docs/
│   ├── use-case-gestarme.svg
│   └── use-case-gestarme.txt
└── custom/
    └── src/main/
        ├── resources/config/liquibase/data/   # vocabulário semeado
        └── webapp/
            ├── app/entities/gestante/         # ficha customizada
            ├── app/home/                      # página inicial
            ├── app/layouts/navbar/            # menu e papéis
            ├── content/images/gestarme.png
            └── i18n/                          # pt-br e en
```

---

## Limites conhecidos

Estes não são palpites de roadmap. São diferenças visíveis entre o caso de uso, o JDL e a navegação.

| Limite                                                                    | Onde se vê                                                                                         |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Branch do script é `master`; o padrão do repositório é `main`             | [`update-project.sh`](update-project.sh)                                                           |
| Papéis de negócio não existem como authority                              | Navbar versus [docs/use-case-gestarme.txt](docs/use-case-gestarme.txt)                             |
| Quase todo o prontuário está em `ROLE_ADMIN`                              | Navbar                                                                                             |
| Uma gestação por gestante; um bebê; um parto por hospital, doula e médico | Bloco `OneToOne` em [`jhipster-jdl.jh`](jhipster-jdl.jh)                                           |
| Avaliação única por gestação                                              | JDL, `OneToOne`                                                                                    |
| Intercorrência da gestação sem vínculo                                    | Entidade sem `relationship`                                                                        |
| WhatsApp, Instagram e `ativo` comentados                                  | JDL                                                                                                |
| Sem dashboard, sem portal da gestante, sem exame ou prescrição            | Ausência de entidade                                                                               |
| Cobertura clínica ainda limitada                                          | Falta modelo de múltiplas gestações, evolução por consulta e vínculo de intercorrência da gestação |
| Sem código gerado neste branch                                            | Árvore do repositório                                                                              |
| Semente com descrições e grafias a revisar                                | CSV em `liquibase/data`                                                                            |
| Segredo JWT e senhas padrão de desenvolvimento                            | `.yo-rc.json` e home                                                                               |

O diagrama de casos de uso continua sendo a intenção de produto. A navegação e o JDL são o que a geração realmente produz hoje.

---

Gestar.me organiza o registro. A conduta continua com quem cuida.
