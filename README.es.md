# ARA 1301 · Guía de Historia Local

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="190" alt="ARA 1301 logo">

> Historias y rutas a pie por el pasado de tu ciudad.

Parte de la familia ARA (13xx · Cultura, Memoria y Futuro). ARA 1301 · Guia de História Local — conta histórias e roteiros de história local (família ARA 13xx)

## Qué hace

Ordena paradas históricas en una ruta a pie (vecino más cercano), suma visita + caminata, mide el arco cronológico y la diversidad de temas y puntúa cómo la ruta cuenta una historia — señalando historias faltantes, nombres duplicados y días demasiado largos.

La interfaz (oscura, única de este agente):

![print](assets/print.png)

## Demo (sin conexión, ficticia, determinista)

```console
$ ./bin/ara1301 demo
{
  "town": "Vila Aurora (fictional)",
  "stops": 6,
  "order": [
    "Riverside Chapel",
    "Market Square",
    "Town Library",
    "Old Mill",
    "Workers' Row",
    "Rail Station"
  ],
  "chronological": [
    "Riverside Chapel",
    "Old Mill",
    "Market Square",
    "Rail Station",
    "Workers' Row",
    "Town Library"
  ],
  "legs": [
    {
      "from": "Riverside Chapel",
      "to": "Market Square",
      "km": 0.12,
      "walkMinutes": 1
    },
    {
      "from": "Market Square",
      "to": "Town Library",
      "km": 0.14,
      "walkMinutes": 2
    },
    {
      "from": "Town Library",
      "to": "Old Mill",
      "km": 0.4,
      "walkMinutes": 5
    },
    {
      "from": "Old Mill",
      "to": "Workers' Row",
      "km": 0.17,
      "walkMinutes": 2
    },
    {
      "from": "Workers' Row",
      "to": "Rail Station",
      "km": 0.22,
      "walkMinutes": 3
    }
  ],
  "itinerary": [
    {
      "step": 1,
      "name": "Riverside Chapel",
      "year": 1748,
      "theme": "faith",
      "visitMinutes": 35,
      "arriveAfterMinutes": 0,
      "story": "Ferry chapel built by river families."
    },
    {
      "step": 2,
      "name": "Market Square",
      "year": 1910,
      "theme": "trade",
      "visitMinutes": 40,
      "arriveAfterMinutes": 36,
      "story": "Saturday market under the fig trees."
    },
    {
      "step": 3,
      "name": "Town Library",
      "year": 1962,
      "theme": "memory",
      "visitMinutes": 30,
      "arriveAfterMinutes": 78,
      "story": "Built from a schoolteacher's book collection."
    },
    {
      "step": 4,
      "name": "Old Mill",
      "year": 1892,
      "theme": "work",
      "visitMinutes": 45,
      "arriveAfterMinutes": 113,
      "story": "Steam mill that employed half the town."
    },
    {
      "step": 5,
      "name": "Workers' Row",
      "year": 1935,
      "theme": "work",
      "visitMinutes": 25,
      "arriveAfterMinutes": 160,
      "story": "Mill houses, each painted a different colour."
    },
    {
      "step": 6,
      "name": "Rail Station",
      "year": 1927,
      "theme": "transport",
      "visitMinutes": 30,
      "arriveAfterMinutes": 188,
      "story": "Coffee trains left from platform two."
    }
  ],
  "visitMinutes": 205,
  "walkMinutes": 13,
  "totalMinutes": 218,
  "distanceKm": 1.05,
  "spanYears": 214,
  "oldest": 1748,
  "newest": 1962,
  "themes": [
    "faith",
    "memory",
    "trade",
    "transport",
    "work"
  ],
  "eras": {
    "before-1800": 1,
    "1800s": 1,
    "1900s": 4,
    "2000s": 0
  },
  "storyCoveragePct": 100,
  "yearReversals": 2,
  "narrativeScore": 94,
  "warnings": [
    "check-accessibility: Rail Station"
  ]
}
```

Gráfico generado por la propia herramienta (comando `grafico`, determinista byte a byte):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

Solo necesita la toolchain estándar indicada en el Makefile. Después:

```console
make check
./bin/ara1301 demo
./bin/ara1301 plan exemplo/paradas.json
./bin/ara1301 serve   # http://127.0.0.1:13010
```

Node.js 22+ (type stripping), zero npm dependencies.

## API local

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | Salud del servicio → `{"ok":true,"agente":"ara1301","porta":13010}` |
| `GET /api/demo` | Entrada + resultado de la demo |
| `POST /api/plan` | Ejecuta el análisis principal con tu JSON |

## Pruebas

```console
node --test tests/*.test.ts
```

Cubre el núcleo, la página trilingüe (mismas claves i18n en EN/PT/ES, selector, preferencia guardada, inglés por defecto) y estos tres README.

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1:13010`, usa solo la biblioteca estándar (cero dependencias), sin cuenta, sin telemetría, sin red externa, sin CDN. Tus datos nunca salen de esta máquina.

## Límites honestos

Límites honestos: las distancias son estimaciones en línea recta entre las coordenadas que aportas, no rutas por calles. Fechas e historias valen lo que valen tus fuentes — verifícalas con archivos locales y vecinos antes de publicar una ruta. La ciudad de la demo es ficticia.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
