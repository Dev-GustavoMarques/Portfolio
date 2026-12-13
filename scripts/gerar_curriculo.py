"""Gera public/portfolio.pdf e curriculo.md a partir dos mesmos dados do site.

Uso:  npm run curriculo     (ou: python3 scripts/gerar_curriculo.py)
Precisa de: Node, Python 3, "pip install reportlab" e, de preferência, a fonte Carlito.

Assim o site, o PDF e o Markdown nunca ficam com informações diferentes:
os dados são escritos só em src/data/curriculo.js e src/data/projetos.js.
"""

import json
import subprocess
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib.colors import HexColor, black
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

RAIZ = Path(__file__).resolve().parent.parent
MARGEM = 40  # margem da página, em pontos
LARGURA = A4[0] - 2 * MARGEM - 12  # espaço útil (a moldura do reportlab tem 6 pt de cada lado)


def carregar_dados():
    """Pede ao Node para ler os arquivos .js e devolver tudo em JSON."""
    codigo = (
        "const c = await import('./src/data/curriculo.js');"
        "const p = await import('./src/data/projetos.js');"
        "console.log(JSON.stringify({ ...c, ...p }))"
    )
    saida = subprocess.run(
        ["node", "--input-type=module", "-e", codigo],
        cwd=RAIZ, check=True, capture_output=True, text=True, encoding="utf-8",
    )
    return json.loads(saida.stdout)


def registrar_fontes():
    """Usa a Carlito (parecida com a Calibri). Sem ela, cai na Helvetica e avisa."""
    pasta = Path("/usr/share/fonts/truetype/crosextra")
    if not (pasta / "Carlito-Regular.ttf").exists():
        print("Aviso: fonte Carlito não encontrada; usando Helvetica. Confira o PDF.")
        return "Helvetica", "Helvetica-Bold"
    pdfmetrics.registerFont(TTFont("Carlito", pasta / "Carlito-Regular.ttf"))
    pdfmetrics.registerFont(TTFont("Carlito-Bold", pasta / "Carlito-Bold.ttf"))
    pdfmetrics.registerFontFamily("Carlito", normal="Carlito", bold="Carlito-Bold")
    return "Carlito", "Carlito-Bold"


def sem_protocolo(url):
    return url.removeprefix("https://").removeprefix("www.")


def gerar_pdf(d):
    normal, negrito = registrar_fontes()
    texto = ParagraphStyle("texto", fontName=normal, fontSize=10.5, leading=13.2)
    justificado = ParagraphStyle("justificado", parent=texto, alignment=TA_JUSTIFY)
    direita = ParagraphStyle("direita", parent=texto, alignment=TA_RIGHT)
    nome = ParagraphStyle("nome", fontName=negrito, fontSize=20, leading=24, alignment=TA_CENTER)
    contato = ParagraphStyle("contato", parent=texto, fontSize=9.5, leading=12.5, alignment=TA_CENTER)
    titulo = ParagraphStyle("titulo", fontName=negrito, fontSize=12, leading=14, spaceBefore=9)
    item = ParagraphStyle("item", parent=justificado, leftIndent=14, bulletIndent=3)

    def e(valor):
        return escape(valor)

    def link(url, rotulo):
        return f'<link href="{escape(url)}" color="#1155cc">{escape(rotulo)}</link>'

    def secao(nome_secao):
        return [Paragraph(nome_secao.upper(), titulo),
                HRFlowable(width="100%", thickness=0.8, color=black, spaceBefore=1, spaceAfter=3)]

    def linha(esquerda, direito):
        """Título à esquerda e data à direita, na mesma linha."""
        tabela = Table([[Paragraph(esquerda, texto), Paragraph(direito, direita)]],
                       colWidths=[LARGURA * 0.62, LARGURA * 0.38])
        tabela.setStyle(TableStyle([
            ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 1), ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ]))
        return tabela

    perfil, exp, form = d["perfil"], d["experiencia"], d["formacao"]
    contatos = {c["id"]: c for c in d["contatos"]}

    # Cabeçalho
    pdf = [
        Paragraph(e(perfil["nome"].upper()), nome),
        Paragraph(" | ".join([
            e(perfil["local"].replace(", ", " – ")),
            e(contatos["telefone"]["valor"]),
            link(contatos["email"]["href"], contatos["email"]["valor"]),
        ]), contato),
        Paragraph(" | ".join(
            link(contatos[i]["href"], sem_protocolo(contatos[i]["href"])) for i in ("linkedin", "github")
        ), contato),
    ]

    pdf += secao("Objetivo") + [Paragraph(f'<b>Cargo alvo:</b> {e(d["cargoAlvo"])}', texto),
                                Paragraph(e(d["objetivo"]), justificado)]

    pdf += secao("Formação acadêmica")
    pdf.append(linha(f'<b>{e(form["curso"])} – {e(form["instituicao"])}</b>', e(form["situacao"])))

    pdf += secao("Experiência profissional")
    pdf.append(linha(f'<b>{e(exp["cargo"])} – {e(exp["empresa"])}</b>', e(exp["periodo"])))
    pdf.append(Paragraph(e(f'{exp["regime"]}. {exp["resumo"]}'), item, bulletText="•"))
    pdf += [Paragraph(e(t), item, bulletText="•") for t in exp["topicos"]]

    pdf += secao("Projetos")
    for p in d["projetos"]:
        pdf.append(linha(f'<b>{e(p["nome"])}</b> ({e(p["status"].lower())})', e(p["ano"])))
        enderecos = [link(p["links"][k], r) for k, r in (("demo", "Ver no ar"), ("codigo", "Código"))
                     if p["links"].get(k)]
        partes = [e(p["resumo"])]
        if p.get("nota"):
            partes.append(e(p["nota"]))
        partes.append(f'<b>Tecnologias:</b> {e(", ".join(p["tecnologias"]))}.')
        partes.append(" · ".join(enderecos))
        pdf += [Paragraph(" ".join(partes), justificado), Spacer(1, 3)]

    pdf += secao("Habilidades")
    for g in d["habilidades"]:
        pdf.append(Paragraph(f'<b>{e(g["grupo"])}:</b> {e(", ".join(g["itens"]))}', texto))

    pdf += secao("Certificações e idiomas")
    for area in dict.fromkeys(c["area"] for c in d["certificacoes"]):  # áreas sem repetir, na ordem
        itens = []
        for c in (c for c in d["certificacoes"] if c["area"] == area):
            rotulo = link(c["link"], c["titulo"]) if c.get("link") else e(c["titulo"])
            itens.append(f'{rotulo} ({e(c["emissor"])}, {e(c["data"])})')
        pdf.append(Paragraph(f'<b>{e(area)}:</b> {"; ".join(itens)}', texto))
    pdf.append(Paragraph(f'<b>Idiomas:</b> {e("  |  ".join(d["idiomas"]))}', texto))

    doc = SimpleDocTemplate(
        str(RAIZ / "public" / "portfolio.pdf"), pagesize=A4,
        leftMargin=MARGEM, rightMargin=MARGEM, topMargin=32, bottomMargin=32,
        title=f'{perfil["nome"]} — Currículo', author=perfil["nome"],
    )
    doc.build(pdf)
    if doc.page != 1:
        raise SystemExit(f"O PDF ficou com {doc.page} páginas; o combinado é uma. Encurte o texto.")


def gerar_markdown(d):
    """Mesma ordem de blocos do PDF."""
    perfil, exp, form = d["perfil"], d["experiencia"], d["formacao"]
    md = [f'# {perfil["nome"]}', "", perfil["local"].replace(", ", " – "), ""]
    md += [f'- **{c["rotulo"]}:** {c["valor"] if c["id"] in ("email", "telefone") else c["href"]}'
           for c in d["contatos"]]
    md += ["", "## Objetivo", "", f'**Cargo alvo:** {d["cargoAlvo"]}', "", d["objetivo"], "", "## Formação acadêmica", "",
           f'**{form["curso"]} – {form["instituicao"]}** · {form["situacao"]}', "",
           "## Experiência profissional", "",
           f'**{exp["cargo"]} – {exp["empresa"]}** · {exp["periodo"]}', "",
           f'- {exp["regime"]}. {exp["resumo"]}']
    md += [f"- {t}" for t in exp["topicos"]]
    md += ["", "## Projetos"]
    for p in d["projetos"]:
        md += ["", f'### {p["nome"]} ({p["status"].lower()}, {p["ano"]})', "", p["resumo"]]
        if p.get("nota"):
            md += ["", p["nota"]]
        md += ["", f'**Tecnologias:** {", ".join(p["tecnologias"])}.', ""]
        md += [f"- [{r}]({p['links'][k]})" for k, r in (("demo", "Ver no ar"), ("codigo", "Código"))
               if p["links"].get(k)]
    md += ["", "## Habilidades", ""]
    md += [f'- **{g["grupo"]}:** {", ".join(g["itens"])}' for g in d["habilidades"]]
    md += ["", "## Certificações e idiomas", ""]
    for c in d["certificacoes"]:
        rotulo = f'[{c["titulo"]}]({c["link"]})' if c.get("link") else c["titulo"]
        md.append(f'- {rotulo} · {c["emissor"]} · {c["data"]}')
    md.append(f'- **Idiomas:** {" | ".join(d["idiomas"])}')
    (RAIZ / "curriculo.md").write_text("\n".join(md) + "\n", encoding="utf-8")


if __name__ == "__main__":
    dados = carregar_dados()
    gerar_pdf(dados)
    gerar_markdown(dados)
    print("Gerados: public/portfolio.pdf e curriculo.md")
