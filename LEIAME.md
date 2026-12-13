# Portfólio de Gustavo Marques

Site em React + Vite. A página tem a primeira tela e três seções: Projetos, Sobre mim e Contato.

## Como rodar

```bash
npm install        # baixa as dependências (só na primeira vez)
npm run dev        # abre em http://localhost:5173 com recarga automática
npm run build      # gera a versão final na pasta dist/
npm run preview    # confere o resultado do build
npm run curriculo  # refaz public/portfolio.pdf e curriculo.md
```

Precisa de Node 20.19+ ou 22.12+. O `curriculo` também precisa de Python 3 e `pip install reportlab`.

## Onde mudar as coisas

- Textos, datas e links: `src/data/curriculo.js`
- Projetos: `src/data/projetos.js`
- Capturas dos projetos: `public/projetos/` (1280 x 800, só com dados de exemplo)
- Cores: `src/styles.css` (bloco `:root` no topo)
- Foto: coloque o arquivo em `public/` e preencha `perfil.foto`

Depois de mudar dados, rode `npm run curriculo`. O PDF e o `curriculo.md` são gerados: não edite
os dois à mão.

## Adicionar um projeto

Em `src/data/projetos.js`, copie um item da lista e troque os dados. Só entram projetos reais.
O PDF precisa continuar com uma página; o script avisa se passar.
