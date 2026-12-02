#!/usr/bin/env python3
"""mp3.py – färdiga röstfiler för Notkollen. Läser stemmer.json (generate.py).
Röst: omni (Shipholm). Kör: python3 mp3.py"""
import hashlib
import json
import os
from concurrent.futures import ThreadPoolExecutor

from omni import speak  # Shipholm's voice omni; needs SHIPHOLM_API_KEY

HERE = os.path.dirname(os.path.abspath(__file__))
LJUD = os.path.join(HERE, "public", "ljud")
os.makedirs(LJUD, exist_ok=True)

ROSTER = {"sv": ("sv-SE-SofieNeural", "-4%")}
# the old voices: kept only so the file ids stay the same (omni reads every line)


def synth(rad):
    voice, rate = ROSTER[rad.get("röst", "sv")]
    text = rad["text"]
    fid = hashlib.sha1((voice + "|" + text).encode("utf-8")).hexdigest()[:10]
    path = os.path.join(LJUD, fid + ".mp3")
    if os.path.exists(path) and os.path.getsize(path) > 400:
        return text, fid
    if speak(text, path):
        return text, fid
    return text, None


def main():
    lista = json.load(open(os.path.join(HERE, "stemmer.json"), encoding="utf-8"))
    lines, miss = {}, 0
    with ThreadPoolExecutor(max_workers=1) as pool:
        for i, (text, fid) in enumerate(pool.map(synth, lista), 1):
            if not fid:
                miss += 1
                print("MISS", text[:70])
                continue
            lines[text] = fid
            print(f"{i}/{len(lista)}", flush=True)
    with open(os.path.join(LJUD, "lines.js"), "w", encoding="utf-8") as f:
        f.write("window.__ROST = " + json.dumps(lines, ensure_ascii=False, indent=1) + ";\n")
    print(f"klart: {len(lines)} filer, {miss} miss")
    assert miss == 0, "nån mening saknar fil"


main()
