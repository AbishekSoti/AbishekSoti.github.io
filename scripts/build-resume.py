"""Build the public, one-page resume with ReportLab."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate


OUTPUT = Path(__file__).resolve().parents[1] / "public" / "abishek-soti-resume.pdf"
INK = colors.HexColor("#17232D")
MUTED = colors.HexColor("#415363")
RULE = colors.HexColor("#AFBCC6")

styles = {
    "name": ParagraphStyle("Name", fontName="Helvetica-Bold", fontSize=28, leading=32, textColor=INK),
    "role": ParagraphStyle("Role", fontName="Helvetica-Bold", fontSize=11, leading=16, textColor=MUTED),
    "links": ParagraphStyle("Links", fontSize=9.5, leading=14, textColor=MUTED, spaceAfter=10),
    "section": ParagraphStyle("Section", fontName="Helvetica-Bold", fontSize=10, leading=14,
                              textColor=INK, spaceBefore=11, spaceAfter=3),
    "entry": ParagraphStyle("Entry", fontName="Helvetica-Bold", fontSize=10.25, leading=14,
                            textColor=INK, spaceBefore=5),
    "body": ParagraphStyle("Body", fontSize=10, leading=14, textColor=INK, spaceAfter=3),
    "bullet": ParagraphStyle("Bullet", fontSize=10, leading=14, textColor=INK, leftIndent=11,
                             bulletIndent=0, spaceAfter=3),
}


def link(label, href):
    return f'<link href="{href}" color="#235575"><u>{label}</u></link>'


def build():
    content = []

    def add(markup, style="body"):
        content.append(Paragraph(markup, styles[style]))

    def section(title):
        add(title.upper(), "section")
        content.append(HRFlowable(width="100%", thickness=0.55, color=RULE, spaceAfter=3))

    def bullet(markup):
        content.append(Paragraph(markup, styles["bullet"], bulletText="\u2022"))

    add("Abishek Soti", "name")
    add("Machine Learning Engineer | Software Engineer | PhD Researcher", "role")
    add(" &nbsp;|&nbsp; ".join([
        "Sydney, Australia",
        link("Portfolio", "https://abisheksoti.github.io/"),
        link("LinkedIn", "https://www.linkedin.com/in/abisheksoti/"),
        link("GitHub", "https://github.com/AbishekSoti"),
        link("Google Scholar", "https://scholar.google.com/citations?user=HF4dEmSb_SQC"),
    ]), "links")
    add("Builds ML systems for audio and vision, with experience in recording-held-out evaluation, "
        "low-power inference and containerised Python services.")

    section("Research &amp; engineering experience")
    add("Doctoral Researcher | ICNS / MARCS, Western Sydney University", "entry")
    add("Machine learning research since August 2025")
    bullet("Benchmarked six audio classifiers on Raspberry Pi 5. An SVM cut median end-to-end latency "
           "by <b>76.7%</b> (120.7 to 28.1 ms) with a 0.31 percentage-point macro-F1 drop on the "
           "supplied ShipsEar split.")
    bullet("Ported the audio pipeline to Raspberry Pi Zero 2 W. Median latency was <b>349&nbsp;ms</b> "
           "per five-second clip, with average inference power of <b>1.17&nbsp;W</b>.")
    bullet("Built reproducible Python pipelines for three acoustic datasets. Split 47.2 hours of DeepShip "
           "audio by recording before segmentation and achieved <b>72.26% test macro-F1</b> with a "
           "<b>157K-parameter CNN</b>.")
    add("Research Assistant, Neuromorphic Sensing | Western Sydney University", "entry")
    add("September 2024 - Present")
    bullet("Built an Arduino-controlled Prophesee camera test rig and Python tooling for live capture, "
           "offline playback and pixel characterisation. As a Winter Research Scholar, benchmarked "
           "event-stream codecs, reaching <b>5.4x lossless compression</b>.")

    section("Selected software projects")
    add("FoodVision Mini | PyTorch, Hugging Face Spaces", "entry")
    add("Implemented a Vision Transformer from scratch, compared it with EfficientNet-B2 and deployed "
        "the smaller model for interactive image classification.")
    add("Document Retrieval Service | FastAPI, Docker Compose", "entry")
    add("Built a semantic search and structured-response service. Separated retrieval and tool calls "
        "from the API and deployed the components with Docker Compose.")

    section("Selected papers")
    add(link("Lightweight Underwater Acoustic Vessel Classification for Embedded Deployment",
             "https://arxiv.org/abs/2610.39371"), "entry")
    add("First author. Preprint accepted for presentation at IEEE ISCAS 2027.")
    add(link("Towards Deployable Underwater Vessel Classification", "https://arxiv.org/abs/2609.29179"),
        "entry")
    add("First author. 2026 preprint on compact models and recording-held-out evaluation.")

    section("Education")
    add("<b>Western Sydney University</b> | PhD, expected late 2028. Graduate research scholarship.")
    add("Bachelor of Engineering (Honours), Electrical Engineering, July 2025.")

    section("Technical skills")
    add("<b>ML and evaluation:</b> PyTorch, scikit-learn, NumPy, CNNs, Transformers, self-supervised "
        "learning, distillation, spectral features, grouped validation and ablation studies.")
    add("<b>Software and deployment:</b> Python, SQL, MATLAB, Bash, FastAPI, Docker Compose, Linux, "
        "Git, Raspberry Pi and Hugging Face.")

    document = SimpleDocTemplate(
        str(OUTPUT), pagesize=A4, leftMargin=47, rightMargin=47, topMargin=33, bottomMargin=34,
        title="Abishek Soti - Machine Learning Engineer", author="Abishek Soti",
        subject="Machine learning engineering and deployment",
    )
    document.build(content)


if __name__ == "__main__":
    build()
