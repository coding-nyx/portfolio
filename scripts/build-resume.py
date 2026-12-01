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
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate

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
profile, roles, public_projects = data["profileData"], data["experienceData"], data["projects"]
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
        "name": ParagraphStyle(
            "name", fontName="Helvetica-Bold", fontSize=24, leading=27, textColor=ink
        ),
        "role": ParagraphStyle(
            "role",
            fontName="Helvetica-Bold",
            fontSize=11,
            leading=14,
            textColor=accent,
            spaceAfter=3,
        ),
        "contact": ParagraphStyle(
            "contact", fontName="Helvetica", fontSize=9, leading=12.5, textColor=muted
        ),
        "section": ParagraphStyle(
            "section",
            fontName="Helvetica-Bold",
            fontSize=10.5,
            leading=13.5,
            textColor=accent,
            spaceBefore=7,
            spaceAfter=2.5,
            keepWithNext=True,
        ),
        "body": ParagraphStyle(
            "body", fontName="Helvetica", fontSize=9.2, leading=12.4, textColor=ink, spaceAfter=2.5
        ),
        "label": ParagraphStyle(
            "label",
            fontName="Helvetica-Bold",
            fontSize=9.5,
            leading=12.8,
            textColor=ink,
            spaceBefore=1.5,
            spaceAfter=2,
            keepWithNext=True,
        ),
        "bullet": ParagraphStyle(
            "bullet",
            fontName="Helvetica",
            fontSize=9.15,
            leading=12.3,
            leftIndent=10,
            bulletIndent=1,
            textColor=ink,
            spaceAfter=2.8,
        ),
        "secondary": ParagraphStyle(
            "secondary", fontName="Helvetica", fontSize=8.8, leading=11.8, textColor=muted, spaceAfter=1.2
        ),
        "skills": ParagraphStyle(
            "skills", fontName="Helvetica", fontSize=8.95, leading=12.0, textColor=ink, spaceAfter=1.8
        ),
    }
    doc = SimpleDocTemplate(
        str(path), pagesize=A4, leftMargin=36, rightMargin=36, topMargin=24, bottomMargin=22,
        invariant=1, title=profile["name"] + " - " + profile["roleTitle"], author=profile["name"],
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
        para(text(profile["roleTitle"]), "role"),
        para("  ·  ".join([text(profile["location"]), *(link(label, url) for label, url in contacts)]), "contact"),
        HRFlowable(width="100%", thickness=0.6, color=colors.HexColor("#BED0D5"), spaceBefore=6, spaceAfter=6),
        para(text(profile["resumeSummary"])),
    ])

    section("Experience")
    story.append(para(text(f'{zoho["company"]} · {zoho["role"]} · {zoho["dates"]}'), "label"))
    work = {item["id"]: item["resumeSummary"] for item in zoho["projects"] if "resumeSummary" in item}
    highlights = [
        ("App Revamp & Architecture", work["production-app-revamp"]),
        ("Shared UI Components & Packaging", work["reusable-product-ui"]),
        ("iOS SDKs & Platform Libraries", work["platform-library-integration"]),
        ("Performance & Diagnostics", work["spreadsheet-layout-performance"]),
        ("Developer Tooling & AI SDLC", work["component-integration-mcp"]),
        ("CI/CD, Testing & Delivery", work["release-and-quality"]),
    ]
    for title, summary in highlights:
        story.append(Paragraph(f"<b>{text(title)}:</b> {text(summary)}", styles["bullet"], bulletText="•"))
    for role in roles[1:]:
        if role["company"] == zoho["company"]:
            story.append(para(text(f'{role["company"]} · {role["role"]} · {role["dates"]} · {role["description"]}'), "secondary"))
        elif role.get("id") == "college-startup-work":
            story.append(para(text(f'{role["company"]} · {role["description"]}'), "secondary"))

    servion = next(role for role in roles if role.get("id") == "servion-internship")
    story.append(para(text(
        f'{servion["company"]} · {servion["role"]} · {servion["dates"]} · {servion["description"]}'
    ), "secondary"))

    section("Open-Source Mobile Projects")
    project_map = {item["id"]: item for item in public_projects}
    for project_id in ("hermes-companion", "hands"):
        project = project_map[project_id]
        story.append(
            Paragraph(
                f"<b>{text(project['name'])}:</b> {text(project['resumeSummary'])}",
                styles["bullet"],
                bulletText="•",
            )
        )

    section("Technical skills")
    skill_lines = [
        (
            "iOS",
            "Swift, UIKit, SwiftUI, Objective-C interop, Swift Concurrency (async/await, actors), "
            "GCD, Combine, Core Data, SwiftData, Core Animation, Core Graphics, Core Text, "
            "Contacts, Speech, Vision, Continuity",
        ),
        (
            "Architecture & Data",
            "MVVM, Clean Architecture, Modular SDKs, SPM, XCFrameworks, CocoaPods, URLSession, "
            "REST, GraphQL, SQLite, Keychain, OAuth/JWT, Accessibility (VoiceOver, Dynamic Type)",
        ),
        (
            "Android & Cross-Platform",
            "Kotlin, Jetpack Compose, Coroutines, Flow, Room, Retrofit, OkHttp, Hilt, Gradle, React Native",
        ),
        (
            "Testing, CI/CD & Diagnostics",
            ", ".join(testing_skills)
            + ", Xcode Instruments, Crashlytics, Git, GitHub Actions, Fastlane, Xcode Cloud, TestFlight, App Store Connect",
        ),
        ("Web & Tooling", "TypeScript, React, Next.js, MCP / AI SDLC"),
    ]
    for label_text, items in skill_lines:
        story.append(para(f"<b>{text(label_text)}:</b> {text(items)}", "skills"))

    expected_links = {url for _, url in contacts}

    section("Education")
    story.append(para(
        "<b>Bachelor of Engineering</b> · Electrical, Electronics, and Communications Engineering — "
        "Sri Sairam Engineering College, Chennai · 2018 - 2022",
        "skills",
    ))

    doc.build(story)
    reader = PdfReader(path)
    if len(reader.pages) != 1:
        raise RuntimeError(path.name + " must remain one page; adjust the source layout.")
    page = reader.pages[0]
    extracted = " ".join(page.extract_text().split())
    for forbidden in ("raju9112000", "pac-dbe", "30%", "20%", "3+ years", "iamnyx.web.app", "Selected projects", "senior"):
        if forbidden.lower() in extracted.lower():
            raise RuntimeError("Retired or forbidden resume content remains: " + forbidden)
    required = (
        "Core Animation", "Core Data", "Core Graphics", "Core Text",
        socials["email"], "UICollectionViewLayout", "200,000-cell", "Servion Global Solutions",
        servion["description"], "Sri Sairam Engineering College", "Hermes Companion", *testing_skills,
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
