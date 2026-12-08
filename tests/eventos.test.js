import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { listarEventosDelOrganizador, crearEvento, actualizarEvento, eliminarEvento, obtenerEventoPorId } from '../src/services/eventosService.js';
import { fechaValida, validarEvento } from '../src/utils/validacionesEvento.js';

const originalFetch = globalThis.fetch;
const originalStorage = globalThis.localStorage;
const datos = { titulo: ' Feria ', descripcion: 'Prueba de integración', fecha: '2099-12-20', lugar: ' Aula ', cupo: '5' };
function simular(respuesta, estado = 200) {
  const llamadas = [];
  globalThis.localStorage = { getItem: () => 'token-de-prueba' };
  globalThis.fetch = async (url, opciones) => {
    llamadas.push({ url, ...opciones });
    return new Response(JSON.stringify(respuesta), { status: estado, headers: { 'Content-Type': 'application/json' } });
  };
  return llamadas;
}
afterEach(() => { globalThis.fetch = originalFetch; if (originalStorage === undefined) delete globalThis.localStorage; else globalThis.localStorage = originalStorage; });
test('organizador usa la API real y filtra sus propios eventos', async () => {
  const llamadas = simular({ eventos: [{ id: 1, id_organizador: 2 }, { id: 2, id_organizador: 3 }] });
  assert.deepEqual(await listarEventosDelOrganizador(2), [{ id: 1, id_organizador: 2 }]);
  assert.match(llamadas[0].url, /\/api\/eventos$/);
  assert.equal(llamadas[0].headers.Authorization, 'Bearer token-de-prueba');
});
test('crear envía POST con cupo numérico y sin dueño manipulable', async () => {
  const llamadas = simular({ evento: { id: 10 } }, 201);
  assert.deepEqual(await crearEvento({ ...datos, id_organizador: 999 }), { id: 10 });
  assert.equal(llamadas[0].method, 'POST');
  assert.deepEqual(JSON.parse(llamadas[0].body), { ...datos, titulo: 'Feria', lugar: 'Aula', cupo: 5 });
});
test('editar utiliza PUT al identificador real', async () => {
  const llamadas = simular({ evento: { id: 10 } });
  await actualizarEvento(10, datos);
  assert.match(llamadas[0].url, /\/eventos\/10$/);
  assert.equal(llamadas[0].method, 'PUT');
});
test('eliminar utiliza DELETE', async () => {
  const llamadas = simular({ mensaje: 'Evento eliminado' });
  await eliminarEvento(10);
  assert.match(llamadas[0].url, /\/eventos\/10$/);
  assert.equal(llamadas[0].method, 'DELETE');
});
test('un 403 del servidor no se oculta', async () => {
  simular({ error: 'No tienes permiso' }, 403);
  await assert.rejects(obtenerEventoPorId(9), (e) => e.estado === 403 && e.message === 'No tienes permiso');
});
test('fechas reales y cupos válidos', () => {
  assert.equal(fechaValida('2028-02-29'), true);
  assert.equal(fechaValida('2026-02-30'), false);
  assert.deepEqual(validarEvento(datos), {});
  assert.ok(validarEvento({ ...datos, cupo: '1' }, { inscritos: 2 }).cupo);
  assert.ok(validarEvento({ ...datos, cupo: '2147483648' }).cupo);
});
test('permite editar fecha pasada sin cambiarla, igual que el backend', () => {
  assert.ok(validarEvento({ ...datos, fecha: '2000-01-01' }).fecha);
  assert.deepEqual(validarEvento({ ...datos, fecha: '2000-01-01' }, { fechaOriginal: '2000-01-01' }), {});
});

test('envía metadatos del evento',async()=>{const llamadas=simular({evento:{id:10}},201);await crearEvento({...datos,hora:'14:30',categoria:'Tecnología',imagen_url:''});assert.equal(JSON.parse(llamadas[0].body).hora,'14:30');});

import { registroApi } from '../src/services/authService.js';
import { generarCsv } from '../src/utils/exportarCsv.js';
test('registro envía carrera y no confirmación', async()=>{ const llamadas=simular({},201);await registroApi({nombre:'Ana',email:'a@b.com',password:'123456',carrera:' Sistemas ',confirmar:'123456'});assert.deepEqual(JSON.parse(llamadas[0].body),{nombre:'Ana',correo:'a@b.com',contrasena:'123456',carrera:'Sistemas'}); });
test('CSV escapa fórmulas y comillas',()=>{const csv=generarCsv([{nombre:'=1+1',correo:'x"y',carrera:'Sistemas',asistio:true}]);assert.ok(csv.includes("'=1+1"));assert.ok(csv.includes('x""y'));});
