# kh-nachsorge-weserbergland.de

Website der Krankenhaus-Nachsorge **„Sicher nach Hause“** – ein Angebot von deBoer und Fachpflegedienst Weserbergland.
Reine HTML-Seite, gehostet kostenlos über GitHub Pages. Kein CMS, keine Cookies, kein Tracking.

---

## 🚦 Ampel – es gibt nur EINE für beide Websites

Die Kapazitäts-Ampel wird **weiterhin nur im Reha-Repository** gepflegt:
**https://github.com/boehle-biz/reha-nachsorge-weserbergland/edit/main/daten/ampel.txt**

Diese Seite liest die Datei automatisch von dort (`assets/ampel.js`). Eine Änderung erscheint auf beiden Websites – hier muss nichts gepflegt werden.

---

## 📄 Anmeldebogen

Liegt unter `downloads/anmeldebogen.pdf`. Neue Fassung? Einfach eine Datei mit genau diesem Namen hochladen (*Add file → Upload files*) – sie ersetzt die alte.
Fehlt die Datei, zeigt die Seite automatisch „Anmeldebogen gern auf Anfrage per Fax“.

---

## 💬 Info-Assistent (Chatbot)

Läuft komplett im Browser – keine KI, kein Server, keine Speicherung, keine Kosten. Er fragt keine Gesundheits- oder Kontaktdaten ab und verweist bei Konkretem auf das Case Management.

- Texte pflegen: `assets/chatbot.js`, Abschnitt „Wissensbasis“ (`THEMEN`).
- Auf anderen Websites (z. B. deboer-pflegedienst.de) einbinden – diese Zeile vor `</body>` einfügen:

```html
<script src="https://kh-nachsorge-weserbergland.de/assets/chatbot.js" defer></script>
```

---

## ⚙️ Einmalige Einrichtung

**GitHub Pages einschalten**
*Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.*
Unter *Custom domain* steht durch die Datei `CNAME` bereits `kh-nachsorge-weserbergland.de`. Nach der DNS-Einrichtung **Enforce HTTPS** anhaken.

**DNS beim Domain-Anbieter**

| Typ   | Name | Wert                |
|-------|------|---------------------|
| A     | @    | 185.199.108.153     |
| A     | @    | 185.199.109.153     |
| A     | @    | 185.199.110.153     |
| A     | @    | 185.199.111.153     |
| CNAME | www  | boehle-biz.github.io |

Bestehende A-/AAAA-Einträge für `@` (Parkseite des Anbieters) vorher löschen.

---

## ✅ Vor dem Livegang

- [ ] Repository `boehle-biz/kh-nachsorge-weserbergland` (öffentlich) anlegen, Dateien hochladen, GitHub Pages einschalten
- [ ] DNS für `kh-nachsorge-weserbergland.de` wie oben eintragen, danach *Enforce HTTPS*
- [ ] Ratgeber-Texte zu Kassenleistungen einmal fachlich gegenlesen (Stand Dezember 2026)
- [ ] Einverständnis-/Schweigepflicht-Text im Anmeldebogen vom Datenschutzbeauftragten prüfen lassen
- [ ] Google Search Console: Domain hinzufügen, `sitemap.xml` einreichen
- [ ] Google-Unternehmensprofile von deBoer und Fachpflegedienst: Link auf diese Seite ergänzen
- [ ] Verlinkung setzen: deboer-pflegedienst.de, fachpflegedienst-weserbergland.de und reha-nachsorge-weserbergland.de → kh-nachsorge-weserbergland.de

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Seite für Patienten und Angehörige |
| `nach-dem-krankenhaus.html` | Ratgeber „Nach dem Krankenhaus – was jetzt?“ mit Checkliste (Suchmaschinen-Seite) |
| `sprachen.html` | Kurzinfo auf Englisch, Polnisch, Russisch, Ukrainisch, Türkisch, Arabisch |
| `entlassmanagement.html` | Seite für Entlassmanagement/Sozialdienste der Krankenhäuser mit Ampel |
| `assets/ampel.js` | liest die Ampel aus dem Reha-Repository (nicht ändern) |
| `assets/chatbot.js` | Info-Assistent, Texte im Abschnitt „Wissensbasis“ |
| `assets/style.css` | Gestaltung wie die Reha-Seite |
| `downloads/anmeldebogen.pdf` | Anmeldebogen für Krankenhäuser |
| `impressum.html`, `datenschutz.html` | Rechtstexte |
| `llms.txt`, `sitemap.xml`, `robots.txt` | für Suchmaschinen und KI-Assistenten |
