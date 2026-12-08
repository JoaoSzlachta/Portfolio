import type { ProjectCategory } from '../types/portfolio';

export const PERSONAL_PROJECTS: ProjectCategory[] = [
  {
    id: 'web',
    section: 'Web',
    projects: [
      {
        id: 'copy-spotify',
        image: 'assets/projects-img/copyspotify.png',
        link: 'https://github.com/JoaoSzlachta/CopySpotify.git',
        title: 'CopySpotify',
        altText: 'Page of a copy of spotify interface',
        description: [
          {
            type: 'text',
            text: 'Cópia da interface do Spotify para estudo de desenvolvimento web.',
          },
        ],
      },
    ],
  },
  {
    id: 'creative-coding',
    section: 'Creative Coding',
    projects: [
      {
        id: 'slime-molds-physarum',
        image: 'assets/projects-img/cc-physarum.png',
        link: 'https://editor.p5js.org/DevArtist/sketches/1FXk0LOhK',
        title: 'Slime Molds (Physarum)',
        altText: 'Physarum moving pattern',
        description: [
          {
            type: 'text',
            text: 'Padrão de movimentação de Physarum',
          },
        ],
      },
    ],
  },
];

export const ACADEMIC_PROJECTS: ProjectCategory[] = [
  {
    id: 'analises-algoritmos',
    section: 'Análises e Algorítmos',
    projects: [
      {
        id: 'math-methods',
        image: 'assets/projects-img/mathmethodshexo.png',
        link: 'https://joaobszlachta.github.io/MathMethodsHexo/',
        title: 'Math Methods',
        altText: 'Initial page of Math Methods blog in Hexo',
        description: [
          {
            type: 'text',
            text: 'Blog construído com Hexo para registrar estudos sobre métodos de ajustes de curvas.',
          },
        ],
      },
      {
        id: 'interpolation-methods',
        image: 'assets/projects-img/interpolationMethods.png',
        link: 'https://joaobszlachta.github.io/InterpolationMethods/',
        title: 'Métodos de Interpolação',
        altText:
          'Single-page where is able to calculate the interpolation of a group of points using Newton or Lagrange methods',
        description: [
          {
            type: 'text',
            text: 'Página que calcula a interpolação de pontos através dos métodos de Newton ou Lagrange.',
          },
        ],
      },
      {
        id: 'linear-regression',
        image: 'assets/projects-img/linearRegression.png',
        link: 'https://joaobszlachta.github.io/LinearRegression/',
        title: 'Regressão Linear',
        altText:
          'Single-page where is able to calculate the linear regression of a group of points',
        description: [
          {
            type: 'text',
            text: 'Página que calcula a regressão linear de pontos através do método dos Mínimos Quadrados.',
          },
        ],
      },
      {
        id: 'sorting-algorithm-analysis',
        image: 'assets/projects-img/analisesdealgoritmosdeordenacao.png',
        link: 'https://github.com/JoaoBSzlachta/Sorting-Algorithm-Analysis?tab=readme-ov-file',
        title: 'Análise de Algoritmos de Ordenação',
        altText: 'Study where is compared the performance of four sort methods',
        description: [
          {
            type: 'text',
            text: 'Estudo onde é comparada a curva de desempenho de quatro algoritmos de ordenação (Bubble, Insertion, Merge e Selection).',
          },
        ],
      },
      {
        id: 'intelligent-agent-study',
        image: 'assets/projects-img/intelligentagentstudy.png',
        link: 'https://github.com/JoaoBSzlachta/Intelligent_Agent_Study',
        title: 'Intelligent Agent Study',
        altText:
          'Beginning of ReadMe file in GitHub repository of Intelligent Agent Study',
        description: [
          {
            type: 'text',
            text: 'Estudo sobre agentes inteligentes feito sobre a análise do jogo paciência. O código dos agentes foi construído com Python.',
          },
        ],
      },
    ],
  },
  {
    id: 'jogos',
    section: 'Jogos',
    projects: [
      {
        id: 'running-nikuman',
        image: 'assets/projects-img/runningnikuman.png',
        link: 'https://www.greenfoot.org/scenarios/31239',
        title: 'Running Nikuman',
        altText: 'Initial page of a Web game made with Greenfoot',
        description: [
          {
            type: 'text',
            text: 'Jogo feito com Greenfoot usando Java. Construído junto com ',
          },
          {
            type: 'link',
            text: 'Marianni Artoni',
            href: 'https://github.com/MarianniArtoni',
          },
          { type: 'text', text: '.' },
        ],
      },
      {
        id: 'defend-the-crown',
        image: 'assets/projects-img/defendthecrown.png',
        link: 'http://140.238.239.164/index.html',
        title: 'Defend The Crown',
        altText: 'Initial page of a Strategic web game made with Phaser.js',
        description: [
          {
            type: 'text',
            text: 'Jogo de estratégia inspirado em shogi e xadrez feito com Phaser.js para Extensão Curricular. Construído junto com ',
          },
          {
            type: 'link',
            text: 'Felipe Bertoli',
            href: 'https://github.com/FelipeBertol',
          },
          { type: 'text', text: ', ' },
          {
            type: 'link',
            text: 'Marianni Artoni',
            href: 'https://github.com/MarianniArtoni',
          },
          { type: 'text', text: ' e ' },
          {
            type: 'link',
            text: 'Rafael Adrian',
            href: 'https://github.com/Rafaeros',
          },
          { type: 'text', text: '.' },
        ],
      },
    ],
  },
  {
    id: 'estagio-obrigatorio',
    section: 'Estágio Obrigatório',
    projects: [
      {
        id: 'sistema-analises-clinicas',
        image: 'assets/projects-img/sistemadeanalisesclinicas.png',
        title: 'Sistema de Análises Clínicas',
        altText:
          'Reports page of a Clinical Analyses System made for an internship program at university',
        unavailableLabel: 'Uso interno (código privado)',
        description: [
          {
            type: 'text',
            text: 'Sistema para gerenciamento de laudos dos exames realizados no Laboratório de Análises Clínicas da UniFil. Por ser um sistema idealizado para uso interno, ',
          },
          {
            type: 'emphasis',
            text: 'o código não está disponível para demonstração',
          },
          {
            type: 'text',
            text: '. O sistema foi construído principalmente com ',
          },
          { type: 'underline', text: 'Laravel' },
          { type: 'text', text: ', ' },
          { type: 'underline', text: 'React' },
          { type: 'text', text: ' e ' },
          { type: 'underline', text: 'MySQL' },
          { type: 'text', text: '.' },
        ],
      },
    ],
  },
];
