// FONTE ÚNICA DE CONTEÚDO DO PORTFÓLIO.
// Todo texto que aparece na tela vem deste arquivo. Para mudar um dado, mude aqui.
// Regra do CLAUDE.md: ao alterar um dado, atualize também public/portfolio.pdf.
// Não inventar habilidade, certificação, cargo, data ou número. Os projetos ficam em projetos.js.
// Depois de mudar aqui, rode "npm run curriculo" para refazer o PDF.

// Dados gerais, usados na primeira tela, no contato, no rodapé e no currículo.
export const perfil = {
  nome: 'Gustavo Marques',
  primeiroNome: 'Gustavo',
  local: 'São Luís, MA',
  // Frase grande da primeira tela e o parágrafo logo abaixo dela
  chamada: 'Construo aplicações web com React.',
  apresentacao:
    'Estudante de Engenharia de Software e técnico de hardware. Busco estágio em desenvolvimento de software.',
  subtitulo: 'Estudante de Engenharia de Software em São Luís',
  // Para mostrar uma foto em "Sobre mim": coloque o arquivo em public/ e escreva '/foto.jpg'
  foto: '/foto.jpg',
  atualizadoEm: '17 de dezembro de 2026',
  ano: '2026',
  // O PDF fica em public/, então o endereço dele no site é /portfolio.pdf
  curriculo: { arquivo: '/portfolio.pdf', nomeDownload: 'Gustavo-Marques-Portfolio.pdf' },
}

// Aparece no topo do bloco "Objetivo" do currículo
export const cargoAlvo = 'Desenvolvimento de Software'

// Bloco "Objetivo" do PDF
export const objetivo =
  'Estudante de Engenharia de Software com experiência prática em manutenção de computadores e hardware. Estudo programação em Python e desenvolvimento web e busco me aprofundar em back-end e IA. Procuro estágio presencial ou híbrido em São Luís, ou remoto, para aplicar esses conhecimentos em projetos reais.'

// Contatos: botões da seção "Contato" e cabeçalho do currículo.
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

// Parágrafos de "Sobre mim" no site.
export const sobre = [
  'Comecei Engenharia de Software na Uniceuma em agosto de 2026. Estudo programação em Python e desenvolvimento web, e quero me aprofundar em back-end e IA.',
  'Desde abril de 2025 trabalho como técnico de hardware na JR Games e Infor: conserto controles de videogame, notebooks e computadores, atendo clientes e acompanho as ordens de serviço até a entrega.',
  'Busco estágio em desenvolvimento de software: presencial ou híbrido em São Luís, ou remoto.',
]

export const experiencia = {
  cargo: 'Técnico de hardware de informática',
  empresa: 'JR Games e Infor',
  periodo: 'abr. 2025 – presente',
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
  // Atualizar o período a cada semestre
  situacao: 'cursando · 1º período · previsão jun. 2030',
}

// Ordem: da mais recente para a mais antiga (mesma ordem do currículo).
// "descricao" e "link" são opcionais. "area" agrupa as certificações no PDF.
export const certificacoes = [
  {
    area: 'Programação e web',
    titulo: 'React Basics',
    emissor: 'Meta (Coursera)',
    data: 'Dez/2026',
    link: 'https://www.coursera.org/account/accomplishments/verify/53EJ2EOOSV8J',
  },
  {
    area: 'Programação e web',
    titulo: 'Python Basics',
    emissor: 'University of Michigan (Coursera)',
    data: 'Dez/2026',
    link: 'https://coursera.org/verify/LEOO5H4UEEYE',
  },
  {
    area: 'Programação e web',
    titulo: 'Maratona de Programação',
    emissor: 'Uniceuma, Oxygeni Hub e TechX',
    data: 'Out/2026',
    descricao:
      'Participação em 4 horas de prática, em que foram testados conhecimentos de lógica de programação com Python.',
  },
  {
    area: 'Programação e web',
    titulo: 'Introduction to HTML, CSS, & JavaScript',
    emissor: 'IBM (Coursera)',
    data: 'Out/2026',
    link: 'https://www.coursera.org/account/accomplishments/records/RJ576O3U0Z1F',
  },
  {
    area: 'Programação e web',
    titulo: 'JavaScript Basics',
    emissor: 'University of California, Davis (Coursera)',
    data: 'Out/2026',
    link: 'https://www.coursera.org/account/accomplishments/records/9TPP955F2AJR',
  },
  {
    area: 'Design',
    titulo: 'Design de Experiência e Prototipação',
    emissor: 'Coursera',
    data: 'Set/2026',
    descricao:
      'Fundamentos de UX/UI para criar interfaces intuitivas, acessíveis e centradas no usuário, da pesquisa à prototipação.',
    link: 'https://www.coursera.org/account/accomplishments/badge/P0aiEr16RPiGohK9esT4Dw',
  },
]

// Grupos de habilidades: aparecem em "Sobre mim" e no currículo.
export const habilidades = [
  { grupo: 'Desenvolvimento', itens: ['Python', 'JavaScript', 'React', 'HTML e CSS'] },
  { grupo: 'Ferramentas', itens: ['Git e GitHub'] },
  {
    grupo: 'Hardware',
    itens: ['Conserto de computadores e controles de videogame', 'Assistência técnica'],
  },
  { grupo: 'Geral', itens: ['Resolução de problemas', 'Trabalho em equipe'] },
]

export const idiomas = ['Português: nativo', 'Inglês: intermediário']

// Links da navegação do topo. "id" tem que bater com o id da seção correspondente.
export const navegacao = [
  { id: 'projetos', rotulo: 'Projetos' },
  { id: 'sobre', rotulo: 'Sobre' },
  { id: 'contato', rotulo: 'Contato' },
]
