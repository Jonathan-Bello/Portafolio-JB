from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


OUTPUT = Path(r"D:\DEV\DesarrolloWeb\Astro.js\portafolio-JB\artifacts\Carta_de_Intencion_Jonathan_Alexis_Bello_Lopez.docx")


def set_run_font(run, size=10.5, bold=False, color=None):
    run.font.name = "Calibri"
    run._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
    run._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
    run.font.size = Pt(size)
    run.bold = bold
    if color:
        run.font.color.rgb = RGBColor(*color)


def add_body_paragraph(doc, text):
    paragraph = doc.add_paragraph()
    paragraph.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    paragraph.paragraph_format.space_before = Pt(0)
    paragraph.paragraph_format.space_after = Pt(5)
    paragraph.paragraph_format.line_spacing = 1.05
    set_run_font(paragraph.add_run(text))
    return paragraph


def main():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc = Document()
    section = doc.sections[0]
    section.top_margin = Inches(0.5)
    section.bottom_margin = Inches(0.35)
    section.left_margin = Inches(0.9)
    section.right_margin = Inches(0.9)
    section.header_distance = Inches(0.35)
    section.footer_distance = Inches(0.35)

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
    normal._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
    normal.font.size = Pt(10.5)

    date = doc.add_paragraph()
    date.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    date.paragraph_format.space_after = Pt(10)
    set_run_font(date.add_run("Teziutlán, Puebla, 25 de julio de 2026"))

    recipient = doc.add_paragraph()
    recipient.paragraph_format.space_after = Pt(9)
    for text, bold in [
        ("Mtra. Estela Orduño González\n", True),
        ("Jefa del Departamento de Personal\n", False),
        ("Instituto Tecnológico Superior de Teziutlán\n", False),
        ("Presente.", False),
    ]:
        set_run_font(recipient.add_run(text), bold=bold)

    subject = doc.add_paragraph()
    subject.paragraph_format.space_after = Pt(10)
    run = subject.add_run("Asunto: Postulación a la vacante ITST-VAC-012-26, Profesor(a) de Asignatura B")
    set_run_font(run, bold=True, color=(31, 78, 121))

    greeting = doc.add_paragraph()
    greeting.paragraph_format.space_after = Pt(6)
    set_run_font(greeting.add_run("Distinguida Mtra. Orduño:"))

    add_body_paragraph(
        doc,
        "Por medio de la presente, manifiesto mi interés en participar en la convocatoria para ocupar la plaza de Profesor(a) de Asignatura B. Soy Ingeniero en Sistemas Computacionales, con la Maestría en Sistemas Computacionales concluida y documentación de titulación en trámite. Mi formación y trayectoria se han desarrollado en el Instituto Tecnológico Superior de Teziutlán, institución con la que tengo un vínculo de gratitud y compromiso por las oportunidades de aprendizaje, investigación e innovación que me ha brindado."
    )
    add_body_paragraph(
        doc,
        "Me motiva integrarme a una institución cercana a mi comunidad, con resultados nacionales destacables y una visión que valora al docente investigador. Deseo contribuir no solo desde la impartición de asignaturas, sino también desde el acompañamiento de estudiantes en proyectos que fortalezcan su formación, su confianza y su proyección académica."
    )
    add_body_paragraph(
        doc,
        "Cuento con experiencia profesional en desarrollo de software, particularmente en desarrollo web, aplicaciones móviles, bases de datos, inteligencia artificial aplicada y videojuegos educativos. Mi especialidad dentro de la Maestría en Sistemas Computacionales fue Inteligencia Artificial. Me siento preparado para impartir asignaturas de programación, algoritmos, programación orientada a objetos, estructuras de datos, desarrollo web y móvil, así como temas vinculados con inteligencia artificial y proyectos tecnológicos."
    )
    add_body_paragraph(
        doc,
        "En el ámbito docente, he diseñado e impartido cursos en línea con EDteam, capacitaciones para colegas de mi empresa y para profesionales externos, además de un curso presencial de Astro dirigido a estudiantes del Instituto Tecnológico Superior de Teziutlán. Estas experiencias me han permitido crear temarios, materiales, ejercicios y dinámicas de aprendizaje. Mi enfoque didáctico parte de hacer comprensibles los conceptos complejos mediante explicaciones claras, prácticas y progresivas; procuro que cada sesión sea dinámica, cercana y significativa."
    )
    add_body_paragraph(
        doc,
        "Mi participación en certámenes como Concurso Nacional de Prototipos, ENEIT, ExpoCiencias, Infomatrix e InnovaTec me confirmó que el aprendizaje basado en proyectos puede abrir horizontes reales para los estudiantes. Aspiro a acompañarlos más allá del aula: identificar sus fortalezas, acercarlos a convocatorias y concursos pertinentes, y asesorarlos para transformar sus capacidades en proyectos de los que puedan sentirse orgullosos. Para mí, los estudiantes son materia prima que, como profesores, tenemos la responsabilidad de pulir para que brillen por su propia cuenta."
    )
    add_body_paragraph(
        doc,
        "Esta vacante representa para mí una oportunidad de iniciar formalmente una carrera docente que sé que exige compromiso, preparación y sacrificio; de mi parte, encontrará toda la vocación por la enseñanza y el deseo genuino de aportar a la formación de nuevas generaciones. Me sentiría profundamente agradecido por la oportunidad de integrarme al ámbito educativo desde esta institución. Adjunto mi currículum vitae y las evidencias académicas correspondientes. Cuento con título y cédula profesional de licenciatura; asimismo, adjunto la constancia institucional que acredita la conclusión de la Maestría en Sistemas Computacionales mientras se formaliza la expedición del título y la cédula profesional."
    )

    closing = doc.add_paragraph()
    closing.paragraph_format.space_before = Pt(4)
    closing.paragraph_format.space_after = Pt(7)
    set_run_font(closing.add_run("Agradezco de antemano la atención brindada a mi postulación y quedo completamente a su disposición para entrevista, seguimiento o la entrega de documentación adicional."))

    signature = doc.add_paragraph()
    signature.alignment = WD_ALIGN_PARAGRAPH.CENTER
    signature.paragraph_format.space_after = Pt(3)
    set_run_font(signature.add_run("Atentamente,"))

    signature = doc.add_paragraph()
    signature.alignment = WD_ALIGN_PARAGRAPH.CENTER
    signature.paragraph_format.space_before = Pt(10)
    signature.paragraph_format.space_after = Pt(2)
    set_run_font(signature.add_run("Jonathan Alexis Bello López"), bold=True)
    contact = doc.add_paragraph()
    contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
    contact.paragraph_format.space_after = Pt(0)
    set_run_font(contact.add_run("231 325 3031 | jonathan.bellofg@gmail.com | jonathanbello.com"), size=9, color=(89, 89, 89))

    doc.save(OUTPUT)
    print(OUTPUT)


if __name__ == "__main__":
    main()
