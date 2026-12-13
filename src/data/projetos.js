// DADOS DOS PROJETOS.
// Cada item da lista "projetos" vira um bloco na seção "Projetos" do site e no currículo.
// Os textos abaixo foram escritos a partir dos README dos repositórios no GitHub.
//
// Para adicionar um projeto: copie um item, cole no fim da lista e troque os dados.
// Se a lista ficar vazia ([]), a seção "Projetos" e o link do menu somem sozinhos.
// Depois de mudar aqui, rode "npm run curriculo" para refazer o PDF e o curriculo.md.
//
// Campos de cada projeto:
//   id           identificador único, sem espaços nem acentos (usado como "key" do React)
//   nome         título da ficha
//   status       "Concluído", "Em andamento" ou "Protótipo" (veja STATUS_VALIDOS)
//   ano          ano em que foi feito
//   resumo       1 ou 2 frases dizendo o que o projeto faz
//   tecnologias  lista de tecnologias usadas
//   destaques    (opcional) lista curta do que foi implementado
//   nota         (opcional) observação em letra menor, como o contexto do projeto
//   imagem       (opcional) { src, alt }: captura de tela em public/projetos/ e sua descrição
//   links        { codigo, demo }: endereço completo ou null (null esconde o botão)

// Os únicos status que o layout sabe desenhar (cada um tem um símbolo próprio no CSS).
export const STATUS_VALIDOS = ['Concluído', 'Em andamento', 'Protótipo']

export const projetos = [
  {
    id: 'sistema-assistencia-tecnica',
    nome: 'Sistema de Assistência Técnica',
    status: 'Em andamento',
    imagem: {
      src: '/projetos/assistencia.jpg',
      alt: 'Lista de ordens de serviço com status e valores, preenchida com dados de exemplo',
    },
    ano: '2026',
    resumo:
      'Sistema de ordens de serviço e controle de estoque para uma assistência técnica de videogames. Roda inteiro no navegador, sem servidor, e guarda os dados no próprio computador.',
    tecnologias: ['React', 'Vite', 'Vitest', 'GitHub Actions'],
    destaques: [
      'Ordens de serviço com clientes, equipamentos, status e garantia',
      'Estoque de insumos com alerta de estoque baixo e baixa automática ao salvar a OS',
      'PDFs de entrada e saída para impressão, relatórios por período e backup em JSON',
      'Leitor de controles PlayStation via USB (WebHID), adaptado do DualShock Tools',
    ],
    links: {
      codigo: 'https://github.com/Dev-GustavoMarques/Sistema-Assistencia-Tecnica',
      demo: 'https://sistema-assistencia-tecnica-gustavo.vercel.app',
    },
  },
  {
    id: 'pokeguia',
    nome: 'PokéGuia',
    status: 'Concluído',
    imagem: {
      src: '/projetos/pokeguia.jpg',
      alt: 'Lista de Pokémon com campo de busca, no tema escuro',
    },
    ano: '2026',
    resumo:
      'Aplicação para consultar Pokémon, com busca por nome ou número, página de detalhes de cada um e tema claro ou escuro.',
    nota: 'Projeto final da disciplina de Interfaces Dinâmicas e Reativas.',
    tecnologias: ['React', 'Vite', 'React Router', 'Tailwind CSS', 'PokéAPI'],
    destaques: [
      'Busca por nome ou número',
      'Página de detalhes para cada Pokémon',
      'Tema claro e escuro e layout responsivo',
    ],
    links: {
      codigo:
        'https://github.com/Dev-GustavoMarques/1-Semestre-Eng.-Software/tree/main/Desenvolvimento%20de%20Interfaces%20Din%C3%A2micas%20e%20Reativas/entrega8-projeto-final',
      demo: 'https://pokeguiagustavo.vercel.app',
    },
  },
]
