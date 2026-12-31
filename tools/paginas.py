#!/usr/bin/env python3
"""Arma la página de cada sección (temario/index.html, leccion/index.html, …) a partir del index.html de la raíz.

Cada sección tiene su propia dirección (…/Learn/temario/, …/Learn/leccion/?id=L-001). Todas las páginas
usan el mismo estilo y los mismos scripts; solo cambian el <base> (la raíz queda un nivel arriba), el título
y la descripción. Si cambiás index.html, corré:

    python3 tools/paginas.py           # vuelve a armar las páginas
    python3 tools/paginas.py --revisar # solo revisa que estén al día (lo usa validar.py)
"""
import html
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SITIO = "https://genartificial0001.github.io/Learn/"

# carpeta → (título, descripción). Tienen que coincidir con SECCIONES de assets/js/rutas.js
PAGINAS = {
    "temario": ("Programa Unificado de IA", "Estudiá IA en un solo lugar con lecciones compartidas de universidades y empresas."),
    "practica": ("Programa de Empresas", "Rutas prácticas para usar Claude, ChatGPT, Gemini, Codex, Antigravity, n8n y APIs de IA, paso a paso."),
    "carreras": ("Carrera de AI Engineer", "La carrera de AI Engineer de Learn: perfiles, stack y 40 lecciones en orden para trabajar construyendo con IA."),
    "programa": ("Programa", "Un programa de estudio módulo por módulo: los temas oficiales de cada módulo y la lección que los desarrolla."),
    "leccion": ("Lección", "Una lección de Learn con explicación, diagramas, gráficos, glosario y cuestionario."),
    "novedades": ("Novedades", "Las novedades de IA de los últimos 6 meses, de la más nueva a la más vieja, con su fuente original."),
    "progreso": ("Progreso", "Tu avance en Learn: lecciones estudiadas, cuestionarios y actualizaciones de la web."),
    "diccionario": ("Diccionario", "Diccionario de Inteligencia Artificial en español e inglés, con una explicación y un gráfico por término."),
    "fuentes": ("Fuentes", "Canales, podcasts, newsletters y comunidades para estar al día con la IA."),
    "cambios": ("Cambios", "Qué cambió en cada versión de Learn."),
    "acerca": ("Acerca", "Qué es Learn, en qué se basa y cómo se actualiza."),
    "certificacion": ("Certificación", "Certificación de finalización de los cursos de Learn: cuestionarios, exámenes de módulo y examen final integrador. No es un título oficial."),
    "carreras-universitarias": ("Carreras universitarias", "Las carreras propias de Learn: Ciclo básico común, Carrera de AI Engineer y Carrera de Ciencia de Datos, con tu avance en cada una."),
    "ciclo-basico": ("Ciclo básico común", "El ciclo básico común de Learn: probabilidad y estadística, álgebra lineal, análisis matemático, lógica, Python, algoritmos y bases de datos."),
    "ciencia-de-datos": ("Carrera de Ciencia de Datos", "La carrera de Ciencia de Datos de Learn: SQL, estadística aplicada, Pandas, visualización, Power BI, pipelines, machine learning, NLP y proyecto final."),
    "doctorado": ("01. Doctorado", "Doctorados (PhD) en Inteligencia Artificial e investigación: qué son, cuánto duran y cómo se entra."),
    "maestrias": ("02. Maestrías", "Maestrías (MSc, Másters y MBA) en Inteligencia Artificial, con su temario estudiado módulo por módulo en Learn."),
    "posgrados": ("03. Posgrados", "Especializaciones, diplomaturas y certificados de posgrado en Inteligencia Artificial, módulo por módulo."),
    "universitario": ("04. Universitario", "Carreras de grado y pregrado y materias universitarias de Inteligencia Artificial, con su temario en Learn."),
    "terciario": ("05. Terciario", "Tecnicaturas superiores y carreras terciarias de Inteligencia Artificial y Ciencia de Datos, materia por materia."),
    "certificaciones": ("06. Certificaciones", "Exámenes oficiales de certificación de la industria en IA (AWS, Microsoft, Google Cloud) y cómo prepararlos en Learn."),
    "cursos": ("07. Cursos", "Rutas, bootcamps, talleres y MOOCs de Inteligencia Artificial, con su temario estudiado módulo por módulo en Learn."),
    "verificar": ("Verificar", "Comprobá si el código de una Certificación de finalización de Learn figura en la lista de Learn."),
}


def armar(base_html: str, carpeta: str) -> str:
    titulo, desc = PAGINAS[carpeta]
    s = base_html
    assert '<base href="./">' in s, 'index.html tiene que tener <base href="./">'
    s = s.replace('<base href="./">', '<base href="../">', 1)
    s = re.sub(r"<title>.*?</title>", f"<title>{html.escape(titulo)} · Learn</title>", s, count=1, flags=re.S)
    s = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + html.escape(desc, quote=True) + m.group(2), s, count=1)
    # vista previa al compartir: título, descripción y dirección de la sección. La imagen de Learn (que dice
    # "Novedades de Inteligencia Artificial") queda solo en Novedades; las demás secciones van sin imagen.
    titulo_og = "Novedades de IA · Learn" if carpeta == "novedades" else f"{titulo} · Learn"
    s = re.sub(r'(<meta property="og:title" content=")[^"]*(")', lambda m: m.group(1) + html.escape(titulo_og, quote=True) + m.group(2), s, count=1)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*(")', lambda m: m.group(1) + html.escape(desc, quote=True) + m.group(2), s, count=1)
    s = re.sub(r'(<meta property="og:url" content=")[^"]*(")', lambda m: m.group(1) + SITIO + carpeta + "/" + m.group(2), s, count=1)
    if carpeta != "novedades":
        s = re.sub(r'  <meta property="og:image[^\n]*\n', "", s)
        s = s.replace('<meta name="twitter:card" content="summary_large_image">', '<meta name="twitter:card" content="summary">', 1)
    aviso = "<!-- Página armada por tools/paginas.py a partir de index.html: no la edites a mano. -->\n"
    return s.replace("<!DOCTYPE html>\n", "<!DOCTYPE html>\n" + aviso, 1)


def main() -> int:
    revisar = "--revisar" in sys.argv
    base = (RAIZ / "index.html").read_text(encoding="utf-8")
    viejas = []
    for carpeta in PAGINAS:
        destino = RAIZ / carpeta / "index.html"
        nuevo = armar(base, carpeta)
        actual = destino.read_text(encoding="utf-8") if destino.exists() else None
        if actual == nuevo:
            continue
        if revisar:
            viejas.append(str(destino.relative_to(RAIZ)))
        else:
            destino.parent.mkdir(exist_ok=True)
            destino.write_text(nuevo, encoding="utf-8")
            print("armada:", destino.relative_to(RAIZ))
    if viejas:
        print("ERROR: estas páginas no están al día con index.html (corré python3 tools/paginas.py):", ", ".join(viejas))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
