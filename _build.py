# Construit les pages du site à partir de _src/ (en-tête et pied de page communs).
# Usage : python _build.py   (puis commit ; GitHub Pages sert les fichiers produits)
# _src/pages/<nom>.html : lignes « clé: valeur », une ligne « --- », puis le contenu de la page.
# accueil -> index.html, 404 -> 404.html, sinon <nom>/index.html.
import pathlib

ROOT = pathlib.Path(__file__).parent
layout = (ROOT / "_src/layout.html").read_text(encoding="utf-8")

for src in sorted((ROOT / "_src/pages").glob("*.html")):
    head, body = src.read_text(encoding="utf-8").split("\n---\n", 1)
    meta = dict(line.split(": ", 1) for line in head.splitlines())
    name = src.stem
    out = {"accueil": ROOT / "index.html", "404": ROOT / "404.html"}.get(name, ROOT / name / "index.html")
    html = layout.replace("{{title}}", meta["title"]).replace("{{description}}", meta["description"]).replace("{{body}}", body.strip())
    # la page ouverte est marquée dans le menu
    html = html.replace(f'<a href="/RESCREEN-App/{name}/">', f'<a href="/RESCREEN-App/{name}/" aria-current="page">')
    assert "{{" not in html, f"{src.name} : balise non remplacée"
    out.parent.mkdir(exist_ok=True)
    out.write_text(html, encoding="utf-8", newline="\n")
    print(out.relative_to(ROOT))
