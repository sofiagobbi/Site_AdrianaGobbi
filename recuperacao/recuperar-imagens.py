# Executar com Python 3 enquanto as imagens antigas ainda estiverem disponíveis.
from pathlib import Path
import json, urllib.request
base = Path(__file__).resolve().parent
destino = base.parent / "site" / "imagens"
destino.mkdir(exist_ok=True)
falhas = []
for nome, url in json.loads((base / "imagens-originais.json").read_text(encoding="utf-8")).items():
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as resposta:
            dados = resposta.read()
        if not dados.startswith(b"\xff\xd8\xff"):
            raise ValueError("Resposta não é JPEG")
        (destino / nome).write_bytes(dados)
        print("OK:", nome)
    except Exception as erro:
        falhas.append(nome)
        print("FALHA:", nome, erro)
print("Imagens pendentes:", falhas)
raise SystemExit(bool(falhas))
