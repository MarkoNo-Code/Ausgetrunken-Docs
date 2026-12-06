# Ausgetrunken — Dokumentation

Produktseite und Rechtsseiten der Ausgetrunken-App, ausgeliefert über
GitHub Pages: **https://ausgetrunken.markono.dev/**

Ausgetrunken verbindet Weinliebhaber mit lokalen Weingütern: Winzer pflegen
Profil, Weinkatalog und Bestand, Kunden entdecken Weingüter in ihrer Nähe und
abonnieren Benachrichtigungen zu ihren Weinen.

## Seiten

| Datei | URL | Inhalt |
|---|---|---|
| `index.html` | `/` | Produktseite (DE): was die App kann, Store-Links, Hilfe & Kontakt |
| `legal/index.html` | `/legal/` | Übersicht der Rechtsdokumente (EN) |
| `privacy-policy.html` | `/privacy-policy.html` | Privacy Policy (EN) |
| `datenschutzerklaerung.html` | `/datenschutzerklaerung.html` | Datenschutzerklärung (DE), inhaltsgleich |
| `terms-of-service.html` | `/terms-of-service.html` | Terms of Service |
| `delete-account/index.html` | `/delete-account/` | Kontolöschung, zweisprachig |
| `about.html` | `/about.html` | Nur noch Weiterleitung auf `/` (alte Links) |

Die Startseite ist zugleich die Zielseite des „Hilfe“-Buttons in beiden Apps
(`LegalLinks.HELP` / `LegalLinks.help`). Deshalb steht der Abschnitt
„Hilfe & Kontakt“ (`#hilfe`) auf ihr und darf nicht wegfallen. Sie ist auch der
Link für Bios und Beiträge auf Instagram, Facebook und TikTok.

Die URLs der Rechtsdokumente sind in den Store-Konsolen und in den Apps
eingetragen und dürfen sich nicht ändern.

Die Löschseite ist Pflichtbestandteil für Google Play und den App Store — sie muss
ohne Login und ohne installierte App erreichbar bleiben.

## Aufbau

```
Ausgetrunken-Docs/
├── assets/
│   ├── css/docs.css     # das gesamte Design, ein File
│   ├── js/docs.js       # Theme-Umschalter, Galerie-Buttons, Jahreszahl
│   └── img/             # App-Icon, Favicon, Vorschaubild, app/ = Galerie
├── index.html           # Produktseite (DE)
├── legal/index.html     # Übersicht Rechtliches (EN)
├── about.html           # Weiterleitung auf /
├── privacy-policy.html
├── datenschutzerklaerung.html
├── terms-of-service.html
├── delete-account/index.html
├── stories/<version>/   # Release-Stories für Instagram/Facebook (siehe unten)
├── _cloudflare/         # Redirect-Worker, wird nicht ausgeliefert (siehe Hosting)
└── _config.yml
```

Kein Build, keine Abhängigkeiten außer dem Font-Link im `<head>`. Eine Datei im
Browser öffnen ist die komplette Entwicklungsschleife. Jede Seite trägt ein
winziges Inline-Skript, das das gespeicherte Farbschema vor dem ersten Paint
setzt — ohne das blitzt beim Laden das falsche Theme auf.

Privacy Policy und Datenschutzerklärung sind **zwei Fassungen desselben Texts**.
Wer eine ändert, zieht die andere im selben Commit nach.

## Bilder

Die Galerie auf der Startseite und das Vorschaubild für geteilte Links
(`og:image`) sind die Play-Store-Grafiken aus
`Ausgetrunken/shared-docs/design/playstore/DE/`. Sie zeigen nur Demodaten. Dort ist
die Quelle; hier liegen verkleinerte JPEGs, weil die Originale 1–2 MB pro Bild
haben. Ändern sich die Store-Grafiken, neu exportieren (aus dem Ordner `DE/`):

```
sips -Z 960 -s format jpeg -s formatOptions 78 P01-Weingueter.png --out <Docs>/assets/img/app/01-weingueter.jpg
sips -s format jpeg -s formatOptions 82 Feature-Graphic.png --out <Docs>/assets/img/og-ausgetrunken.jpg
```

`P08-Fuer-Winzer` fehlt bewusst: Es zeigt denselben Bildschirm wie `P03-Weingut`.

`stories/<version>/` füllt das Story-Skript der App
(`Ausgetrunken/shared-docs/marketing/STORY_PIPELINE.md`). Instagram holt Bilder nur
über eine öffentliche URL ab, deshalb liegen sie hier.

## Hosting

Dieses Repo ist die **einzige** Quelle der Ausgetrunken-Rechtsseiten. Bis
September 2026 gab es eine zweite Kopie in `Ausgetrunken/shared-docs/web/`, die
über den Cloudflare Worker `ausgetrunken-legal` ausgeliefert wurde; beide Kopien
waren inhaltlich auseinandergelaufen. Die Kopie ist gelöscht.

Der Worker bleibt bestehen, weil ausgelieferte App-Versionen (mindestens bis
0.4.4) auf `https://ausgetrunken-legal.markono-code.workers.dev/<seite>` verlinken.
Er leitet jeden Pfad 1:1 per 301 hierher um. Quelltext:
`_cloudflare/ausgetrunken-legal-worker.js` — Jekyll überspringt Ordner mit `_`,
er wird also nicht mit ausgeliefert. Cloudflare hat keine Git-Anbindung; deployt
wird von Hand:

```
npx wrangler deploy _cloudflare/ausgetrunken-legal-worker.js \
  --name ausgetrunken-legal --compatibility-date 2026-09-01
```

Wrangler legt dabei im aktuellen Verzeichnis einen `.wrangler/`-Cache an — nicht
committen. Die frühere Fassung mit den statischen Seiten ist Worker-Version
`8efcd9c1-164c-46ea-8b39-5cf1b5794996` (`wrangler rollback`).

Der Worker kann weg, sobald keine alte Version mehr nennenswert im Umlauf ist.

### Adresse

Seit 06.12.2026 läuft die Seite unter der eigenen Adresse
`ausgetrunken.markono.dev` (Datei `CNAME`, gesetzt unter Settings → Pages):

- DNS bei Cloudflare: `CNAME ausgetrunken → markono-code.github.io`, **DNS only**
  (graue Wolke). Mit Proxy kann GitHub das HTTPS-Zertifikat nicht ausstellen.
- `markono.dev` ist im GitHub-Konto als Domain verifiziert (TXT-Eintrag
  `_github-pages-challenge-markono-code`). Der Eintrag bleibt stehen, sonst könnte
  ein fremdes Repo eine freie Subdomain übernehmen.
- Die alte Adresse `markono-code.github.io/Ausgetrunken-Docs/…` leitet GitHub
  selbst per 301 hierher um. Ausgelieferte Apps, Store-Konsolen und der Worker
  (er zielt noch auf die alte Adresse) funktionieren deshalb weiter. Die App
  verlinkt ab der nächsten Version direkt (`LegalLinks` auf beiden Plattformen).
- Die Datei `CNAME` nicht löschen und die Adresse nicht ändern, ohne die App,
  die Store-Konsolen und `PUBLIC_BASE` in `release-story.py` mitzuziehen.

## Design-Familie

Diese Seiten gehören zu einer Familie aus drei Sites — markono.dev, Tap2Card-Docs
und Ausgetrunken-Docs. Sie teilen Struktur, Komponentennamen, Token-Vokabular und
die Theme-Mechanik; unterschiedlich sind nur Akzentfarbe, Grund und Schriftton.

**Kanonische Beschreibung: `MarkoNoDev/docs/DESIGN_FAMILY.md`** in `Claude-Projects`.
Dort steht auch, warum es bewusst *keine* gemeinsame CSS-Datei gibt und was beim
Ändern in allen drei Sites nachgezogen werden muss.

Ausgetrunken ist innerhalb der Familie die **gehobene Variante**: Papierweiß
`#FDFBF7` statt Weiß, Cormorant Garamond für Überschriften, Burgundy `#722F37`
als Akzent. Gold `#D4AF37` kommt an genau einer Stelle vor — der Haarlinie unter
dem Hero. Es lag anfangs auch auf Kickern, Ziffern und Rahmen und wirkte dadurch
laut statt fein; eine Farbe in acht Rollen ist kein Akzent mehr. Alle Farben stammen aus
`Ausgetrunken/Android/.../ui/theme/Color.kt` — keine wird für die Website erfunden.

## Kontakt

ausgetrunken@markono.dev

---

© 2026 Marko Nonninger. Alle Rechte vorbehalten.
