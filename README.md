# Portfólio de Gustavo Marques

Sou estudante de Engenharia de Software. Meu perfil do GitHub: https://github.com/Dev-GustavoMarques

Este repositório é o meu portfólio, feito com **React + Vite** e hospedado na **Vercel**: https://portfolio-gustavomarques.vercel.app/

## Como rodar

Precisa de Node 20.19+ ou 22.12+.

```bash
npm install     # instala as dependências
npm run dev     # abre o site em modo de desenvolvimento
npm run build   # gera a versão final na pasta dist
npm run curriculo  # refaz o PDF (precisa de Python e reportlab)
```

## Arquivos

| Arquivo ou pasta | O que é |
|---|---|
| `src/data/curriculo.js` | Meus dados: contatos, apresentação, experiência, formação, certificações e habilidades |
| `src/data/projetos.js` | Meus projetos |
| `scripts/gerar_curriculo.py` | Gera o PDF a partir dos meus dados |
| `src/components/` | Componentes que desenham a página |
| `src/useRevelar.js` | Animação dos itens ao rolar a página |
| `src/styles.css` | Visual do site e animações |
| `index.html` | Ponto de entrada do Vite |
| `public/portfolio.pdf` | Meu currículo em PDF (botão de download no site) |
| `public/foto.jpg` | Minha foto, mostrada em "Sobre mim" |
| `public/projetos/` | Capturas de tela dos projetos |
| `LEIAME.md` | Explicação de como o projeto funciona e onde editar |
