# Ausgetrunken-Docs — offene Punkte

Stand: 17.09.2026. Konsolidiert am 11.09.2026. Dieses Repo ist jetzt die **einzige**
Quelle der Ausgetrunken-Rechtsseiten (siehe README → Hosting). Die Kopie in
`Ausgetrunken/shared-docs/web/` ist gelöscht.

Live seit 11.09.2026: GitHub Pages liefert diesen Stand aus, der Worker
`ausgetrunken-legal` leitet alle alten App-Links per 301 hierher um (Version
`8fae01fa`, alle sieben Pfade geprüft).

---

## 0. Produktseite (seit 06.12.2026)

Die Startseite ist jetzt eine deutsche Produktseite, die Rechtsübersicht liegt
unter `/legal/`. Galerie und Vorschaubild (`og:image`) aus den
Play-Store-Grafiken seit 06.12.2026. Offen:

- [x] **Eigene Adresse** `ausgetrunken.markono.dev` seit 06.12.2026 (README →
      Hosting → Adresse). Die alte Adresse leitet GitHub selbst um.
- [ ] Englische Fassung der Produktseite, falls die App außerhalb des
      deutschsprachigen Raums beworben wird.

## 1. Store-Konsolen

Die alten Worker-URLs funktionieren dank Umleitung weiter. Trotzdem die direkten
URLs eintragen, dann hängt der Store-Eintrag nicht mehr am Worker:

- [x] **Play Console** (06.12.2026 eingetragen, zur Überprüfung einzureichen unter
      Veröffentlichungen – Übersicht):
      - App-Inhalte → Datenschutzerklärung:
        `https://ausgetrunken.markono.dev/privacy-policy.html`
      - App-Inhalte → Datensicherheit → Konto-URL löschen und URL zum Löschen
        von Daten: `https://ausgetrunken.markono.dev/delete-account/`
- [ ] **App Store Connect, mit der nächsten iOS-Version.** Apple lässt diese
      Felder nur in einer neuen Version ändern. Stand 06.12.2026 (Version 1.1)
      zeigen sie noch auf den Worker:
      - App-Datenschutz → Privacy Policy URL (jetzt
        `…workers.dev/privacy-policy`): `https://ausgetrunken.markono.dev/privacy-policy.html`
      - Version → Support URL (jetzt `…workers.dev/`): `https://ausgetrunken.markono.dev/#hilfe`
      - Version → Marketing URL (leer): `https://ausgetrunken.markono.dev/`

## 2. Worker abschalten

- [ ] Den Worker `ausgetrunken-legal` erst abschalten, wenn keine App-Version mit
      den alten Links mehr im Umlauf ist: Android bis 0.4.6 und iOS bis zum
      ersten Build nach dem 17.09.2026. Und erst, wenn App Store Connect nicht
      mehr auf den Worker zeigt (siehe 1.).

## 3. Inhaltlich

- [ ] **Ein Jurist hat da nicht draufgeschaut.** Privacy Policy am 09.09.2026
      grundlegend überarbeitet, Datenschutzerklärung am 11.09.2026 als
      Übersetzung davon ergänzt. Beide bilden ab, was der Code tut — keine
      Rechtsberatung. Vor allem Abschnitt 04 (Dienste) und 06 (Löschung).
- [ ] Die Terms erwähnen kostenpflichtige Winzer-Abos und die Kontolöschung.
      Prüfen, ob die Abo-Bedingungen (Laufzeit, Kündigung, Erstattung) reichen.
- [ ] Terms und About sind nur Englisch. Die alte Worker-Fassung hatte das auch
      nur auf Englisch — kein Rückschritt, aber für den deutschen Markt offen.

## Erledigt am 17.09.2026

- In-App-Links zeigen direkt auf GitHub Pages statt auf den Worker: Android ab
  0.4.7 (`config/LegalLinks.kt`), iOS in `LegalLinks.swift` / `SettingsView.swift`
  (kommt mit dem nächsten iOS-Build).
- Support-Kontakt in beiden Apps und im Dialog für gesperrte Konten ist jetzt
  `ausgetrunken@markono.dev`; `support@ausgetrunken.app` und
  `ausgetrunken@gmail.com` sind raus.

## Erledigt am 11.09.2026

- Deutsche Datenschutzerklärung (`datenschutzerklaerung.html`), Sprachumschalter
  auf beiden Fassungen, Karte auf der Startseite. Die Worker-Fassung war
  zweisprachig — ohne das wäre die deutsche Fassung beim Umzug verloren gegangen.
- Menüpfad zur Kontolöschung korrigiert: „Einstellungen → Konto löschen“ stimmte
  für Kunden nicht. In beiden Apps liegt der Button im Profil; Winzer unter iOS
  erreichen ihn über das Profilbild.
- Veraltete `about.md`, `privacy-policy.md`, `terms-of-service.md` und das
  ungenutzte Cayman-Theme entfernt.
- `ausgetrunken@markono.dev`: Weiterleitung angelegt, Testmail kommt an.

---

## Was sich am Inhalt gegenüber der alten Fassung geändert hat — und warum

Die alte Fassung nannte **Firebase** für Authentication, Firestore, Cloud Storage
und Cloud Messaging. Nach Prüfung des Codes:

| | tatsächlich |
|---|---|
| Auth, Datenbank, Storage, Edge Functions | **Supabase** — nicht Firebase |
| Push | Firebase Cloud Messaging (beide Plattformen) |
| Absturzberichte | Firebase Crashlytics (beide Plattformen) |
| Nutzungsstatistik | Firebase Analytics (Android) |
| Karte und Standort | Google Maps SDK |
| Bezahlte Abos | Google Play Billing (Android), App Store (iOS) |
| Anmeldung | E-Mail, Sign in with Apple, Google |

Auch die bis heute live laufende Worker-Fassung (Stand 17.06.2026) nennt
Analytics, Crashlytics, Maps und Zahlungen nicht — die Umstellung schließt diese
Lücke.

Weiter korrigiert:

- **Löschung.** Ablauf korrekt beschrieben: Markierung, sofortige Abmeldung,
  30 Tage Widerruf durch erneutes Anmelden, danach `purge-deleted-accounts`
  (täglicher pg_cron) → Apple-Grant widerrufen, Storage-Fotos löschen,
  `auth.admin.deleteUser` mit Kaskade über alle Tabellen.
- **Verantwortlicher:** Winterthur, Schweiz.
- **Plattformen:** Android *und* iOS.
- **Kontakt:** `ausgetrunken@markono.dev`.
