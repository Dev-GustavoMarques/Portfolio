# Portfólio de Gustavo Marques — Estilo I (ficha técnica âmbar)

Projeto React + Vite para testar o visual. Ainda não está ligado ao repositório.

## Como rodar

```bash
npm install     # baixa as dependências (só na primeira vez)
npm run dev     # abre em http://localhost:5173 com recarga automática
npm run build   # gera a versão final na pasta dist/
npm run preview # confere o resultado do build
```

Precisa de Node 20.19+ ou 22.12+.

## Onde mudar as coisas

- Textos, datas e links do currículo: `src/data/curriculo.js`
- Projetos: `src/data/projetos.js`
- Cores e animações: `src/styles.css` (as cores ficam no bloco `:root` do topo)
- Currículo em PDF: `public/portfolio.pdf`

## Projetos (componentes prontos)

Hoje a seção mostra dois projetos reais: Sistema de Assistência Técnica e PokéGuia. Os textos
saíram dos README dos repositórios, e os links de código e demo são os reais.

Para adicionar outro projeto:

1. Em `src/data/projetos.js`, copie um item da lista e troque os dados.
2. Preencha `links.codigo` e `links.demo` com os endereços completos. Com `null`, o botão
   aparece apagado como "indisponível".
3. Com 3 ou mais projetos, o filtro por tecnologia aparece sozinho.

Se a lista `projetos` ficar vazia (`[]`), a seção e o link "Projetos" do menu desaparecem.
Para testar o layout com exemplos, use `ficticio: true` no item: aparece o selo "Fictício"
e um aviso na seção.

Peças envolvidas: `Projetos.jsx` (filtro + grade), `FichaProjeto.jsx` (uma ficha).
