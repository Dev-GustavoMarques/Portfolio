# Ferramentas de design

Cinco ferramentas para usar com agentes de IA (como o Claude Code) ao mexer no visual do site.

| Ferramenta | O que faz | Neste repositório |
|---|---|---|
| [Web Design Guidelines](https://github.com/vercel-labs/agent-skills) (Vercel, MIT) | Revisa a interface: acessibilidade, foco, formulários, animação | Instalada em `.claude/skills/web-design-guidelines` |
| [Playwright CLI](https://github.com/microsoft/playwright-cli) (Microsoft, Apache 2.0) | Controla o navegador e tira capturas de tela | Instruções em `.claude/skills/playwright-cli`; o programa se instala com `npm i -g @playwright/cli` |
| [Image to Code](https://github.com/Leonxlnx/imagegen-skills) (MIT) | Gera a imagem do design e depois escreve o código | Instalada em `.claude/skills/image-to-code`; só funciona em um agente que gere imagens |
| [Taste Skill](https://tasteskill.dev/) (MIT) | Regras de layout para sites de empresas e verificador no navegador | Não incluída (40 MB). Instalar na máquina: `npx skills add Leonxlnx/taste-skill` |
| [Awesome Design MD](https://github.com/VoltAgent/awesome-design-md) (MIT) | Coleção de arquivos `DESIGN.md` inspirados em sites conhecidos | Não é skill. Usar como referência, um arquivo por vez |

Atenção:

- As pastas em `.claude/skills/` são código de terceiros, copiado em dezembro de 2026. Elas não se
  atualizam sozinhas.
- A skill do Playwright libera comandos do Playwright sem pedir confirmação ao agente.
- A Taste Skill instala um comando que roda sozinho ao fim de cada resposta, e tem regras próprias
  que contrariam este portfólio (por exemplo, não mostrar telefone real). Valem as decisões do
  `CLAUDE.md`.
