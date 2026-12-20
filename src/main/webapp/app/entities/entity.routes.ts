import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'user-management',
    title: 'userManagement.home.title',
    loadChildren: () => import('./admin/user-management/user-management.routes'),
  },
  {
    path: 'authority',
    title: 'gestarmeApp.adminAuthority.home.title',
    loadChildren: () => import('./admin/authority/authority.routes'),
  },
  {
    path: 'gestante',
    title: 'gestarmeApp.gestante.home.title',
    loadChildren: () => import('./gestante/gestante.routes'),
  },
  {
    path: 'avaliacao-da-gestacao',
    title: 'gestarmeApp.avaliacaoDaGestacao.home.title',
    loadChildren: () => import('./avaliacao-da-gestacao/avaliacao-da-gestacao.routes'),
  },
  {
    path: 'gestacao',
    title: 'gestarmeApp.gestacao.home.title',
    loadChildren: () => import('./gestacao/gestacao.routes'),
  },
  {
    path: 'bebe',
    title: 'gestarmeApp.bebe.home.title',
    loadChildren: () => import('./bebe/bebe.routes'),
  },
  {
    path: 'hospital',
    title: 'gestarmeApp.hospital.home.title',
    loadChildren: () => import('./hospital/hospital.routes'),
  },
  {
    path: 'registro-de-parto',
    title: 'gestarmeApp.registroDeParto.home.title',
    loadChildren: () => import('./registro-de-parto/registro-de-parto.routes'),
  },
  {
    path: 'doula',
    title: 'gestarmeApp.doula.home.title',
    loadChildren: () => import('./doula/doula.routes'),
  },
  {
    path: 'medico',
    title: 'gestarmeApp.medico.home.title',
    loadChildren: () => import('./medico/medico.routes'),
  },
  {
    path: 'antecedente-de-saude',
    title: 'gestarmeApp.antecedenteDeSaude.home.title',
    loadChildren: () => import('./antecedente-de-saude/antecedente-de-saude.routes'),
  },
  {
    path: 'intercorrencia-da-gestacao',
    title: 'gestarmeApp.intercorrenciaDaGestacao.home.title',
    loadChildren: () => import('./intercorrencia-da-gestacao/intercorrencia-da-gestacao.routes'),
  },
  {
    path: 'intercorrencia-do-parto',
    title: 'gestarmeApp.intercorrenciaDoParto.home.title',
    loadChildren: () => import('./intercorrencia-do-parto/intercorrencia-do-parto.routes'),
  },
  {
    path: 'plano-de-saude',
    title: 'gestarmeApp.planoDeSaude.home.title',
    loadChildren: () => import('./plano-de-saude/plano-de-saude.routes'),
  },
  {
    path: 'profissao',
    title: 'gestarmeApp.profissao.home.title',
    loadChildren: () => import('./profissao/profissao.routes'),
  },
  {
    path: 'especialidade-medica',
    title: 'gestarmeApp.especialidadeMedica.home.title',
    loadChildren: () => import('./especialidade-medica/especialidade-medica.routes'),
  },
  {
    path: 'ocupacao',
    title: 'gestarmeApp.ocupacao.home.title',
    loadChildren: () => import('./ocupacao/ocupacao.routes'),
  },
  {
    path: 'aspecto-do-recem-nascido',
    title: 'gestarmeApp.aspectoDoRecemNascido.home.title',
    loadChildren: () => import('./aspecto-do-recem-nascido/aspecto-do-recem-nascido.routes'),
  },
  {
    path: 'indicacao-de-cesarea',
    title: 'gestarmeApp.indicacaoDeCesarea.home.title',
    loadChildren: () => import('./indicacao-de-cesarea/indicacao-de-cesarea.routes'),
  },
  {
    path: 'grau-de-parentesco',
    title: 'gestarmeApp.grauDeParentesco.home.title',
    loadChildren: () => import('./grau-de-parentesco/grau-de-parentesco.routes'),
  },
  {
    path: 'via-de-parto',
    title: 'gestarmeApp.viaDeParto.home.title',
    loadChildren: () => import('./via-de-parto/via-de-parto.routes'),
  },
  {
    path: 'nivel-de-escolaridade',
    title: 'gestarmeApp.nivelDeEscolaridade.home.title',
    loadChildren: () => import('./nivel-de-escolaridade/nivel-de-escolaridade.routes'),
  },
  {
    path: 'sexo',
    title: 'gestarmeApp.sexo.home.title',
    loadChildren: () => import('./sexo/sexo.routes'),
  },
  {
    path: 'estado-civil',
    title: 'gestarmeApp.estadoCivil.home.title',
    loadChildren: () => import('./estado-civil/estado-civil.routes'),
  },
  {
    path: 'unidade-federativa',
    title: 'gestarmeApp.unidadeFederativa.home.title',
    loadChildren: () => import('./unidade-federativa/unidade-federativa.routes'),
  },
  {
    path: 'local-de-nascimento',
    title: 'gestarmeApp.localDeNascimento.home.title',
    loadChildren: () => import('./local-de-nascimento/local-de-nascimento.routes'),
  },
  {
    path: 'posicao-de-parto',
    title: 'gestarmeApp.posicaoDeParto.home.title',
    loadChildren: () => import('./posicao-de-parto/posicao-de-parto.routes'),
  },
  {
    path: 'tipo-sanguineo',
    title: 'gestarmeApp.tipoSanguineo.home.title',
    loadChildren: () => import('./tipo-sanguineo/tipo-sanguineo.routes'),
  },
  // jhipster-needle-add-entity-route - JHipster will add entity modules routes here
];

export default routes;
