# Seja 12. 12. 2026 (Windows) — promo film »Make it yours« na straneh LPT Pic Edit

**Objavljeno** 12. 12. 2026, commit `04d0a2d` v `main`.

## Naročilo

Promo film za LPT Pic umesti v predstavitev aplikacije na mklpro21.com.

## Kaj je narejeno

| Datoteka | Sprememba |
| --- | --- |
| `assets/video/lpt-pic-make-it-yours.mp4` | film 9:16, 30 s, angleški govor; 720 × 1280, 4,3 MB (izvirnik 1080 × 1920, 33 MB) |
| `assets/video/lpt-pic-make-it-yours.jpg` | naslovna sličica 540 × 960, kader pri 21,9 s (rdeč žarek, brez podnapisa) |
| `pic-edit/`, `sl/pic-edit/`, `de/pic-edit/` | nov razdelek `#film` med uvodom in »01 — potek«: besedilo levo, film desno, na telefonu pod besedilom |
| `assets/css/site.css` | `.film` ima zdaj sam širino do 300 px in je na sredini — prej jo je določala samo mreža `.films` na naslovnici |
| `sitemap.xml` | `lastmod` 2026-12-12 za tri strani Pic Edit |
| `README.md` | vrstica za `assets/video/` |

Naslovi: EN »Make it yours«, SL »Naj bo po vaše«, DE »Ganz nach Ihrem Geschmack«. SL in DE povesta, da je film v angleščini.
Štiri točke ob filmu sledijo kadrom: ozadje, tablica, premik in nagib, žarek.

## Pretvorba za splet

```bash
ffmpeg -i <izvirnik>.mp4 -vf "scale=720:1280:flags=lanczos:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 26 -profile:v high -color_range tv -c:a aac -b:a 96k -movflags +faststart -map_metadata -1 <ime>.mp4
```

## Zasebnost (pregled po kadrih pred objavo)

- Fotografija s parkirišča: številka na tablici je zabrisana v vseh pregledanih kadrih, pozneje jo prekrije izmišljena `LJ 04 LPT`.
- **Lupa pri zavihku Blur → Plate** (12,6–15 s, pregledano 10 sličic na sekundo): kaže samo zabrisano ploskev in okvir. Pri starih
  posnetkih zaslona je ravno lupa izdala pravo tablico, zato jo preveri pri vsakem novem gradivu.
- Napisi na avtu so zabrisani; imen strank, naslovov in zemljevida v filmu ni.

## Preverjeno

- Lokalno: razdelek na 1280 px (SL, DE) in 375 px (EN, brez vodoravnega drsenja); film se predvaja; filma na naslovnici sta na istem mestu.
- Na živi strani: razdelek je v vseh treh jezikih, film in sličica vrneta 200, `Accept-Ranges: bytes` (strežnik podpira previjanje), nov CSS je postrežen.

## Ni narejeno

- Iskalniki o spremembi niso posebej obveščeni (IndexNow, *Zahtevaj indeksiranje* v Search Console) — glej README, »Indeksiranje«.
- Na naslovnici film ni dodan; kartica Pic Edit tam vodi na predstavitev.
