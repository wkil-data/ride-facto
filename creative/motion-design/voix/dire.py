"""Voix off des réels : synthèse locale avec Piper (logiciel libre, voix fr_FR-tom-medium).

Entrée (stdin, JSON) : {"modele": "...onnx", "vitesse": 1.06, "lignes": [{"fichier": "...wav", "texte": "..."}]}
Sortie (stdout, JSON) : [{"fichier": "...", "duree": secondes}]
Le modèle est chargé une seule fois pour toutes les lignes.
"""
import json
import sys
import wave

from piper import PiperVoice, SynthesisConfig


def nettoyer(texte: str) -> str:
    # Apostrophe droite et ponctuation que la voix lit mieux.
    return texte.replace("’", "'").replace(" :", ",").replace("  ", " ").strip()


def main() -> None:
    req = json.load(sys.stdin)
    voix = PiperVoice.load(req["modele"])
    conf = SynthesisConfig(length_scale=req.get("vitesse", 1.0), noise_scale=0.6, noise_w_scale=0.75)
    sortie = []
    for ligne in req["lignes"]:
        with wave.open(ligne["fichier"], "wb") as wf:
            voix.synthesize_wav(nettoyer(ligne["texte"]), wf, syn_config=conf)
        with wave.open(ligne["fichier"], "rb") as wf:
            sortie.append({"fichier": ligne["fichier"], "duree": wf.getnframes() / wf.getframerate()})
    json.dump(sortie, sys.stdout)


if __name__ == "__main__":
    main()
