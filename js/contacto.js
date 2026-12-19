import { cargarConsultas, guardarConsultas } from './almacenamiento.js';
import { escaparHTML, inicializarComun } from './comun.js';
import { SUCURSALES_BON } from './datos.js';

window.__bonComunManual = true;
inicializarComun();

const MOTIVOS_CONSULTA = [
  'Consulta sobre sabores o alérgenos',
  'Cotización para eventos y cumpleaños',
  'Estado de pedido o envío',
  'Sugerencia o comentario de servicio',
];

const contenedor = document.getElementById('contenido-contacto');
let errores = [];
let ticketConfirmado = null;

function renderContacto() {
  if (!contenedor) return;
  const consultas = cargarConsultas();

  contenedor.innerHTML = `
    <div class="space-y-2 border-b border-zinc-200 pb-6">
      <p class="text-xs font-semibold uppercase tracking-wider text-[#C8102E]">Atención al usuario</p>
      <h1 class="font-display text-3xl sm:text-4xl font-bold text-zinc-900">
        Contacto y Sucursales Helados Bon
      </h1>
      <p class="text-sm sm:text-base text-zinc-600 max-w-2xl">
        Comunícate con nuestro equipo de servicio al cliente para resolver dudas sobre
        productos, coordinar eventos o ubicar la heladería más cercana.
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div class="lg:col-span-5 space-y-6">
        <div class="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
          <h2 class="font-display text-xl font-bold text-zinc-900">Canales directos</h2>
          <div class="space-y-3 text-sm text-zinc-700">
            <div>
              <p class="font-semibold text-zinc-900">Línea de atención</p>
              <p class="tabular-nums text-zinc-600">(809) 555-0142</p>
            </div>
            <div>
              <p class="font-semibold text-zinc-900">Correo electrónico</p>
              <p class="text-zinc-600">servicio@heladosbon.do</p>
            </div>
          </div>
        </div>

        <div class="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
          <h2 class="font-display text-xl font-bold text-zinc-900">Sucursales principales</h2>
          <ul class="divide-y divide-zinc-100">
            ${SUCURSALES_BON.map(
              (suc) => `
              <li class="py-3.5 first:pt-0 last:pb-0 space-y-1">
                <p class="text-sm font-semibold text-zinc-900">${escaparHTML(suc.nombre)}</p>
                <p class="text-xs text-zinc-600">${escaparHTML(suc.direccion)}</p>
                <p class="text-xs text-zinc-500">
                  ${escaparHTML(suc.horario)} · <span class="tabular-nums">${escaparHTML(suc.telefono)}</span>
                </p>
              </li>
            `
            ).join('')}
          </ul>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-8">
        <div class="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 class="font-display text-2xl font-bold text-zinc-900">Envíanos tu consulta</h2>
            <p class="text-xs text-zinc-500 mt-1">
              Los campos marcados con <span class="text-[#C8102E]">*</span> son obligatorios.
            </p>
          </div>

          ${
            ticketConfirmado
              ? `<div role="status" class="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">
                  <p class="font-semibold">
                    Consulta registrada correctamente · Ticket <span class="tabular-nums">#${escaparHTML(ticketConfirmado)}</span>
                  </p>
                  <p class="text-xs text-emerald-800 mt-0.5">
                    Nuestro equipo responderá a tu correo en un plazo máximo de 24 horas laborables.
                  </p>
                </div>`
              : ''
          }

          <form id="form-contacto" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="contacto-nombre" class="block text-xs font-semibold text-zinc-700 mb-1">
                  Nombre completo <span class="text-[#C8102E]">*</span>
                </label>
                <input id="contacto-nombre" type="text" required placeholder="Ej. María Gómez" class="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none" />
              </div>
              <div>
                <label for="contacto-correo" class="block text-xs font-semibold text-zinc-700 mb-1">
                  Correo electrónico <span class="text-[#C8102E]">*</span>
                </label>
                <input id="contacto-correo" type="email" required placeholder="maria@correo.com" class="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="contacto-motivo" class="block text-xs font-semibold text-zinc-700 mb-1">
                  Motivo de consulta <span class="text-[#C8102E]">*</span>
                </label>
                <select id="contacto-motivo" class="w-full px-3 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none">
                  ${MOTIVOS_CONSULTA.map((m) => `<option value="${escaparHTML(m)}">${escaparHTML(m)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label for="contacto-sucursal" class="block text-xs font-semibold text-zinc-700 mb-1">
                  Sucursal relacionada
                </label>
                <select id="contacto-sucursal" class="w-full px-3 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none">
                  ${SUCURSALES_BON.map((suc) => `<option value="${escaparHTML(suc.nombre)}">${escaparHTML(suc.nombre)}</option>`).join('')}
                </select>
              </div>
            </div>

            <div>
              <label for="contacto-mensaje" class="block text-xs font-semibold text-zinc-700 mb-1">
                Mensaje o detalle <span class="text-[#C8102E]">*</span>
              </label>
              <textarea id="contacto-mensaje" required rows="4" placeholder="Cuéntanos cómo podemos ayudarte (mínimo 10 caracteres)..." class="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none resize-y"></textarea>
            </div>

            ${
              errores.length > 0
                ? `<div role="alert" class="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 space-y-1">
                    ${errores.map((err) => `<p>${escaparHTML(err)}</p>`).join('')}
                  </div>`
                : ''
            }

            <button type="submit" class="w-full sm:w-auto px-6 py-3 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer">
              Enviar consulta
            </button>
          </form>
        </div>

        ${
          consultas.length > 0
            ? `<div class="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
                <h2 class="font-display text-lg font-bold text-zinc-900">Consultas enviadas recientemente</h2>
                <ul class="divide-y divide-zinc-100">
                  ${consultas
                    .map(
                      (c) => `
                    <li class="py-3 first:pt-0 last:pb-0 space-y-1">
                      <div class="flex items-center justify-between gap-2 text-xs">
                        <span class="font-semibold text-zinc-900 tabular-nums">#${escaparHTML(c.idTicket)} · ${escaparHTML(c.motivo)}</span>
                        <span class="text-zinc-500 tabular-nums">${escaparHTML(c.fecha)}</span>
                      </div>
                      <p class="text-xs text-zinc-600">${escaparHTML(c.mensaje)}</p>
                    </li>
                  `
                    )
                    .join('')}
                </ul>
              </div>`
            : ''
        }
      </div>
    </div>
  `;

  contenedor.querySelector('#form-contacto')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = (contenedor.querySelector('#contacto-nombre')?.value || '').trim();
    const correo = (contenedor.querySelector('#contacto-correo')?.value || '').trim();
    const motivo = contenedor.querySelector('#contacto-motivo')?.value || MOTIVOS_CONSULTA[0];
    const sucursal = contenedor.querySelector('#contacto-sucursal')?.value || SUCURSALES_BON[0].nombre;
    const mensaje = (contenedor.querySelector('#contacto-mensaje')?.value || '').trim();

    const listaErrores = [];
    if (nombre.length < 2) listaErrores.push('Por favor ingresa tu nombre completo.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      listaErrores.push('Ingresa un correo electrónico válido.');
    }
    if (mensaje.length < 10) {
      listaErrores.push('Escribe un mensaje de al menos 10 caracteres.');
    }

    if (listaErrores.length > 0) {
      errores = listaErrores;
      ticketConfirmado = null;
      renderContacto();
      return;
    }

    errores = [];
    const idTicket = `ATN-${Math.floor(1000 + Math.random() * 9000)}`;
    const nueva = {
      idTicket,
      fecha: new Date().toLocaleDateString('es-DO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      nombre,
      correo,
      motivo,
      sucursal,
      mensaje,
    };
    guardarConsultas([nueva, ...consultas]);
    ticketConfirmado = idTicket;
    renderContacto();
  });
}

renderContacto();
