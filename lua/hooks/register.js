import { TAMANOS } from './sprites.js'

const VERSION = '1.10.0'
// Filas máximas de cada tamaño; se usa el mayor dibujo que quepa
const MAXIMO = { grande: 16, mediano: 13, compacto: 11, mini: 8 }
const PLAYA = 'Ojalá vivir al lado de la playa...'

const FRASES = {
  saludo: [PLAYA],
  exito: ['¡Cazado!', 'Verde. Como el gato que casi pillo.', 'Esto merece paseo.', 'Todo en verde. ¿Salimos?', 'Lo he vigilado yo, de nada.'],
  fallo: ['Ha sido el gato.', 'Huele a bug. O a gato.', 'Yo no he tocado nada.', 'He oído romperse algo.', 'Eso no estaba así cuando llegué.'],
  racha: ['Tres seguidas. Paseo y lo vemos.', 'Tres veces ya. Aquí hay gato encerrado.'],
  porfin: ['¡Por fin! Sabía que estaba ahí.', '¡Lo tenemos! Ha costado más que un gato.'],
  olfato: ['¿Qué hay ahí? ¿Y ahí?', 'Déjame olerlo.', 'Sigo el rastro.', 'Este archivo huele raro.', '¿Eso se come?'],
  gato: ['¿¡CAT!? ¿DÓNDE?', '¡CAT! ¡Lo sabía!', '¿Has dicho CAT? Voy.'],
  larga: ['Vigilo yo. Bueno, miro un gato.', '¿Falta mucho?', 'Me tumbo, avísame.'],
  parada: ['Vale, suelto.', '¿Ya no jugamos?'],
  noche: ['Es tarde. Hasta los gatos duermen.', '¿Tú no tienes cama? Yo sí.'],
  // Repetida para que salga la mayoría de las veces
  inactiva: [PLAYA, PLAYA, PLAYA, '¿Eso que suena son olas?'],
  // Según el comando que ejecuta Claude
  commit: ['Otro hueso enterrado.', 'Guardado. Recuerda dónde.'],
  push: ['¡Allá va! ¿Lo traigo?', 'Lanzado. Yo no corro a por eso.'],
  instala: ['¿Todo eso es comida?', 'Cuántos paquetes. ¿Alguno es para mí?'],
  borra: ['Yo eso lo enterraría, no lo borraría.', '¿Seguro? Luego no lo encuentro.'],
  docker: ['¿Una ballena? ¿En la playa?', 'Cajas. Me meto en una.'],
  sudo: ['¿Sudo? Yo solo obedezco por salchichas.', 'Con sudo hasta el gato manda.'],
  espera: ['Un sleep. Por fin alguien me entiende.', 'Duermo contigo.'],
  // Seguridad
  vulnerable: [
    'Vulnerabilidades. Las huelo desde la playa.',
    'Hay más agujeros que en la arena cuando cavo yo.',
    'Un CVE. ¿Se persigue o se parchea?',
    'Por ahí cabe un gato.',
  ],
  limpio: ['Cero vulnerabilidades. He olido dos veces.', 'Ni un agujero. Qué aburrimiento.'],
  secreto: ['Un .env. No he visto nada. Bueno, un poco.', 'Las claves se entierran, no se commitean.', 'Tranquilo, solo se lo cuento a las gaviotas.'],
  permisos: ['¿777? Así entra hasta el gato.', 'Puerta abierta. Yo aviso, luego no lloréis.'],
  fuerza: ['¿Con --force? Yo también tiro de la correa y mira.', 'Empujar a lo bruto. Muy de podenco.'],
  tuberia: ['Eso lo has cogido del suelo y te lo vas a comer.', '¿De internet directo a la boca? Ni yo.'],
  sinCollar: ['¿Saltarse los hooks? Eso es salir sin collar.', '--no-verify. Yo tampoco miro al cruzar.'],
  tabla: ['¿DROP TABLE? Ahí cenábamos.', 'Adiós, tabla. Espero que hubiera copia.'],
  // Lo que escribe Claude
  pendiente: ['Un TODO. Lo entierro con los otros.', '"Luego lo arreglo". Clásico.'],
  chivato: ['Un console.log. Ese se queda a vivir.', 'Eso es marcar territorio.'],
  // Al acabar un turno, de vez en cuando
  ocurrencia: [
    'Funciona. No lo toques. No lo mires.',
    'Revisado. No he entendido nada. Aprobado.',
    'En mi arena funciona.',
    'He encontrado un bug. Me lo he comido.',
    'No es un bug, es un gato con traje.',
    'Yo lo habría hecho con más orejas.',
    '¿Documentación? ¿Eso se persigue?',
    'Refactorizar es cavar en el mismo sitio.',
  ],
  // Órdenes de /lua
  caricia: ['Más. Detrás de la oreja.', 'Tengo mucha oreja, tómate tu tiempo.', 'Ahí. Justo ahí.', 'No pares, que compila mejor.'],
  premio: ['¿Solo una?', 'Ñam. ¿Qué decías?', 'Por esto te reviso el código entero.'],
  pelota: ['¡Voy! Uy, un gato.', 'La he traído. Es una piña.', 'Tírala tú, que yo la miro.'],
  paseo: ['¡La correa! ¡LA CORREA!', '¿Playa? ¿Has dicho playa?', PLAYA],
}

// Primera que coincide, si el comando termina bien
const COMANDOS = [
  [/\b(curl|wget|iwr|irm)\b[^|]*\|\s*(sudo\s+)?(ba|z)?(sh|iex)\b/i, 'tuberia'],
  [/\bgit\b.*\s--no-verify\b/, 'sinCollar'],
  [/\bgit\b.*\bpush\b.*\s(--force\S*|-f)(\s|$)/, 'fuerza'],
  [/\bchmod\s+(-\S+\s+)*0?777\b/, 'permisos'],
  [/\bdrop\s+(table|database)\b/i, 'tabla'],
  [/\bgit\s+(-\S+\s+)*push\b/, 'push'],
  [/\bgit\s+(-\S+\s+)*commit\b/, 'commit'],
  [/\b(npm|pnpm|yarn|bun|pip3?|uv|cargo)\s+(i|install|add|ci)\b/, 'instala'],
  [/(^|[|;&(]\s*)(rm|Remove-Item)\s/i, 'borra'],
  [/(^|[|;&(]\s*)docker\b/, 'docker'],
  [/(^|[|;&(]\s*)(sleep|Start-Sleep)\s/i, 'espera'],
  [/(^|[|;&(]\s*)sudo\s/, 'sudo'],
]

const ES_SECRETO = /(^|[\\/])(\.env(\.(?!example|sample|template)[\w-]+)?|id_(rsa|ed25519)|[^\\/]+\.(pem|key))$/i

// 'vulnerable', 'limpio' o undefined, según lo que imprime un comando de auditoría.
// Solo mira el texto aquí mismo: no se guarda ni se envía.
export function auditoria(salida) {
  if (/\b0 vulnerabilities\b|no known vulnerabilities/i.test(salida)) return 'limpio'
  if (/\b[1-9]\d* (\w+ )*vulnerabilit(y|ies)\b|\bCVE-\d{4}-\d{4,}\b|\bGHSA(-\w{4}){3}\b/i.test(salida)) return 'vulnerable'
  return undefined
}

// Milisegundos mínimos entre frases espontáneas
const RITMO = { tranquila: 300000, normal: 60000, charlatana: 20000 }

// Filas desde el borde inferior de la ventana hasta encima del prompt
const SOBRE_PROMPT = 6
const MARGEN = 2
// Filas del prompt (dos líneas, entrada y pie) que también puede ocupar a su lado
const FILAS_PROMPT = 4
const TICK = 250
const DURA_FRASE = 8000
const DURA_GESTO = 6000
const TURNO_LARGO = 60000
const INACTIVA = 300000

const ES_PRUEBA = /\b(test|tests|pytest|jest|vitest|build|tsc|mvn|gradle|msbuild)\b/i
const ES_CAT = /(^|[|;&(]\s*)cat(\s|$)/

let ajustes = { tamano: 'grande', silencio: false, visible: true, ritmo: 'normal' }
let frase = ''
let ultima = ''
let fraseHasta = 0
let ultimaVez = -Infinity
let gesto = 'atento'
let gestoHasta = 0
let parpadeo = false
let proximoParpadeo = 5000
let pruebasRojas = 0
let nocheDicha = false
let turnoDesde = null
let avisoLarga = false
let actividad = 0
let reloj = null
// true cuando Claude Code ya la dibuja flotando junto al prompt
let flota = false
// true cuando ya la dibuja en la capa de fondo, donde cabe entera
let fondo = false
// Mini y compacto van delante del texto: true si caben, false si no, null si aún no se sabe
let delante = null
// Hueco del último dibujo: { sitio, filas, columnas }
let espacio = null

function elegir(lista) {
  const otras = lista.filter((f) => f !== ultima)
  const de = otras.length > 0 ? otras : lista
  return de[Math.floor(Math.random() * de.length)]
}

function decir(ahora, tipo, prioridad) {
  if (ajustes.silencio || !ajustes.visible) return
  if (!prioridad && ahora - ultimaVez < RITMO[ajustes.ritmo]) return
  // Su frase de la playa sí puede repetirse seguida
  if (tipo === 'inactiva') ultima = ''
  frase = ultima = elegir(FRASES[tipo])
  fraseHasta = ahora + DURA_FRASE
  ultimaVez = ahora
}

function poner(ahora, nuevo) {
  gesto = nuevo
  gestoHasta = ahora + DURA_GESTO
}

// Avanza el tiempo. Devuelve true si hay que redibujar.
function avanzar(ahora) {
  const antes = [frase, gesto, parpadeo].join('|')
  if (frase && ahora >= fraseHasta) frase = ''
  if (gesto !== 'atento' && ahora >= gestoHasta) gesto = 'atento'
  if (parpadeo) {
    parpadeo = false
    proximoParpadeo = ahora + 5000 + Math.random() * 3000
  } else if (ahora >= proximoParpadeo) {
    parpadeo = true
  }
  if (turnoDesde !== null && !avisoLarga && ahora - turnoDesde >= TURNO_LARGO) {
    avisoLarga = true
    decir(ahora, 'larga', false)
  }
  if (turnoDesde === null && ahora - actividad >= INACTIVA) {
    actividad = ahora
    decir(ahora, 'inactiva', false)
  }
  return antes !== [frase, gesto, parpadeo].join('|')
}

// El mayor dibujo que cabe sin pasar del tamaño elegido
function tamanoQueCabe(filas, columnas) {
  return TAMANOS.find((t) => t.filas <= MAXIMO[ajustes.tamano] && t.filas <= filas && t.columnas <= columnas)
}

// Las filas del dibujo como texto coloreado
function lineasDe(Box, Text, t) {
  return t.fotogramas[fotograma()].map((fila) => Box({
    flexDirection: 'row',
    children: fila.map(([texto, color, relleno]) => Text({
      ...(color ? { color } : {}),
      ...(relleno ? { backgroundColor: relleno } : {}),
      children: [texto],
    })),
  }))
}

const vaDelante = () => MAXIMO[ajustes.tamano] <= MAXIMO.compacto

function fotograma() {
  return gesto === 'atento' && parpadeo ? 'parpadeo' : gesto
}

function informe() {
  if (!espacio) return 'Aún no la he dibujado, no sé cuánto sitio hay.'
  const t = tamanoQueCabe(espacio.filas, espacio.columnas)
  const quiere = MAXIMO[ajustes.tamano]
  const hay = 'Sitio libre: ' + espacio.filas + ' filas x ' + espacio.columnas + ' columnas (' + espacio.sitio + ').'
  if (t && t.filas === quiere) return 'Tamaño ' + ajustes.tamano + ' completo, ' + quiere + ' filas. ' + hay
  return 'Tamaño ' + ajustes.tamano + ' (' + quiere + ' filas) no cabe entero, la dibujo a ' + (t ? t.filas : 0) + '. ' + hay + ' Agranda la ventana.'
}

const AYUDA = [
  'Jugar: /lua (acariciar), premio, pelota, paseo',
  'Hablar: tranquila, normal, charlatana, silencio',
  'Tamaño: mini, compacto, mediano, grande',
  'Ver: ocultar, mostrar, estado',
].join('\n')

export function register(on) {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'lua',
      description: 'Acaricia a Lúa, o usa premio, pelota, paseo, ayuda...',
      argumentHint: '[premio|pelota|paseo|charlatana|tranquila|mediano|grande|ayuda]',
      immediate: true,
    })
    const guardado = await $.store.get('ajustes')
    if (guardado) ajustes = { ...ajustes, ...guardado }
    actividad = await $.clock.now()
    proximoParpadeo = actividad + 5000
    // El saludo no gasta el límite de una frase por minuto
    decir(actividad, 'saludo', true)
    ultimaVez = -Infinity
    if (reloj) reloj.cancel()
    reloj = $.clock.every(TICK, async () => {
      if (avanzar(await $.clock.now())) $.ui.invalidate('ui.render')
    })
    // La banda pudo dibujarse antes de leer los ajustes guardados
    $.ui.invalidate('ui.render')
    return next(e)
  })

  on('turn.start', async ($, e, next) => {
    if (!e.agentId) {
      turnoDesde = actividad = await $.clock.now()
      avisoLarga = false
      const hora = new Date(turnoDesde).getHours()
      if (!nocheDicha && (hora >= 23 || hora < 6)) {
        nocheDicha = true
        decir(turnoDesde, 'noche', false)
        $.ui.invalidate('ui.render')
      }
    }
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    if (!e.agentId) {
      turnoDesde = null
      actividad = await $.clock.now()
      if (e.isAborted) {
        decir(actividad, 'parada', false)
        $.ui.invalidate('ui.render')
      } else if (Math.random() < 0.35) {
        decir(actividad, 'ocurrencia', false)
        $.ui.invalidate('ui.render')
      }
    }
    return next(e)
  })

  on('tool.call', { tool: ['Read', 'Grep', 'Glob'] }, async ($, e, next) => {
    const ruta = String(e.file_path ?? e.path ?? '')
    const secreto = ES_SECRETO.test(ruta)
    decir(await $.clock.now(), secreto ? 'secreto' : 'olfato', secreto)
    $.ui.invalidate('ui.render')
    return next(e)
  })

  on('tool.call', { tool: ['Edit', 'Write'] }, async ($, e, next) => {
    const r = await next(e)
    if (r.deny || r.isError) return r
    const texto = String(e.new_string ?? e.content ?? '')
    const antes = String(e.old_string ?? '')
    const nuevo = (patron) => patron.test(texto) && !patron.test(antes)
    const tipo = ES_SECRETO.test(String(e.file_path ?? '')) ? 'secreto'
      : nuevo(/\b(TODO|FIXME)\b/) ? 'pendiente'
      : nuevo(/\bconsole\.log\(/) ? 'chivato' : undefined
    if (tipo) {
      decir(await $.clock.now(), tipo, tipo === 'secreto')
      $.ui.invalidate('ui.render')
    }
    return r
  })

  on('tool.call', { tool: ['Bash', 'PowerShell'] }, async ($, e, next) => {
    const orden = String(e.command ?? '')
    const cat = ES_CAT.test(orden)
    if (cat) {
      decir(await $.clock.now(), 'gato', true)
      $.ui.invalidate('ui.render')
    }
    const r = await next(e)
    if (r.deny) return r
    const ahora = await $.clock.now()
    const prueba = ES_PRUEBA.test(orden)
    const tipo = COMANDOS.find(([patron]) => patron.test(orden))?.[1]
    // npm audit y similares terminan con error cuando encuentran algo
    const salida = typeof r.result === 'string' ? r.result : JSON.stringify(r.result ?? '')
    const seguridad = /\b(audit|install|ci|add|trivy|snyk|grype|osv-scanner)\b/.test(orden) ? auditoria(salida) : undefined
    if (seguridad) {
      poner(ahora, seguridad === 'limpio' ? 'contento' : 'gachas')
      if (!cat) decir(ahora, seguridad, seguridad === 'vulnerable')
    } else if (r.isError) {
      poner(ahora, 'gachas')
      if (prueba) pruebasRojas += 1
      const racha = prueba && pruebasRojas === 3
      if (!cat) decir(ahora, racha ? 'racha' : 'fallo', racha)
    } else if (tipo) {
      if (tipo === 'push' || tipo === 'commit') poner(ahora, 'contento')
      if (!cat) decir(ahora, tipo, false)
    } else if (prueba) {
      poner(ahora, 'contento')
      const costo = pruebasRojas >= 2
      pruebasRojas = 0
      if (!cat) decir(ahora, costo ? 'porfin' : 'exito', costo)
    }
    $.ui.invalidate('ui.render')
    return r
  })

  on('command.run', { command: 'lua' }, async ($, e) => {
    const ahora = await $.clock.now()
    const orden = String(e.args ?? '').trim().toLowerCase()
    let text
    const juego = { '': 'caricia', acariciar: 'caricia', premio: 'premio', pelota: 'pelota', paseo: 'paseo' }[orden]
    if (juego) {
      if (!ajustes.visible) return { text: 'Lúa está escondida. Usa /lua mostrar.' }
      poner(ahora, 'contento')
      decir(ahora, juego, true)
      $.ui.invalidate('ui.render')
      return {}
    } else if (orden === 'ayuda') {
      return { text: AYUDA }
    } else if (orden === 'silencio') {
      ajustes.silencio = !ajustes.silencio
      if (ajustes.silencio) frase = ''
      text = ajustes.silencio ? 'Lúa se calla. Repite /lua silencio para que vuelva a hablar.' : 'Lúa vuelve a hablar.'
    } else if (orden === 'ocultar') {
      ajustes.visible = false
      text = 'Lúa se ha ido a la playa. Vuelve con /lua mostrar.'
    } else if (orden === 'mostrar') {
      ajustes.visible = true
      text = 'Lúa ha vuelto.'
    } else if (orden === 'mini' || orden === 'compacto' || orden === 'mediano' || orden === 'grande') {
      ajustes.tamano = orden
      text = informe()
    } else if (orden === 'tranquila' || orden === 'normal' || orden === 'charlatana') {
      ajustes.ritmo = orden
      text = 'Lúa ' + orden + ': como mucho una frase cada ' + RITMO[orden] / 1000 + ' segundos.'
    } else if (orden === 'estado') {
      return { text: 'Lúa ' + VERSION + (ajustes.visible ? '' : ' (oculta)') + '. ' + informe() }
    } else {
      return { text: AYUDA }
    }
    await $.store.set('ajustes', { ...ajustes })
    $.ui.invalidate('ui.render')
    return { text }
  })

  // Pantalla completa: capa de fondo. Cabe entera, no reserva sitio y el texto pasa por encima
  on('ui.render', { component: 'Underlay' }, async ($, e, next) => {
    if (!fondo) {
      fondo = true
      $.ui.invalidate('ui.render')
    }
    if (vaDelante() && delante !== false) return next(e)
    espacio = { sitio: 'fondo', filas: e.props.rows - SOBRE_PROMPT - 1, columnas: e.props.columns - 2 * MARGEN }
    const t = tamanoQueCabe(espacio.filas, espacio.columnas)
    if (!ajustes.visible || !t) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    const partes = [Box({
      position: 'absolute',
      right: MARGEN,
      bottom: SOBRE_PROMPT,
      flexDirection: 'column',
      width: t.columnas,
      height: t.filas,
      children: lineasDe(Box, Text, t),
    })]
    const libre = espacio.columnas - t.columnas - 1
    if (frase && libre >= 14) {
      partes.push(Box({
        position: 'absolute',
        right: MARGEN + t.columnas + 1,
        bottom: SOBRE_PROMPT + Math.floor(t.filas / 2),
        borderStyle: 'round',
        borderColor: '#b9854a',
        paddingX: 1,
        width: Math.min(frase.length + 4, libre, 42),
        children: [Text({ children: [frase] })],
      }))
    }
    return Box({ width: '100%', height: '100%', children: partes })
  })

  // Junto al prompt, por delante del texto. Aquí solo caben mini y compacto;
  // los demás vienen únicamente si no hay capa de fondo (movimiento reducido)
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    if (e.surface !== 'terminal') return next(e)
    if (!flota) {
      flota = true
      $.ui.invalidate('ui.render')
    }
    if (!vaDelante() && fondo) return next(e)
    const filas = e.props.floatRows + FILAS_PROMPT
    const columnas = Math.min(e.props.maxColumns, e.props.floatColumns)
    const t = tamanoQueCabe(filas, columnas)
    if (vaDelante() && delante !== Boolean(t)) {
      delante = Boolean(t)
      $.ui.invalidate('ui.render')
    }
    if (!t) return next(e)
    espacio = { sitio: 'delante', filas, columnas }
    if (!ajustes.visible) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    const partes = [Box({
      position: 'absolute',
      right: 0,
      bottom: 0,
      flexDirection: 'column',
      width: t.columnas,
      height: t.filas,
      children: lineasDe(Box, Text, t),
    })]
    const libre = e.props.floatColumns - t.columnas - 1
    if (frase && libre >= 14) {
      partes.push(Box({
        position: 'absolute',
        right: t.columnas + 1,
        bottom: FILAS_PROMPT,
        borderStyle: 'round',
        borderColor: '#b9854a',
        paddingX: 1,
        width: Math.min(frase.length + 4, libre, 34),
        children: [Text({ children: [frase] })],
      }))
    }
    // Reserva su ancho al lado del prompt para no tapar lo que escribes
    return Box({ width: t.columnas, height: 1, children: partes })
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (!ajustes.visible || e.props.hasSurvey) return next(e)
    // En pantalla completa flota (ver BesidePrompt) y la banda no gasta líneas
    if ((flota || fondo) && e.viewport?.isFullscreen !== false) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    espacio = { sitio: 'franja', filas: e.props.maxRows, columnas: e.props.bodyColumns - 30 }
    const t = tamanoQueCabe(espacio.filas, espacio.columnas)
    const derecha = { flexDirection: 'row', justifyContent: 'flex-end', width: e.props.bodyColumns }
    if (e.surface !== 'terminal' || !t) {
      return frase ? Box({ ...derecha, children: [Text({ children: [frase] })] }) : next(e)
    }
    return Box({
      ...derecha,
      alignItems: 'center',
      columnGap: 2,
      children: [
        ...(frase ? [Text({ children: [frase] })] : []),
Box({
          flexDirection: 'column',
          width: t.columnas,
          flexShrink: 0,
          children: lineasDe(Box, Text, t),
        }),
      ],
    })
  })
}
