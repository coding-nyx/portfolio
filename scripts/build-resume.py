"""Build the published resume and preview from portfolio facts.

Requires Node.js, reportlab, pypdf and pypdfium2.
Run: python3 scripts/build-resume.py --output-dir public
"""
import argparse
import json
import subprocess
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

import pypdfium2
from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parents[1]
WEBSITE = "https://iamnyx.dev"

parser = argparse.ArgumentParser()
parser.add_argument("--output-dir", type=Path, default=ROOT / "output/pdf")
args = parser.parse_args()
out = args.output_dir.resolve()
out.mkdir(parents=True, exist_ok=True)

data = json.loads(subprocess.run(
    ["node", "--input-type=module", "-e",
     "import {profileData,experienceData,projects,mobileTestingSkills} from './src/data/portfolio.js';"
     "console.log(JSON.stringify({profileData,experienceData,projects,mobileTestingSkills}));"],
    cwd=ROOT, text=True, capture_output=True, check=True).stdout)
profile, roles = data["profileData"], data["experienceData"]
testing_skills = [skill["name"] for skill in data["mobileTestingSkills"]]


def text(value):
    return escape(value.replace("→", "/").replace("’", "'"))


def link(label, url):
    return f'<link href={quoteattr(url)} color="#234761"><u>{text(label)}</u></link>'


def build():
    path = out / "resume-modern.pdf"
    zoho = roles[0]
    ink = colors.HexColor("#162222")
    muted = colors.HexColor("#455355")
    accent = colors.HexColor("#234761")
    styles = {
        "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=30, leading=34, textColor=ink),
        "role": ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=12, leading=17, textColor=accent, spaceAfter=5),
        "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=9.5, leading=14, textColor=muted),
        "section": ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=12, leading=16, textColor=accent, spaceBefore=10, spaceAfter=4, keepWithNext=True),
        "body": ParagraphStyle("body", fontName="Helvetica", fontSize=10.5, leading=15, textColor=ink, spaceAfter=4),
        "label": ParagraphStyle("label", fontName="Helvetica-Bold", fontSize=10.5, leading=15, textColor=ink, spaceBefore=3, spaceAfter=2, keepWithNext=True),
        "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=10.5, leading=15, leftIndent=11, bulletIndent=1, textColor=ink, spaceAfter=5),
        "secondary": ParagraphStyle("secondary", fontName="Helvetica", fontSize=10, leading=14, textColor=muted),
    }
    doc = SimpleDocTemplate(
        str(path), pagesize=A4, leftMargin=42, rightMargin=42, topMargin=32, bottomMargin=30,
        invariant=1, title=profile["name"] + " - " + zoho["role"], author=profile["name"],
    )
    story = []

    def para(value, style="body"):
        return Paragraph(value, styles[style])

    def section(label):
        story.append(para(text(label), "section"))

    socials = profile["socialLinks"]
    contacts = [
        (socials["email"], "mailto:" + socials["email"]),
        ("iamnyx.dev", WEBSITE),
        ("LinkedIn", socials["linkedin"]),
        ("GitHub", socials["github"]),
    ]
    story.extend([
        para(text(profile["name"]), "name"),
        para(text(zoho["role"]), "role"),
        para("  ·  ".join([text(profile["location"]), *(link(label, url) for label, url in contacts)]), "contact"),
        HRFlowable(width="100%", thickness=0.6, color=colors.HexColor("#BED0D5"), spaceBefore=9, spaceAfter=10),
        para(text(profile["resumeSummary"])),
    ])

    section("Experience")
    story.append(para(text(f'{zoho["company"]} · {zoho["role"]} · {zoho["dates"]}'), "label"))
    work = {item["id"]: item["resumeSummary"] for item in zoho["projects"] if "resumeSummary" in item}
    highlights = [
        work["production-app-revamp"],
        work["reusable-product-ui"],
        work["platform-library-integration"],
        "Investigated spreadsheet scrolling with Instruments and cached layout attributes to reduce repeated layout work.",
        work["component-integration-mcp"],
        work["release-and-quality"],
    ]
    for highlight in highlights:
        story.append(Paragraph(text(highlight), styles["bullet"], bulletText="•"))
    for role in roles[1:]:
        if role["company"] == zoho["company"]:
            story.append(para(text(f'{role["company"]} · {role["role"]} · {role["dates"]}'), "secondary"))
        elif role.get("id") == "college-startup-work":
            story.append(para(text("Freelance · Built Android and React apps for startups"), "secondary"))

    servion = next(role for role in roles if role.get("id") == "servion-internship")
    story.append(para(text(
        f'{servion["company"]} · {servion["role"]} · {servion["dates"]} · {servion["description"]}'
    ), "secondary"))

    section("Technical skills")
    story.append(para(
        "<b>iOS:</b> Swift, UIKit, SwiftUI, Core Data, Core Animation, Core Graphics, Core Text, Swift Package Manager, Instruments"
        "<br/><b>Android:</b> Kotlin, Jetpack Compose"
        "<br/><b>Web:</b> TypeScript, React, REST APIs · <b>General:</b> Concurrency"
        + "<br/><b>Testing:</b> " + text(", ".join(testing_skills))
    ))

    expected_links = {url for _, url in contacts}

    section("Education")
    story.append(para(
        "<b>Bachelor of Engineering</b> · Electrical, Electronics, and Communications Engineering"
        "<br/>Sri Sairam Engineering College, Chennai · 2018 - 2022"
    ))

    doc.build(story)
    reader = PdfReader(path)
    if len(reader.pages) != 1:
        raise RuntimeError(path.name + " must remain one page; adjust the source layout.")
    page = reader.pages[0]
    extracted = " ".join(page.extract_text().split())
    for forbidden in ("raju9112000", "pac-dbe", "30%", "20%", "3+ years", "iamnyx.web.app", "Selected projects"):
        if forbidden.lower() in extracted.lower():
            raise RuntimeError("Retired resume content remains: " + forbidden)
    required = (
        "Core Animation", "Core Data", "Core Graphics", "Core Text",
        socials["email"], "cached layout attributes", "Servion Global Solutions",
        servion["description"], "Sri Sairam Engineering College", *testing_skills,
    )
    for phrase in required:
        if phrase not in extracted:
            raise RuntimeError("Resume evidence is missing: " + phrase)
    if extracted.count("iamnyx.dev") != 2:
        raise RuntimeError("Expected just one website and one email address.")
    link_targets = {
        str(annotation.get_object().get("/A", {}).get("/URI", ""))
        for annotation in page.get("/Annots", [])
    }
    if expected_links != link_targets:
        raise RuntimeError("Resume contact or project source links do not match.")
    return path


path = build()
preview = out / "resume-preview.png"
with pypdfium2.PdfDocument(str(path)) as document:
    document[0].render(scale=1.5).to_pil().save(preview)
print(path)
print(preview)
