# Adventskalender Normalverteilung (Mathematik Q13)

Statische Übungsseite mit 24 Türchen in 4 Kapiteln (je 2 × Basis/AFB I, 2 × Fortgeschritten/AFB II, 2 × Experte/AFB III):

| Kapitel | Thema (Arbeitsblatt) | Türchen |
|---|---|---|
| 1 | Stetige und diskrete Zufallsgrößen (AB 12) | 1–6 |
| 2 | Die Gauß'sche Glockenfunktion (AB 13) | 7–12 |
| 3 | Die Normalverteilung (AB 14) | 13–18 |
| 4 | Die Sigma-Regeln (AB 14 Sigma-Regeln) | 19–24 |

Funktionen: alle Türchen jederzeit offen, Tipps schrittweise, Eingabe als Zahl (Komma/Punkt, Prozent, Bruch) oder Auswahl,
ausführliche Lösung (nach dem ersten Lösungsversuch), wechselnde Belohnungen (Konfetti, Weihnachtsmotive für die Sammlung,
Mathewitze, „Wusstest du?“, Schneegestöber) plus je ein Buchstabe für das Lösungswort, PDF-Download (einzeln oder alle
bearbeiteten Türchen). Der Fortschritt wird im Browser (localStorage) gespeichert.

## Veröffentlichung
Die Seite läuft über GitHub Pages direkt aus dem Branch `main` (Ordner `/`). Jede Änderung, die nach `main` gepusht wird, ist nach etwa einer Minute online.

Alles ist lokal enthalten (KaTeX, html2pdf.js, canvas-confetti in `vendor/`), es werden keine externen Dienste geladen.

## Aufgaben anpassen
Alle Aufgaben stehen in `js/tasks.js`. Mathe wird mit `\( … \)` bzw. `\[ … \]` (KaTeX) geschrieben.
Zahlenaufgaben haben `ans` (Lösung) und `tol` (erlaubte Abweichung).
Lehrkräfte-Tipp: `index.html?tuer=7` öffnet direkt Türchen 7.

## Geprüfte Lösungswerte
Alle 57 Zahlenlösungen wurden mit SciPy unabhängig nachgerechnet (Normal-/Binomialverteilung, numerische Integration).
Bei Sigma-Regel-Aufgaben werden sowohl die gerundeten Regelwerte (68,3 % / 95,4 % / 99,7 %) als auch die genauen WTR-Werte akzeptiert.

Lizenzen der Bibliotheken: KaTeX (MIT), html2pdf.js (MIT), canvas-confetti (ISC).
