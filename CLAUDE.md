# CLAUDE.md

Instruções para o Claude ao trabalhar neste repositório. O dono é **Gustavo Marques**
(GitHub: `Dev-GustavoMarques`), estudante de Engenharia de Software.

## O que é este repositório

Repositório `Dev-GustavoMarques/Portfolio`. O **site de portfólio**, um projeto React + Vite (tema escuro, âmbar) hospedado na
**Vercel**. O GitHub Pages não serve este projeto (ele não roda `npm run build`), então deve
ficar desativado. O perfil do GitHub (README com badges) mora em outro repositório,
`Dev-GustavoMarques/Dev-GustavoMarques`, e só é alterado quando o Gustavo pedir, dizendo qual
repositório ("no perfil" ou "no site").

| Arquivo | Papel |
|---|---|
| `src/data/curriculo.js` | **Fonte única** dos dados do site: perfil, contatos, experiência, formação, certificações, habilidades |
| `src/data/projetos.js` | Projetos exibidos (só projetos reais dele) |
| `src/components/` | Componentes que só desenham os dados acima |
| `src/styles.css` | Todo o visual (tema escuro, âmbar; sem branco) |
| `index.html` | Ponto de entrada do Vite (não é mais o site; não apagar) |
| `LEIAME.md` | Como rodar o projeto e onde editar |
| `README.md` | Descrição curta do repositório (não é currículo) |

Tudo aqui é público: nunca incluir RA, senhas, tokens, documentos ou arquivos privados.

## Como trabalhamos

- O Gustavo pede a alteração no chat. O Claude edita e entrega o arquivo para download.
- O Claude só mexe na `main` (merge) quando o Gustavo pedir. Nunca fazer push direto na `main`:
  criar branch, commitar e abrir pull request.
- Mensagens de commit no imperativo e em português: `Atualiza a experiência no portfólio`.
- Um pull request por assunto, com descrição do que mudou.
- Toda alteração no repositório (arquivos, estrutura, comandos, links) exige conferir e atualizar o
  `README.md` no mesmo PR.

## Antes de entregar

Os textos de apresentação (`apresentacao`, `sobre`) repetem fatos dos dados: ao mudar um dado,
conferir esses textos também. Não há CI neste repositório: antes de abrir o PR, rodar
`npm ci && npm run build` e confirmar que compila. Requer Node 20.19+ ou 22.12+. Se o dado também
aparece no README do perfil (contato, cargo, links), avisar o Gustavo para pedir a atualização lá.

## Decisões do Gustavo (não desfazer sem pedido)

- **Projetos**: só entram projetos reais dele (hoje, Sistema de Assistência Técnica e PokéGuia).
  Nunca criar projeto fictício. O status de cada um (Em andamento/Concluído) é informado por ele.
- Organização escolhida por ele, manter:
  - Site: primeira tela com frase e dois botões, 01 Projetos, 02 Sobre mim, 03 Contato.
- Cores escuras com âmbar, escolhidas por ele. Não usar branco no site.
- Arquivos de currículo não ficam no repositório. Não criar nem oferecer download no site.
- Nome no portfólio: **Gustavo Marques**.
- O cargo atual (JR Games e Infor, desde abril de 2025) está em **tempo presente**
  ("atendo", "faço"). Não voltar para o passado.
- Habilidade só entra se ele afirmar que a tem. Não inventar habilidade, certificação, cargo,
  data ou número.

## Idioma e tom

- Português do Brasil em tudo: textos, commits e descrições de PR.
- Direto e objetivo. Sem exagero nem elogio vazio. Se algo estiver errado ou fraco, dizer antes
  de qualquer outra coisa.
