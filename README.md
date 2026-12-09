# TaskFlow

Kanban-Taskmanager mit Drag & Drop, Kalender und Kontaktverwaltung, gebaut mit Next.js, React, TypeScript und Firebase.

**Live-Demo:** [task-flow-virid-three.vercel.app](https://task-flow-virid-three.vercel.app)

Zum Ausprobieren ist keine Registrierung nötig: Auf der Login-Seite **„Als Gast fortfahren“** wählen. Das Gastkonto startet mit Beispieldaten.

> TaskFlow ist ein privates, nicht-kommerzielles Lern- und Portfolio-Projekt. Bitte gib in der Demo nur Testdaten ein.

![Kanban-Board von TaskFlow](docs/screenshots/board.png)

## Funktionen

- **Kanban-Board** mit den Spalten To Do, In Progress und Done. Tasks lassen sich per Drag & Drop verschieben und sortieren.
- **Mehrere Boards** für registrierte Nutzer: anlegen, umbenennen, löschen und wechseln
- **Tasks** mit Beschreibung, Priorität, Kategorie, Fälligkeitsdatum, Unteraufgaben, Wiederholung (täglich, wöchentlich, monatlich) und zugewiesenen Kontakten
- **Eigene Kategorien** mit Farbe: anlegen, umbenennen und löschen (betroffene Tasks werden automatisch angepasst)
- **Kommentare und Aktivitätsverlauf** für jeden Task
- **Suche und Filter** nach Priorität, Kategorie und Kontakt
- **Mehrfachauswahl** zum gemeinsamen Löschen sowie ein **Papierkorb** mit Wiederherstellen
- **Kalender** mit Monatsansicht: Tasks per Drag & Drop auf einen anderen Tag legen oder Tasks ohne Datum einplanen
- **Dashboard** mit Statusübersicht, Prioritäten und bald fälligen Tasks, auf Wunsch mit Browser-Benachrichtigungen
- **Kontakte** mit Übersicht der zugewiesenen Tasks
- **Hell- und Dunkelmodus** sowie wählbare Akzentfarbe
- **Konten:** Registrierung, Login, Passwort zurücksetzen und Gast-Zugang mit Beispieldaten
- **Konto löschen** samt aller Daten
- **Responsive** für Smartphone, Tablet und Desktop

## Screenshots

| Dashboard im Dunkelmodus | Kalender |
| :---: | :---: |
| ![Dashboard im Dunkelmodus](docs/screenshots/dashboard-dark.png) | ![Kalender](docs/screenshots/calendar.png) |

| Smartphone: Dashboard | Smartphone: Board |
| :---: | :---: |
| <img src="docs/screenshots/mobile-dashboard.png" alt="Dashboard auf dem Smartphone" width="260"> | <img src="docs/screenshots/mobile-board.png" alt="Board auf dem Smartphone" width="260"> |

## Tech-Stack

| Bereich | Technologie |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui (Radix UI), lucide-react |
| Backend | Firebase Authentication (E-Mail/Passwort und anonym), Firebase Realtime Database |
| Drag & Drop | @hello-pangea/dnd |
| Theme | next-themes |
| Hosting | Vercel |

## Sicherheit

- Die Daten liegen pro Nutzer getrennt in der Realtime Database. Die Database Rules erlauben Lesen und Schreiben nur, wenn `auth.uid` zur jeweiligen Nutzer-ID passt.
- Die Firebase-Konfiguration kommt aus Umgebungsvariablen. Im Repository liegen keine Zugangsdaten.

## Lokal starten

Voraussetzungen: Node.js 20.9 oder neuer und ein Firebase-Projekt mit Authentication (E-Mail/Passwort und Anonym aktiviert) und Realtime Database.

```bash
git clone https://github.com/DevChristian1208/TaskFlow.git
cd TaskFlow
npm install
```

Im Projektordner eine Datei `.env.local` mit den Werten aus der Firebase-Konsole anlegen:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Die URL der Realtime Database ist in `lib/firebase.js` eingetragen und muss bei einem eigenen Firebase-Projekt angepasst werden. Danach den Entwicklungsserver starten:

```bash
npm run dev
```

Die App läuft dann unter [http://localhost:3000](http://localhost:3000).

## Projektstruktur

```text
app/
  Login/, Register/, ResetPass/   Anmeldung, Registrierung, Passwort zurücksetzen
  Dashboard/                      Übersicht, Board, AddTask, Calendar, Contacts, Settings
  ImpressumundDatenschutz/        Impressum und Datenschutzerklärung
components/                       Wiederverwendbare UI-Komponenten
lib/                              Firebase-Setup, Auth- und Board-Context, Hilfsfunktionen
public/                           Logos und Bilder
```

## Lizenz

© 2026 Christian Seidel. Alle Rechte vorbehalten. Der Code ist zur Ansicht veröffentlicht, etwa im Rahmen von Bewerbungen.
