# KälteFlow – Frontend SDK

Hinweise für Agents, die im Frontend SDK arbeiten.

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
