# js-lab didattico

Piccolo laboratorio personale su pattern e tecniche backend in **JavaScript** con una versione parallela in **TypeScript**.

## Obiettivi di questa versione

Questa copia del repo è stata resa più didattica in due modi:

1. **Commenti molto esplicativi** nei sorgenti JavaScript, con attenzione speciale ai passaggi più tipici di JS.
2. **Versione parallela `.ts`** per i file di implementazione principali, così puoi confrontare JS e TS affiancati.

## Contenuto attuale

- Chain of Responsibility / middleware pipeline
- Decorator
- Strategy
- Observer
- Factory Method
- Adapter
- Simple Factory
- Template Method

## File principali del core middleware

- `index.js` / `index.ts` — demo sincrona
- `index-async.js` / `index-async.ts` — demo asincrona
- `index-async.monolith.js` / `index-async.monolith.ts` — versione monolitica per studio
- `app.js` / `app.ts` — motore della pipeline middleware
- `createApp.js` / `createApp.ts` — composizione dell'app
- `response.js` / `response.ts` — oggetto response minimale
- `middlewares/` — middleware normali
- `error-middlewares/` — middleware di errore
- `utils/` — utility condivise

## Laboratori dei pattern

Ogni lab ha una demo eseguibile e sorgenti commentati:

- `labs/decorator/`
- `labs/strategy/`
- `labs/observer/`
- `labs/factory-method/`
- `labs/adapter/`
- `labs/simple-factory/`
- `labs/template-method/`

## Test

I test restano in JavaScript per poter essere eseguiti subito con il test runner built-in di Node.

Esegui tutto con:

`npm test`

## Versione TypeScript

I file `.ts` sono pensati soprattutto per confronto didattico.

Se vuoi fare un controllo tipi locale, dopo avere installato le dipendenze puoi usare:

`npx tsc --noEmit`

## Riassunto brutale dei pattern

- **CoR** = se non lo gestisco io, lo passo avanti
- **Decorator** = aggiungo comportamento attorno a un oggetto
- **Strategy** = cambio algoritmo mantenendo la stessa interfaccia d'uso
- **Observer** = uno pubblica, gli iscritti ricevono
- **Factory Method** = delego la creazione a creator concreti
- **Adapter** = traduco un'interfaccia in un'altra compatibile
- **Simple Factory** = passami un tipo e ti costruisco l'oggetto giusto
- **Template Method** = la ricetta resta fissa, cambio solo alcuni passaggi
