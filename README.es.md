# ara1961 · Japanese Home Cooking Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Un cuaderno en caja bentô para dashi, arroz y platos caseros japoneses.**

## Qué hace

Elige un plato casero (sopa de miso, oyakodon, nikujaga, tonkatsu, arroz con curry, tamagoyaki), porciones y tipo de dashi, y obtén arroz y su agua de cocción, dashi, salsa de soja, mirin, azúcar, miso, proteína y verduras, además del tiempo de preparación y las notas clásicas de técnica del plato.

La interfaz web es totalmente trilingüe (inglés por defecto, portugués y español en el selector, preferencia guardada en localStorage).

## Demo (determinista, sin conexión)

```bash
./bin/ara1961 demo
./bin/ara1961 bento exemplo/bento.json
```

```json
{
  "dish": "oyakodon",
  "servings": 4,
  "rice_dry_g": 300,
  "rice_water_ml": 375,
  "dashi_ml": 480,
  "soy_ml": 72,
  "mirin_ml": 72,
  "sugar_g": 24,
  "miso_g": 0,
  "protein_g": 360,
  "vegetables_g": 200,
  "cook_min": 25,
  "warnings": [
    "egg_gentle",
    "dashi_no_boil"
  ]
}
```

![Captura de la interfaz](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1961 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1961 serve        # http://127.0.0.1:19610
./bin/ara1961 --version
make check
```

## API

API JSON local en el mismo puerto (`127.0.0.1:19610`):

| Route | Description |
|---|---|
| `GET /` | Trilingual web UI (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1961","porta":19610}` |
| `GET /api/demo` | Deterministic demo result |
| `POST /api/bento` | Main command with a JSON body like `exemplo/bento.json` |

## Pruebas

Comprobación completa (pruebas, diff del gráfico, demo y comando de ejemplo) en una copia limpia:

```bash
make check
```

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1`, sin telemetría, sin CDN y sin llamadas de red externas. Cero dependencias — solo biblioteca estándar.

## Límites honestos

Límites honestos: cantidades caseras de partida; las variedades de arroz y la fuerza del dashi varían, así que ajusta agua y sazón a tu olla y paladar.

## Licencia

MIT — ver [LICENSE](LICENSE).
