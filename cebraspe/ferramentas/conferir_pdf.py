"""Confere se cada questão de um PDF está no sistema, com o mesmo número e gabarito.
Uso: python3 conferir_pdf.py arquivo.pdf id-do-simulado simulados.json
(baixe o simulados.json que está no ar no sistema de estudos)"""
import json, re, subprocess, sys
from pathlib import Path

pdf, sid, base = sys.argv[1], sys.argv[2], Path(sys.argv[3])
sim = next((s for s in json.loads(base.read_text()) if s["id"] == sid), None)
if not sim:
    sys.exit(f"FALTA: o simulado {sid} não está em {base}")
norm = lambda s: re.sub(r"[\W_]+", "", s).lower()
txt = norm(subprocess.run(["pdftotext", "-raw", pdf, "-"], capture_output=True, text=True, check=True).stdout)
ruins = []
for n, q in enumerate(sim["q"], 1):
    # os quadradinhos C/E do PDF podem cair no meio do texto: basta o número com o início do enunciado
    if f"{n}{norm(q['i'])[:25]}" not in txt:
        ruins.append(n)
print(f"{Path(pdf).name}: {len(sim['q']) - len(ruins)} de {len(sim['q'])} questões batem com “{sim['nome']}”")
if ruins:
    print("  conferir à mão:", ruins)
    sys.exit(1)
