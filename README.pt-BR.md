# ARA 1301 · Guia de História Local

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="190" alt="ARA 1301 logo">

> Histórias e roteiros a pé pelo passado da sua cidade.

Parte da família ARA (13xx · Cultura, Memória & Futuro). ARA 1301 · Guia de História Local — conta histórias e roteiros de história local (família ARA 13xx)

## O que faz

Ordena paradas históricas num roteiro a pé (vizinho mais próximo), soma visita + caminhada, mede o arco cronológico e a diversidade de temas e pontua como o roteiro conta uma história — apontando histórias faltantes, nomes duplicados e dias longos demais.

A interface (escura, única deste agente):

![print](assets/print.png)

## Demo (offline, fictícia, determinística)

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

Gráfico gerado pela própria ferramenta (comando `grafico`, determinístico byte a byte):

![grafico](assets/grafico.svg)

## Como rodar

Só precisa da toolchain padrão listada no Makefile. Depois:

```console
make check
./bin/ara1301 demo
./bin/ara1301 plan exemplo/paradas.json
./bin/ara1301 serve   # http://127.0.0.1:13010
```

Node.js 22+ (type stripping), zero npm dependencies.

## API local

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | Saúde do serviço → `{"ok":true,"agente":"ara1301","porta":13010}` |
| `GET /api/demo` | Entrada + resultado da demo |
| `POST /api/plan` | Executa a análise principal no seu JSON |

## Testes

```console
node --test tests/*.test.ts
```

Cobre o núcleo, a página trilíngue (mesmas chaves i18n em EN/PT/ES, seletor, preferência salva, inglês padrão) e estes três READMEs.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1:13010`, usa só a biblioteca padrão (zero dependências), sem conta, sem telemetria, sem rede externa, sem CDN. Seus dados nunca saem desta máquina.

## Limites honestos

Limites honestos: as distâncias são estimativas em linha reta entre as coordenadas que você fornece, não rotas por ruas. Datas e histórias valem o que valem suas fontes — confira com arquivos locais e moradores antes de publicar um roteiro. A cidade da demo é fictícia.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
