"""Genera el curso en un archivo HTML autocontenido con Python 3.9 o posterior."""
from pathlib import Path
import base64
import json
import re
import sys

ROOT = Path(__file__).resolve().parent


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def inline(name):
    path = ROOT / name
    mime = {".woff": "font/woff", ".svg": "image/svg+xml", ".webp": "image/webp"}[path.suffix]
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def build():
    html = read("index.html")
    html = re.sub(r'<link rel="preload" [^>]*>', "", html)
    html = html.replace("img/marca.svg", inline("img/marca.svg"))
    for name in re.findall(r'<link rel="stylesheet" href="([^"]+)">', html):
        css = re.sub(r'url\(((?:fonts|img)/[^)]+)\)', lambda m: "url(" + inline(m[1]) + ")", read(name))
        html = html.replace(f'<link rel="stylesheet" href="{name}">', f"<style>\n{css}\n</style>")
    covers = [""] + [inline(f"img/{i}.webp") for i in range(1, 9)]
    scripts = ["const covers=" + json.dumps(covers) + ";"]
    for tag, name in re.findall(r'(<script defer src="([^"]+)"></script>)', html):
        code = read(name).replace("img/marca.svg", inline("img/marca.svg"))
        code = re.sub(r'img/\$\{(n|chapter)\}\.webp', lambda m: "${covers[" + m[1] + "]}", code)
        if "</script" in code.lower():
            raise ValueError(f"Revisar cierre de script en {name}")
        scripts.append(code)
        html = html.replace(tag, "")
    bundle = "".join(f"<script>\n{code}\n</script>\n" for code in scripts)
    result = html.replace("</body>", bundle + "<!--\n" + read("fonts/OFL.txt") + "\n-->\n</body>")
    if len(scripts) < 5 or re.search(r'(?:src="|href="|url\()(?:img|fonts)/|<script [^>]*src=', result):
        raise ValueError("Faltan recursos en el HTML")
    return result


if __name__ == "__main__":
    output = Path(sys.argv[1] if len(sys.argv) > 1 else "Vinculos-curso-interactivo.html")
    if output.resolve() == ROOT / "index.html":
        raise ValueError("Elige una ruta distinta de index.html")
    output.write_bytes(build().encode("utf-8"))
    print(output, output.stat().st_size)
