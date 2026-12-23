# Seja 23. 12. 2026 (oblak) — popravki oblike in gibanje, prvi krog

**Objavljeno** 23. 12. 2026 s PR 1, commit `d6a35f8` v `main`. Drugi krog: `SESJA-2026-12-23-GIBANJE-DRUGI-KROG.md`.

## Naročilo

Analiziraj obliko strani, vsebina ostane, kot je. Predlagaj popravke; všeč so zoom efekti in
podatki, ki prihajajo s strani. Uporabnik je izbral prvi krog: popravki in animacije 1–4.

## Popravki (EN, SL, DE)

| težava | popravek |
| --- | --- |
| drobne oznake `--dim` `#4f5d70`, kontrast 2,9 : 1 | `#74869b`, 5,3 : 1 |
| na telefonu so izginile povezave iz glave | gumb za meni (`.menu-btn`, `.menu`) na vseh straneh razen 404 |
| po trije telefoni drug pod drugim | do 940 px drsenje s prstom (`.trio`) |
| okvir z devetimi novostmi, na telefonu 1850 px | tri vidne, šest v `<details class="more">` |
| praznina pod telefonom v razdelku 03 | telefon je pripet (`position: sticky`) |
| vzorec poročila raztegnjen s 760 na 1114 px | prikaz omejen na 760 px |
| črta se dotika vrha telefona | prvi `.feature` v odseku nima črte (prej pravilo `:first-of-type`, ki ni nikoli prijelo) |
| znak v glavi 24 px | 32 px, na telefonu 28 px |
| pisave TTF, 377 KB | WOFF2, 111 KB, iste črke |

Naslovnica EN na širini 390 px: s približno 26.000 na 22.200 px višine.

## Gibanje

Opis in navodila so v `README.md`, »Gibanje«. Odločitvi:

- **Zoom ne poveča celega posnetka**, ker bi mu odrezal rob, ampak iz telefona zraste povečan
  izrez. Izvirniki v višji ločljivosti zato niso potrebni.
- **Skrije se samo tisto, kar je ob nalaganju pod robom zaslona**, in to šele skript. Če se
  skript ne naloži, je vsebina vidna.

## Besedilo

Besedilo vseh strani je bilo samodejno primerjano s prejšnjo različico. Edini dodatek je napis
za odpiranje novosti: »6 more changes«, »Še 6 novosti«, »6 weitere Neuerungen«.

## Preverjeno

Chromium: 320, 360, 390, 820, 1100, 1440 in 1920 px; vodoravnega drsenja ni, po drsenju do dna
ne ostane skrit noben element, napak v konzoli ni, »manj gibanja« pokaže mirno stran.
Po objavi: vse strani, CSS, skript in pisave na `mklpro21.com` so enaki kot v `main`.

**V oblaku ni preverjeno:** Safari (iPhone) in Firefox — nista na voljo.

`sitemap.xml`: `lastmod` 2026-12-23 za tri naslovnice in tri strani Pic Edit.

## Odprto

- Drugi krog: koraki 1–2–3 s pripetim telefonom, prelivanje ozadij, drsnik Pred / Po na Pic
  Edit (fotografiji `76` in `77` je treba prej poravnati), poročilo čez cel zaslon.
- Vzorec poročila v širini vsaj 1500 px.
- Po objavi: IndexNow (glej README, »Indeksiranje«).
