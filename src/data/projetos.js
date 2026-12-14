// DADOS DOS PROJETOS.
// Cada item da lista "projetos" vira um bloco na seção "Projetos" do site e no currículo.
// Os textos abaixo foram escritos a partir dos README dos repositórios no GitHub.
//
// Para adicionar um projeto: copie um item, cole no fim da lista e troque os dados.
// Se a lista ficar vazia ([]), a seção "Projetos" e o link do menu somem sozinhos.
// Depois de mudar aqui, rode "npm run curriculo" para refazer o PDF.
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
    id: 'pokedex',
    nome: 'Pokédex',
    status: 'Concluído',
    imagem: {
      src: '/projetos/pokedex.jpg',
      alt: 'Ficha do Rayquaza na Pokédex, com arte oficial, tipos, altura, peso e status base, no tema escuro',
    },
    ano: '2026',
    resumo:
      'Página para consultar um Pokémon pelo nome ou número e ver seus dados básicos, a imagem normal e a versão shiny. Os dados vêm da PokeAPI.',
    tecnologias: ['React', 'Vite', 'PokéAPI'],
    destaques: [
      'Busca por nome ou número, com sugestões enquanto digita',
      'Ficha com tipos, altura, peso, habilidades e status base',
      'Linha evolutiva clicável e navegação para o anterior e o próximo',
      'Modo escuro que segue o sistema e lembra a escolha',
    ],
    links: {
      codigo: 'https://github.com/Dev-GustavoMarques/Pokedex',
      demo: 'https://pokedex-devgustavo.vercel.app',
    },
  },
]
