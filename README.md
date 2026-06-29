# UNIX Timestamp Generator

Kleine statische Webseite, die aus der **aktuellen UNIX-Zeit** einen kompakten Code erzeugt:

```
0  +  HEX(Unixzeit in Sekunden)  +  Buchstaben
```

Beispiel: Unixzeit `1782759214` → Hex `6a42bf2e` → **`06a42bf2eabc`**

Live: <https://timestamp.drei-e.tech>

## Funktionen

- **Live-Anzeige** der UNIX-Zeit in Sekunden, jede Sekunde aktualisiert
- **Hex-Umrechnung** der Unixzeit
- **Vorangestellte `0`**
- **Angehängte Buchstaben** (Standard `abc`), frei änderbar – wird pro Browser im `localStorage` gespeichert und beim nächsten Besuch vorausgewählt
- **Schalter Groß-/Kleinschreibung** für den gesamten Code
- **Schalter Hell/Dunkel** (Hell ist Standard) – ebenfalls gespeichert
- **Copy-Button** kopiert den kompletten Zeitstempel in die Zwischenablage
- **Impressum** unter `impressum.html`

Keine Cookies, kein Tracking, keine Server-Logik – reines HTML/CSS/JS. Einstellungen bleiben nur lokal im Browser.

## Lokal ausführen

Einfach `index.html` im Browser öffnen, oder ein kleiner Webserver:

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## Dateien

| Datei              | Zweck                                              |
| ------------------ | -------------------------------------------------- |
| `index.html`       | Hauptseite                                         |
| `impressum.html`   | Impressum                                          |
| `styles.css`       | Styling inkl. Hell/Dunkel-Themes                   |
| `app.js`           | Logik: Zeit, Hex, Persistenz, Schalter, Kopieren   |
| `favicon.svg`      | Favicon                                            |
| `Dockerfile`       | nginx-Image mit den statischen Dateien             |
| `nginx.conf`       | nginx-Serverblock (inkl. `/healthz`)               |
| `docker-compose.yml` | Container + Traefik-Labels für das Deployment    |

## Deployment

Das Image ist ein schlankes `nginx:alpine`, das die statischen Dateien ausliefert.
Auf dem Server hinter dem vorhandenen [Traefik](https://traefik.io/) Reverse-Proxy
(Let's-Encrypt-Zertifikat, Router `timestamp` auf `timestamp.drei-e.tech`):

```bash
docker compose up -d --build
```

## Lizenz

[MIT](LICENSE)
