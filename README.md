# cc-buddy-lua

Lúa es una podenca curiosa, cazadora de gatos y vecina de la playa que vive en la esquina de tu Claude Code. Está basada en una perra de verdad.

> Ojalá vivir al lado de la playa...

![Lúa en tamaño grande, mediano y compacto, con sus cuatro expresiones](docs/lua.png)

## Requisitos

- Claude Code 2.1.331 o posterior
- Modo de pantalla completa: `/tui fullscreen`

Sin pantalla completa también aparece, en una franja encima del prompt.

## Instalación

Desde GitHub:

```
claude plugin marketplace add Joboufra/cc-buddy-lua
claude plugin install lua@cc-buddy-lua
```

O copia la carpeta `lua` en `~/.claude/skills/`. Usa solo una de las dos formas para no cargarla dos veces. Después, abre una sesión nueva.

## Órdenes

| Orden | Qué hace |
|---|---|
| `/lua` | La acaricia |
| `/lua premio`, `pelota`, `paseo` | Juega con ella |
| `/lua tranquila`, `normal`, `charlatana` | Cada cuánto habla: 5 min, 1 min o 20 s |
| `/lua silencio` | La calla o le devuelve la voz |
| `/lua mini`, `compacto`, `mediano`, `grande` | Tamaño |
| `/lua ocultar`, `mostrar` | La esconde o la trae |
| `/lua estado`, `ayuda` | Versión y sitio disponible; lista de órdenes |

`mini` y `compacto` van por delante del texto. `mediano` y `grande` no caben ahí y van por detrás.

## A qué reacciona

Tests y builds, comandos que fallan, `git commit` y `git push`, instalaciones, auditorías de vulnerabilidades, archivos `.env`, `chmod 777`, `--no-verify`, `TODO` nuevos y, sobre todo, `cat`.

Son bromas, no un escáner de seguridad: no bloquea nada, y que esté callada no significa que todo esté bien.

## Privacidad

Las frases están escritas en el código: no llama a ningún modelo, no gasta tokens y no usa la red. Solo guarda sus ajustes (tamaño, ritmo, silencio y visibilidad).

## Desarrollo

- `lua/hooks/register.js`: comportamiento y frases
- `lua/hooks/sprites.js`: dibujos
- `npm test`: comprobaciones en Node, sin Claude Code
- `claude plugin validate ./lua`: validador oficial
