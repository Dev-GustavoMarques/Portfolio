// FONTE ÚNICA DE CONTEÚDO DO PORTFÓLIO.
// Todo texto que aparece na tela vem deste arquivo. Para mudar um dado, mude aqui.
// Regra do CLAUDE.md: ao alterar um dado, atualize também public/portfolio.pdf e curriculo.md.
// Não inventar habilidade, certificação, cargo, data ou número. Sem projetos (decisão do Gustavo).

// Dados gerais, usados no topo da página e no rodapé.
export const perfil = {
  nome: 'Gustavo Marques',
  titulo: 'Estudante de Engenharia de Software',
  local: 'São Luís, MA',
  tecnologias: 'Python, JavaScript, React, HTML e CSS',
  atualizadoEm: 'dezembro de 2026',
  // Usado no indicador "Experiência desde" da primeira tela (início no currículo: Abr/2025)
  experienciaDesde: '2025',
  // O PDF fica em public/, então o endereço dele no site é /portfolio.pdf
  curriculo: { arquivo: '/portfolio.pdf', nomeDownload: 'Gustavo-Marques-Portfolio.pdf' },
}

// Contatos: cada um vira um "pad" (ponto dourado) ligado à trilha do topo.
// "valor" é o que aparece escrito; "href" é para onde o clique leva.
export const contatos = [
  {
    id: 'github',
    rotulo: 'GitHub',
    valor: 'github.com/Dev-GustavoMarques',
    href: 'https://github.com/Dev-GustavoMarques',
    externo: true,
  },
  {
    id: 'linkedin',
    rotulo: 'LinkedIn',
    valor: 'Gustavo Marques',
    href: 'https://www.linkedin.com/in/gustavo-marques-744b6837b',
    externo: true,
  },
  {
    id: 'email',
    rotulo: 'E-mail',
    valor: 'devgustavomarques27@gmail.com',
    href: 'mailto:devgustavomarques27@gmail.com',
    externo: false,
  },
  {
    id: 'telefone',
    rotulo: 'Telefone',
    valor: '(98) 98600-7638',
    href: 'tel:+5598986007638',
    externo: false,
  },
]

export const sobre =
  'Estudante de Engenharia de Software na Uniceuma, com início em agosto de 2026. Tenho experiência prática com manutenção de computadores e hardware desde 2025 e atualmente estudo programação em Python e desenvolvimento web, mas busco me aprofundar em back end e IA. Busco oportunidades em São Luís, presenciais, híbridas ou remotas, para aplicar meus conhecimentos em projetos reais.'

export const experiencia = {
  cargo: 'Técnico de hardware de informática',
  empresa: 'JR Games e Infor',
  periodo: 'Abr/2025 – atual',
  regime: 'Tempo parcial, presencial',
  local: 'São Luís, MA',
  // O cargo atual fica no tempo presente ("atendo", "faço"), conforme o CLAUDE.md.
  resumo:
    'Conserto de controles de videogame, notebooks e computadores. Diagnóstico de defeitos de software e hardware, troca de peças e manutenção.',
  topicos: [
    'Atendo clientes presencialmente, registrando os equipamentos recebidos e o relato do problema.',
    'Faço o fluxo de ordens de serviço: abro a OS, registro cada equipamento e acompanho o status até a entrega ou a retirada.',
    'Organizo o atendimento em equipe com outro técnico, mantendo os prazos e o status dos consertos atualizados.',
  ],
}

export const formacao = {
  curso: 'Engenharia de Software',
  instituicao: 'Uniceuma',
  periodo: 'Ago/2026 – Jun/2030 (previsto)',
}

// Ordem: da mais recente para a mais antiga (mesma ordem do currículo).
// "descricao" e "link" são opcionais.
export const certificacoes = [
  {
    titulo: 'Maratona de Programação',
    emissor: 'Uniceuma, Oxygeni Hub e TechX',
    data: 'Out/2026',
    descricao:
      'Participação em 4 horas de prática, em que foram testados conhecimentos de lógica de programação com Python.',
  },
  {
    titulo: 'Introduction to HTML, CSS, & JavaScript',
    emissor: 'IBM (Coursera)',
    data: 'Out/2026',
    link: 'https://www.coursera.org/account/accomplishments/records/RJ576O3U0Z1F',
  },
  {
    titulo: 'JavaScript Basics',
    emissor: 'University of California, Davis (Coursera)',
    data: 'Out/2026',
    link: 'https://www.coursera.org/account/accomplishments/records/9TPP955F2AJR',
  },
  {
    titulo: 'Design de Experiência e Prototipação',
    emissor: 'Coursera',
    data: 'Set/2026',
    descricao:
      'Fundamentos de UX/UI para criar interfaces intuitivas, acessíveis e centradas no usuário, da pesquisa à prototipação.',
    link: 'https://www.coursera.org/account/accomplishments/badge/P0aiEr16RPiGohK9esT4Dw',
  },
]

// As habilidades são exatamente as do currículo; só foram agrupadas para leitura.
export const habilidades = [
  {
    grupo: 'Desenvolvimento',
    itens: ['Python', 'JavaScript', 'React', 'HTML e CSS', 'Git e GitHub'],
  },
  {
    grupo: 'Hardware',
    itens: ['Conserto de computadores e controles de videogame', 'Assistência técnica'],
  },
  {
    grupo: 'Geral',
    itens: ['Resolução de problemas', 'Trabalho em equipe', 'Inglês intermediário'],
  },
]

// Links da navegação do topo. "id" tem que bater com o id da seção correspondente.
export const navegacao = [
  { id: 'sobre', rotulo: 'Sobre' },
  { id: 'experiencia', rotulo: 'Experiência' },
  { id: 'formacao', rotulo: 'Formação' },
  { id: 'habilidades', rotulo: 'Habilidades' },
]
