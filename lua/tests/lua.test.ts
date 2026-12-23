import { expect, mock, test } from 'claude-code/testing'

const BANDA = {
  plugin: 'lua', component: 'AbovePrompt', requestId: 'lua', surface: 'terminal',
  viewport: { columns: 120, rows: 50 },
  props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 20, bodyColumns: 115, scroll: { offset: 0, bodyRows: 20 }, view: {} },
} as const

async function preparar($, on, inicial = {}, tool = () => ({ result: 'ok' })) {
  const clock = mock.clock(on)
  const guardado = new Map(Object.entries(inicial))
  on('store.get', ($, e) => ({ value: guardado.get(e.key) }))
  on('store.set', ($, e) => { guardado.set(e.key, e.value); return { value: undefined } })
  on('command.register', () => ({ value: undefined }))
  on('session.start', () => ({ cwd: '/w' }))
  on('turn.start', ($, e) => ({ turnId: e.turnId }))
  on('turn.complete', () => ({ text: '' }))
  on('tool.call', tool)
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/w' })
  return { clock, guardado }
}
const lua = ($, args) => $.command.run({ command: 'lua', args })
async function ver($, props = {}) {
  const ui = await $.ui.mount({ ...BANDA, props: { ...BANDA.props, ...props } })
  return { dibujo: JSON.stringify(await ui.drawn()), dice: async (t) => (await ui.find({ type: 'Text', text: t })) !== undefined }
}

test('se dibuja sin nombre', async ($, on) => {
  await preparar($, on)
  const v = await ver($)
  expect(await v.dice(/█/)).toBe(true)
  expect(await v.dice('Lúa')).toBe(false)
})

test('el tamaño se guarda y cambia el dibujo', async ($, on) => {
  const { guardado } = await preparar($, on)
  const antes = (await ver($)).dibujo
  await lua($, 'mini')
  expect(guardado.get('ajustes').tamano).toBe('mini')
  expect((await ver($)).dibujo === antes).toBe(false)
})

test('cat la vuelve loca aunque acabe de hablar, y la frase caduca', async ($, on) => {
  const { clock } = await preparar($, on)
  await $.tool.call({ tool: 'Read', file_path: 'a' })
  await $.tool.call({ tool: 'Bash', command: 'ls | cat' })
  expect(await (await ver($)).dice(/CAT/)).toBe(true)
  await clock.advance(8500)
  expect(await (await ver($)).dice(/CAT/)).toBe(false)
})

test('concat no es un gato', async ($, on) => {
  await preparar($, on)
  await $.tool.call({ tool: 'Bash', command: 'concat x' })
  expect(await (await ver($)).dice(/CAT/)).toBe(false)
})

test('un fallo baja las orejas y luego se recupera', async ($, on) => {
  const { clock } = await preparar($, on, {}, () => ({ result: 'x', isError: true }))
  const antes = (await ver($)).dibujo
  await $.tool.call({ tool: 'Bash', command: 'npm test' })
  const v = await ver($)
  expect(v.dibujo === antes).toBe(false)
  expect(await v.dice(/gato|tocado|romperse|llegué/)).toBe(true)
  await clock.advance(6250)
  const luego = (await ver($)).dibujo
  await clock.advance(250)
  const luego2 = (await ver($)).dibujo
  expect(luego === antes || luego2 === antes).toBe(true)
})

test('tests correctos la alegran', async ($, on) => {
  await preparar($, on)
  await $.tool.call({ tool: 'PowerShell', command: 'npm test' })
  expect(await (await ver($)).dice(/Cazado|Verde|paseo|verde|vigilado/)).toBe(true)
})

test('sueña con la playa a los 5 minutos', async ($, on) => {
  const { clock } = await preparar($, on)
  await clock.advance(299000)
  expect(await (await ver($)).dice(/playa|olas/)).toBe(false)
  await clock.advance(1500)
  expect(await (await ver($)).dice(/playa|olas/)).toBe(true)
})

test('turno largo', async ($, on) => {
  const { clock } = await preparar($, on)
  await $.turn.start({ turnId: 't' })
  await clock.advance(60500)
  expect(await (await ver($)).dice(/Vigilo|Falta|tumbo/)).toBe(true)
})

test('en silencio no habla', async ($, on) => {
  await preparar($, on)
  await lua($, 'silencio')
  await $.tool.call({ tool: 'Bash', command: 'cat x' })
  await lua($, 'acariciar')
  expect(await (await ver($)).dice(/CAT|oreja/)).toBe(false)
})

test('saluda con su frase al abrir la sesión', async ($, on) => {
  await preparar($, on)
  expect(await (await ver($)).dice('Ojalá vivir al lado de la playa...')).toBe(true)
})

test('en pantalla completa flota y la banda queda libre', async ($, on) => {
  await preparar($, on)
  const ui = await $.ui.mount({
    plugin: 'lua', component: 'BesidePrompt', requestId: 'lua', surface: 'terminal',
    viewport: { columns: 120, rows: 50, isFullscreen: true },
    props: { maxColumns: 40, floatRows: 8, floatColumns: 120, isWorking: false, view: {} },
  })
  expect(await ui.find({ type: 'Text', text: /█/ })).toBeDefined()
  expect(await (await ver($)).dice(/█/)).toBe(false)
})

test('en la capa de fondo sale entera', async ($, on) => {
  await preparar($, on)
  const ui = await $.ui.mount({
    plugin: 'lua', component: 'Underlay', requestId: 'site:underlay', surface: 'terminal',
    viewport: { columns: 230, rows: 57, isFullscreen: true },
    props: { columns: 230, rows: 57, isWorking: false, view: {} },
  })
  expect(await ui.find({ type: 'Text', text: /█/ })).toBeDefined()
  expect((await lua($, 'estado')).text).toMatch(/completo, 16 filas/)
})
