#!/usr/bin/env python3
"""
SNITRADZ — Script de téléchargement des images produits
Exécutez : python telecharger_images.py
Les images seront enregistrées dans le dossier images/
"""

import urllib.request
import os

# Créer le dossier images s'il n'existe pas
os.makedirs("images", exist_ok=True)

IMAGES = [
    # Guitares
    ("guitare_fender_stratocaster.jpg",     "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=600&h=440&fit=crop&q=90"),
    ("guitare_gibson_les_paul.jpg",         "https://nafiriguitar.com/cdn/shop/files/FullSizeRender_38afe023-ee0c-48df-b8ae-185b0ac63f0a.jpg?v=1734496189&width=1946"),
    ("guitare_yamaha_c40.jpg",              "https://com7-dz.com/wp-content/uploads/2021/09/C40.jpg"),
    ("guitare_martin_d28.jpg",              "https://thumbs.static-thomann.de/thumb/padthumb600x600/pics/bdb/_55/556490/18320998_800.jpg"),
    ("guitare_ibanez_rg550.jpg",            "https://cdn.shoplightspeed.com/shops/667795/files/73116015/650x750x2/ibanez-rg550-genesis-collection-road-flare-red-wit.jpg"),
    ("guitare_taylor_214ce.jpg",            "https://www.kauffmannsguitarstore.fr/wp-content/uploads/2025/02/Taylor-214ce-K-DLX-14.jpg"),
    # Pianos
    ("piano_yamaha_u1.jpg",                 "https://com7-dz.com/wp-content/uploads/2022/01/U1J-PM-2.jpg"),
    ("piano_roland_fp30x.jpg",              "https://r2.gear4music.com/media/63/639522/600/preview_2.jpg"),
    ("piano_casio_cts300.jpg",              "https://img.youtube.com/vi/JKYNiFQwghk/maxresdefault.jpg"),
    ("piano_kawai_es120.jpg",               "https://i0.wp.com/www.themusicshop.fr/wp-content/uploads/2025/06/es120_1_1390.jpg?fit=1280%2C853&ssl=1"),
    ("piano_yamaha_p45.jpg",                "https://m.media-amazon.com/images/I/61+3HkIcX3L._AC_UF1000,1000_QL80_.jpg"),
    # Batterie
    ("batterie_pearl_export.jpg",           "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKkDuhzmLijtpQXNGwgBBGxMKW4T9U7NtfiQ&s"),
    ("batterie_pearl_cajon.jpg",            "https://drumcenternh.com/cdn/shop/products/pbc124b.jpg?v=1702657639"),
    ("batterie_roland_td17.jpg",            "https://www.stars-music.fr/medias/roland/cropped-td-17kv-145933.jpeg"),
    ("batterie_tama_imperialstar.jpg",      "https://thumbs.static-thomann.de/thumb/padthumb600x600/pics/bdb/_57/575862/19539110_800.jpg"),
    # Vents
    ("vents_yamaha_saxophone.jpg",          "https://www.saintmaxmusic.fr/app/uploads/2021/10/produit-yamaha-yas280.jpg"),
    ("vents_bach_trompette.jpg",            "https://www.musik-klier.de/media/catalog/product/cache/07ad91bd5f8a11b5580f9e3b9bfda625/2/7/27949_03.jpg"),
    ("vents_yamaha_flute.jpg",              "https://www.flutistry.com/cdn/shop/files/yamaha-flute-yfl-222-5211915.png?v=1759427454),
    ("vents_buffet_crampon_clarinette.jpg", "https://www.lecoindesbois.com/wp-content/uploads/2019/01/E13-A-248329-.jpg"),
    ("vents_jupiter_tuba.jpg",              "https://static.sonovente.com/img/library/250/51/51542.jpg"),
    # Cordes
    ("cordes_stentor_violon.jpg",           "https://thumbs.static-thomann.de/thumb/padthumb600x600/pics/bdb/_13/137907/6746845_800.jpg"),
    ("cordes_stentor_violoncelle.jpg",      "https://r2.gear4music.com/media/22/221085/600/preview.jpg"),
    ("cordes_contrebasse_antoni.jpg",       "https://lespacemusical-bayeux.fr/wp-content/uploads/2021/10/244592349_273730951276744_6259671027522005251_n.png"),
    
    ("cordes_yamaha_alto.jpg",              "https://r2.gear4music.com/media/59/594034/600/preview.jpg"),
    # Accessoires
    ("accessoires_zildjian_cymbals.jpg",    "https://www.lamusic.com/cdn/shop/products/K0800_hqw_1000x1000.jpg?v=1655732120"),
    ("accessoires_korg_padkontrol.jpg",     "https://cdn.korg.com/fr/products/upload/9b6489e1fbe53a7791e7eb25c2b40ee7_sp.jpg"),
    ("accessoires_fender_ampli.jpg",        "https://media.rainpos.com/11442/2311500000.jpeg"),
    ("accessoires_cable_mogami.jpg",        "https://r2.gear4music.com/media/91/919550/600/preview.jpg"),
    ("accessoires_etui_guitare.jpg",        "https://guitarmaniac.com/17189-large_default/gator-g-pg-electric-housse-pro-go-pour-guitare-electrique.jpg"),
    ("accessoires_sennheiser_hd280.jpg",    "https://cvp.com/images/products/altimage/30-08-20241725007902sennheiserhighlight-2.jpg"),
]

print(f"📦 Téléchargement de {len(IMAGES)} images dans le dossier images/\n")

for i, (filename, url) in enumerate(IMAGES, 1):
    dest = os.path.join("images", filename)
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=15) as response:
            with open(dest, "wb") as f:
                f.write(response.read())
        size_kb = os.path.getsize(dest) // 1024
        print(f"  ✓ [{i:02d}/{len(IMAGES)}] {filename} ({size_kb} Ko)")
    except Exception as e:
        print(f"  ✗ [{i:02d}/{len(IMAGES)}] {filename} — ERREUR: {e}")

print(f"\n✅ Terminé ! Images sauvegardées dans ./images/")
