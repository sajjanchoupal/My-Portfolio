"""Optional helper for refreshing the public CV: node data export + reportlab.

From the repository root:
node --input-type=module -e "import * as d from './src/data/portfolio.js'; console.log(JSON.stringify(d))" > resume-data.json
python scripts/generate_resume.py resume-data.json
"""
import json
import sys
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether, PageBreak

data = json.load(open(sys.argv[1], encoding="utf-8"))
p = data["profile"]
navy = colors.HexColor("#102237")
accent = colors.HexColor("#066a80")
gray = colors.HexColor("#35475b")
styles = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=23, leading=27, textColor=navy),
    "title": ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=13, leading=16, textColor=accent, spaceAfter=6),
    "small": ParagraphStyle("small", fontName="Helvetica", fontSize=8.5, leading=12, textColor=gray, spaceAfter=8),
    "heading": ParagraphStyle("heading", fontName="Helvetica-Bold", fontSize=10.5, leading=13, textColor=accent, spaceBefore=10, spaceAfter=5),
    "sub": ParagraphStyle("sub", fontName="Helvetica-Bold", fontSize=9.5, leading=12, textColor=navy, spaceAfter=3),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=10, leading=14, textColor=gray, spaceAfter=3),
    "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=10, leading=14, textColor=gray, leftIndent=9, firstLineIndent=-7, spaceAfter=2),
}
def par(txt, style="body"):
    txt = txt.replace("—", "-").replace("–", "-").replace("’", "'").replace("·", "|")
    return Paragraph(escape(txt), styles[style])

story = [
    par(p["name"], "name"), par(p["title"], "title"),
    par(p["location"] + " | " + p["email"] + " | " + p["linkedin"].replace("https://www.", ""), "small"),
    par("PROFESSIONAL SUMMARY", "heading"), par(p["summary"]),
    par("PROFESSIONAL EXPERIENCE", "heading")
]
for role in data["roles"]:
    block = [
        par(role["title"] + " | " + role["company"] + " | " + role["period"], "sub"),
        par(role["location"] + " | " + ", ".join(role["stack"]), "small")
    ]
    block += [par("• " + item, "bullet") for item in role["points"]]
    story += [KeepTogether(block), Spacer(1, 4)]
story.append(par("TECHNICAL SKILLS", "heading"))
for group in data["skillGroups"]:
    story.append(par(group["title"] + ": " + ", ".join(group["items"])))
ed = data["education"]
story += [par("EDUCATION", "heading"), par(ed["degree"] + " | " + ed["period"], "sub"), par(ed["school"] + ", " + ed["location"])]
story.append(par("CERTIFICATIONS", "heading"))
for cert in data["certifications"]:
    story.append(par("• " + cert["name"] + " — " + cert["detail"], "bullet"))
story += [PageBreak(), par(p["name"], "name"), par("Selected enterprise projects", "title")]

for project in data["projects"]:
    block = [par(project["title"], "sub"), par(project["summary"])]
    block += [par("• " + item, "bullet") for item in project["details"]]
    story += [KeepTogether(block), Spacer(1, 4)]

doc = SimpleDocTemplate("public/resume.pdf", pagesize=(210*mm, 297*mm), leftMargin=16*mm, rightMargin=16*mm, topMargin=13*mm, bottomMargin=14*mm, title=p["name"]+" - Public resume", author=p["name"])
def footer(canvas, doc):
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(gray)
    canvas.drawString(16*mm, 8*mm, "Sajjan Choupal | Public CV")
    canvas.drawRightString(194*mm, 8*mm, str(doc.page))
doc.build(story, onFirstPage=footer, onLaterPages=footer)
