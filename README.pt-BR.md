# ara1961 · Japanese Home Cooking Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Um caderno em caixa bentô para dashi, arroz e pratos caseiros japoneses.**

## O que faz

Escolha um prato caseiro (sopa de missô, oyakodon, nikujaga, tonkatsu, arroz com curry, tamagoyaki), porções e tipo de dashi, e receba arroz e sua água de cozimento, dashi, shoyu, mirin, açúcar, missô, proteína e vegetais, além do tempo de preparo e das notas clássicas de técnica do prato.

A interface web é totalmente trilíngue (inglês padrão, português e espanhol no seletor, preferência salva em localStorage).

## Demo (determinística, offline)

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

![Print da interface](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1961 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1961 serve        # http://127.0.0.1:19610
./bin/ara1961 --version
make check
```

## API

API JSON local na mesma porta (`127.0.0.1:19610`):

| Route | Description |
|---|---|
| `GET /` | Trilingual web UI (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1961","porta":19610}` |
| `GET /api/demo` | Deterministic demo result |
| `POST /api/bento` | Main command with a JSON body like `exemplo/bento.json` |

## Testes

Checagem completa (testes, diff do gráfico, demo e comando de exemplo) numa cópia limpa:

```bash
make check
```

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1`, sem telemetria, sem CDN e sem chamadas de rede externas. Zero dependências — só biblioteca padrão.

## Limites honestos

Limites honestos: quantidades caseiras de partida; variedades de arroz e força do dashi variam, então ajuste água e tempero à sua panela e ao paladar.

## Licença

MIT — veja [LICENSE](LICENSE).
