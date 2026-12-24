# KälteFlow – Frontend SDK

Hinweise für Agents, die im Frontend SDK arbeiten.

## Kein ausführbarer Programm-Code (wichtig)

`@kaelteflow/frontend-sdk` wird für Modul-Entwickler veröffentlicht. Hier steht **ausschließlich**, was die Schnittstelle beschreibt – **keine Funktion des Programms**.

Erlaubt:
- Interfaces und Typen.
- Dummies: `InjectionToken` + Interface eines Services (z. B. `PHOTO_CAPTURE_SERVICE`, `NAMEPLATE_SCANNER_SERVICE`), die Umsetzung stellt der Core bereit (`app.config.ts`).
- Reflection/Weiterleitung: Pipes, Guards und Komponenten, die nur an das per Token gelieferte Core-Objekt weiterreichen (z. B. `ImagePipe` → `IMAGE_PIPE`).

Nicht erlaubt:
- Logik, die etwas für das Programm berechnet, prüft, erkennt, entscheidet oder lädt (z. B. Validierung, Berechnungen, Erkennung von Texten, Termin- oder Besetzungslogik, Zuordnungen).
- Hilfsfunktionen „weil Backend und Frontend sie beide brauchen“.

Die Funktion gehört **ausschließlich in den Core** (`core/backend`, `core/frontend`) **oder in ein Modul**. Brauchen Backend und Frontend dieselbe Logik: jeweils im Core umsetzen (wie die Kältemitteldaten, siehe `core/CLAUDE.md`) oder nur im Backend prüfen und das Frontend die Meldung anzeigen lassen. Das Paket bietet dafür höchstens den Anschluss (Interface + Token/Registry), der Core registriert die Umsetzung beim Start.

## Code-Konventionen

Diese Regeln gelten für jeden neuen und jeden geänderten Code.

### Interfaces

- Interfaces beginnen **immer** mit einem großen `I`, danach folgt der Name in PascalCase.
  - Richtig: `ICustomer`, `IUserContact`, `ICustomerService`
  - Falsch: `Customer`, `CustomerInterface`, `customerService`

### Angular-Templates

- Das HTML einer Komponente steht **immer** in einer eigenen Datei `*.component.html` und wird mit `templateUrl` eingebunden.
- Kein Inline-`template` in der `.ts`-Datei.

### Keine DTOs

- In diesem Projekt werden **keine** DTOs definiert. DTOs gibt es nur im Backend (`backend-sdk`, `core/backend`, Backends der Module).
