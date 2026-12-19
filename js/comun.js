import {
  agregarItemAlCarrito,
  cargarCarrito,
  cargarPedidos,
  cargarSesionActual,
  cargarUsuariosRegistrados,
  guardarCarrito,
  guardarPedidos,
  guardarSesionActual,
  guardarUsuariosRegistrados,
} from './almacenamiento.js';
import { SUCURSALES_BON } from './datos.js';

const UMBRAL_ENVIO_GRATIS = 800;
const COSTO_ENVIO = 120;

const ENLACES_NAV = [
  { id: 'inicio', etiqueta: 'Inicio', href: '/index.html' },
  { id: 'nosotros', etiqueta: 'Nosotros', href: '/html/nosotros.html' },
  { id: 'catalogo', etiqueta: 'Catálogo', href: '/html/catalogo.html' },
  { id: 'club-bon', etiqueta: 'Club Bon', href: '/html/club-bon.html' },
  { id: 'contacto', etiqueta: 'Contacto', href: '/html/contacto.html' },
];

export function escaparHTML(texto) {
  return String(texto ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderImagenResiliente(producto) {
  if (producto.imagenUrl) {
    return `
      <img
        src="${escaparHTML(producto.imagenUrl)}"
        alt="${escaparHTML(producto.nombre)}"
        referrerPolicy="no-referrer"
        class="w-full h-full object-cover"
      />
    `;
  }
  return `
    <div class="w-full h-full flex flex-col items-center justify-center p-6 select-none bg-zinc-100" role="img" aria-label="${escaparHTML(producto.nombre)}">
      <svg viewBox="0 0 120 120" class="w-24 h-24 mb-2" aria-hidden="true">
        <circle cx="60" cy="44" r="24" fill="${escaparHTML(producto.colorSabor)}" stroke="#18181B" stroke-width="1.5" />
        <path d="M42 42 C46 30, 58 27, 68 31" fill="none" stroke="${escaparHTML(producto.colorAcentoSabor)}" stroke-width="2.5" stroke-linecap="round" />
        <path d="M39 58 L60 104 L81 58 Z" fill="#E6C28B" stroke="#18181B" stroke-width="1.5" stroke-linejoin="round" />
        <path d="M46 70 L74 70 M51 82 L69 82" stroke="#B98E52" stroke-width="1.2" stroke-linecap="round" />
      </svg>
      <span class="text-xs font-medium text-zinc-600 text-center max-w-[180px] truncate">
        ${escaparHTML(producto.nombre)}
      </span>
    </div>
  `;
}

let toastTimer;
export function mostrarAviso(mensaje) {
  const cont = document.getElementById('contenedor-toast');
  if (!cont) return;
  cont.innerHTML = `
    <div role="status" aria-live="polite" class="fixed bottom-5 right-5 z-50 bg-zinc-900 text-white px-4 py-3 rounded-lg shadow-lg border border-zinc-700 flex items-center gap-2.5 text-sm font-medium">
      <svg class="w-4 h-4 text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path stroke-linecap="round" stroke-linejoin="round" d="m9 12 2 2 4-4" />
      </svg>
      <span>${escaparHTML(mensaje)}</span>
    </div>
  `;
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    cont.innerHTML = '';
  }, 2600);
}

export function abrirModalDetalle(producto) {
  const cont = document.getElementById('contenedor-modal-detalle');
  if (!cont || !producto) return;
  let indicePres = 0;

  const pintarModal = () => {
    const presActiva = producto.presentaciones[indicePres] || producto.presentaciones[0];
    cont.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-labelledby="titulo-detalle-producto">
        <div class="bg-white border border-zinc-200 rounded-xl max-w-2xl w-full overflow-hidden shadow-lg grid grid-cols-1 md:grid-cols-2">
          <div class="aspect-[4/3] md:aspect-auto md:h-full bg-zinc-100">
            ${renderImagenResiliente(producto)}
          </div>
          <div class="p-6 flex flex-col justify-between space-y-5">
            <div class="space-y-4">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <p class="text-xs text-zinc-500">
                    ${escaparHTML(producto.categoria)}${producto.sinAzucarAnadida ? ' · Sin azúcar añadida' : ''}
                  </p>
                  <h2 id="titulo-detalle-producto" class="font-display text-2xl font-bold text-zinc-900 mt-1">
                    ${escaparHTML(producto.nombre)}
                  </h2>
                </div>
                <button type="button" id="btn-cerrar-modal" class="w-10 h-10 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer shrink-0" aria-label="Cerrar detalle del producto">
                  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p class="text-sm text-zinc-600 leading-relaxed">${escaparHTML(producto.descripcion)}</p>
              <div class="space-y-2">
                <p class="text-xs font-semibold text-zinc-700">Elige tu presentación</p>
                <div class="grid grid-cols-1 gap-2">
                  ${producto.presentaciones
                    .map(
                      (pres, idx) => `
                    <button type="button" data-pres-idx="${idx}" class="btn-pres-opcion flex items-center justify-between px-3.5 py-2.5 min-h-[40px] rounded-lg border text-sm transition-colors cursor-pointer ${
                      idx === indicePres
                        ? 'border-[#C8102E] bg-[#C8102E]/5 text-zinc-900 font-semibold'
                        : 'border-zinc-200 hover:border-zinc-300 text-zinc-700'
                    }">
                      <span>${escaparHTML(pres.etiqueta)}</span>
                      <span class="tabular-nums font-semibold">RD$ ${pres.precio}</span>
                    </button>
                  `
                    )
                    .join('')}
                </div>
              </div>
              <dl class="pt-2 border-t border-zinc-100 space-y-1.5 text-xs text-zinc-600">
                <div><dt class="inline font-semibold text-zinc-800">Ingredientes: </dt><dd class="inline">${escaparHTML(producto.ingredientes)}</dd></div>
                <div><dt class="inline font-semibold text-zinc-800">Alérgenos: </dt><dd class="inline">${escaparHTML(producto.alergenos)}</dd></div>
                <div><dt class="inline font-semibold text-zinc-800">Energía por porción: </dt><dd class="inline tabular-nums">${producto.calorias} kcal</dd></div>
              </dl>
            </div>
            <button type="button" id="btn-agregar-desde-modal" class="w-full py-3 px-4 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer">
              Agregar al pedido · RD$ ${presActiva.precio}
            </button>
          </div>
        </div>
      </div>
    `;

    cont.querySelector('#btn-cerrar-modal')?.addEventListener('click', () => {
      cont.innerHTML = '';
    });

    cont.querySelectorAll('.btn-pres-opcion').forEach((btn) => {
      btn.addEventListener('click', () => {
        indicePres = Number(btn.getAttribute('data-pres-idx') || 0);
        pintarModal();
      });
    });

    cont.querySelector('#btn-agregar-desde-modal')?.addEventListener('click', () => {
      agregarItemAlCarrito({
        idItem: `${producto.id}-${presActiva.etiqueta}`,
        productoId: producto.id,
        nombre: producto.nombre,
        presentacion: presActiva.etiqueta,
        precioUnitario: presActiva.precio,
        cantidad: 1,
        imagenUrl: producto.imagenUrl,
        colorSabor: producto.colorSabor,
      });
      cont.innerHTML = '';
      mostrarAviso(`Se agregó "${producto.nombre}" a tu pedido.`);
    });
  };

  pintarModal();
}

function renderEncabezado() {
  const header = document.getElementById('encabezado-sitio');
  if (!header) return;
  const paginaActiva = header.getAttribute('data-pagina') || 'inicio';
  const carrito = cargarCarrito();
  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);

  header.innerHTML = `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
      <a href="/index.html" class="font-display text-2xl font-bold tracking-tight text-[#C8102E] whitespace-nowrap shrink-0" aria-label="Helados Bon, ir a la página de inicio">
        Helados Bon
      </a>

      <nav class="hidden md:flex items-center gap-7" aria-label="Navegación principal">
        ${ENLACES_NAV.map((enlace) => {
          const activo = paginaActiva === enlace.id;
          return `
            <a href="${enlace.href}" class="relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              activo ? 'text-[#C8102E]' : 'text-zinc-600 hover:text-zinc-900'
            }" ${activo ? 'aria-current="page"' : ''}>
              ${enlace.etiqueta}
              ${activo ? '<span class="absolute inset-x-0 bottom-0 h-0.5 bg-[#C8102E]" aria-hidden="true"></span>' : ''}
            </a>
          `;
        }).join('')}
      </nav>

      <div class="flex items-center gap-3 shrink-0">
        <button type="button" id="btn-abrir-pedido" class="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#A50D25] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer" aria-label="Abrir mi pedido, ${totalItems} productos">
          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <span>Mi Pedido</span>
          <span class="tabular-nums font-semibold">(${totalItems})</span>
        </button>

        <button type="button" id="btn-menu-movil" class="md:hidden inline-flex items-center justify-center w-11 h-11 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer" aria-expanded="false" aria-label="Abrir menú de navegación">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>

    <nav id="menu-movil-lista" class="hidden md:hidden border-t border-zinc-200 bg-white px-4 py-3 space-y-1" aria-label="Navegación móvil">
      ${ENLACES_NAV.map((enlace) => {
        const activo = paginaActiva === enlace.id;
        return `
          <a href="${enlace.href}" class="block w-full text-left px-3 py-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors ${
            activo ? 'bg-zinc-100 text-[#C8102E]' : 'text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900'
          }" ${activo ? 'aria-current="page"' : ''}>
            ${enlace.etiqueta}
          </a>
        `;
      }).join('')}
    </nav>
  `;

  header.querySelector('#btn-abrir-pedido')?.addEventListener('click', () => {
    abrirCajonPedido();
  });

  const btnMovil = header.querySelector('#btn-menu-movil');
  const listaMovil = header.querySelector('#menu-movil-lista');
  btnMovil?.addEventListener('click', () => {
    const abierto = !listaMovil?.classList.contains('hidden');
    listaMovil?.classList.toggle('hidden');
    btnMovil.setAttribute('aria-expanded', abierto ? 'false' : 'true');
  });
}

function renderPieDePagina() {
  const footer = document.getElementById('pie-sitio');
  if (!footer) return;

  footer.innerHTML = `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-zinc-800">
        <div class="space-y-3">
          <a href="/index.html" class="font-display text-2xl font-bold text-white hover:text-zinc-200 transition-colors inline-block">
            Helados Bon
          </a>
          <p class="text-sm text-zinc-400 leading-relaxed max-w-sm">
            Helados Bon — Portal Web Interactivo. Sabores artesanales elaborados con frutas
            tropicales y lácteos frescos de República Dominicana desde 1972.
          </p>
        </div>

        <div class="space-y-3">
          <h2 class="text-sm font-semibold text-white tracking-wide">Navegación del sitio</h2>
          <ul class="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
            <li><a href="/index.html" class="text-zinc-400 hover:text-white transition-colors">Página de Inicio</a></li>
            <li><a href="/html/nosotros.html" class="text-zinc-400 hover:text-white transition-colors">Información y Propósito</a></li>
            <li><a href="/html/catalogo.html" class="text-zinc-400 hover:text-white transition-colors">Catálogo y Armador</a></li>
            <li><a href="/html/club-bon.html" class="text-zinc-400 hover:text-white transition-colors">Club Bon (Usuarios)</a></li>
            <li><a href="/html/contacto.html" class="text-zinc-400 hover:text-white transition-colors">Contacto y Atención</a></li>
          </ul>
        </div>

        <div class="space-y-3">
          <h2 class="text-sm font-semibold text-white tracking-wide">Datos del proyecto</h2>
          <dl class="space-y-1.5 text-sm text-zinc-400">
            <div class="flex justify-between gap-4">
              <dt class="text-zinc-500">Proyecto:</dt>
              <dd class="text-zinc-200 text-right">Aplicación Web Helados Bon</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-zinc-500">Autor:</dt>
              <dd class="text-zinc-200 text-right">Amelia Tavárez</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-zinc-500">Año de desarrollo:</dt>
              <dd class="text-zinc-200 tabular-nums text-right">2026</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-zinc-500">Atención al cliente:</dt>
              <dd class="text-zinc-200 tabular-nums text-right">(809) 555-0142</dd>
            </div>
          </dl>
        </div>
      </div>

      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p>© 2026 Helados Bon — Portal Web Interactivo. Desarrollado por Amelia Tavárez.</p>
        <a href="/index.html" class="text-zinc-300 hover:text-white underline underline-offset-4 transition-colors">
          Volver al inicio
        </a>
      </div>
    </div>
  `;
}

export function abrirCajonPedido() {
  const cont = document.getElementById('contenedor-cajon-pedido');
  if (!cont) return;

  const sesion = cargarSesionActual();
  let modalidad = 'Entrega a domicilio';
  let nombreCliente = sesion?.nombre ?? '';
  let telefono = sesion?.telefono ?? '';
  let direccion = '';
  let sucursal = SUCURSALES_BON[0].nombre;
  let errores = [];
  let pedidoReciente = null;

  const pintarCajon = () => {
    const items = cargarCarrito();
    const subtotal = items.reduce((acum, i) => acum + i.precioUnitario * i.cantidad, 0);
    const envio =
      items.length === 0 || modalidad === 'Recoger en sucursal' || subtotal >= UMBRAL_ENVIO_GRATIS
        ? 0
        : COSTO_ENVIO;
    const total = subtotal + envio;
    const restante = Math.max(0, UMBRAL_ENVIO_GRATIS - subtotal);

    let cuerpoHTML = '';
    if (pedidoReciente) {
      cuerpoHTML = `
        <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-6 space-y-4">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-emerald-800">Pedido recibido</p>
            <h3 class="font-display text-xl font-bold text-zinc-900 tabular-nums">
              Orden #${escaparHTML(pedidoReciente.numeroOrden)}
            </h3>
          </div>
          <p class="text-sm text-zinc-700 leading-relaxed">
            Gracias, <strong>${escaparHTML(pedidoReciente.clienteNombre)}</strong>. Tu pedido está
            <strong>${escaparHTML(pedidoReciente.estado)}</strong> (${escaparHTML(pedidoReciente.modalidad)}: ${escaparHTML(pedidoReciente.destino)}).
          </p>
          <dl class="text-sm space-y-1.5 pt-3 border-t border-emerald-200">
            <div class="flex justify-between">
              <dt class="text-zinc-600">Total pagado (contra entrega):</dt>
              <dd class="font-bold text-zinc-900 tabular-nums">RD$ ${pedidoReciente.total}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-zinc-600">Puntos Club Bon generados:</dt>
              <dd class="font-semibold text-[#C8102E] tabular-nums">+${pedidoReciente.puntosGanados} pts</dd>
            </div>
          </dl>
          <div class="pt-2 flex flex-col gap-2">
            <a href="/html/club-bon.html" class="w-full py-2.5 px-4 min-h-[42px] bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold rounded-lg text-center transition-colors">
              Ver historial en Club Bon
            </a>
            <button type="button" id="btn-cerrar-recibo" class="w-full py-2.5 px-4 min-h-[42px] border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-sm font-semibold rounded-lg transition-colors cursor-pointer">
              Seguir explorando
            </button>
          </div>
        </div>
      `;
    } else if (items.length === 0) {
      cuerpoHTML = `
        <div class="text-center py-12 space-y-3">
          <p class="font-display text-xl font-bold text-zinc-900">Tu pedido está vacío</p>
          <p class="text-sm text-zinc-600">
            Agrega sabores del catálogo o arma una barquilla personalizada para comenzar.
          </p>
          <a href="/html/catalogo.html" class="inline-flex items-center px-4 py-2.5 bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors">
            Ir al catálogo
          </a>
        </div>
      `;
    } else {
      cuerpoHTML = `
        ${
          modalidad === 'Entrega a domicilio'
            ? `<div class="bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 text-xs text-zinc-700">
                ${
                  restante > 0
                    ? `<p>Te faltan <strong class="tabular-nums text-[#C8102E]">RD$ ${restante}</strong> para obtener envío gratis a domicilio.</p>`
                    : `<p class="font-semibold text-emerald-800">Calificas para envío gratis a domicilio (desde RD$ 800).</p>`
                }
              </div>`
            : ''
        }

        <ul class="divide-y divide-zinc-200">
          ${items
            .map(
              (item) => `
            <li class="py-4 flex items-start justify-between gap-3">
              <div class="flex items-start gap-3 min-w-0">
                <span class="w-9 h-9 rounded-lg border border-zinc-200 shrink-0 mt-0.5" style="background-color: ${escaparHTML(item.colorSabor)}" aria-hidden="true"></span>
                <div class="min-w-0">
                  <p class="text-sm font-semibold text-zinc-900">${escaparHTML(item.nombre)}</p>
                  <p class="text-xs text-zinc-500 mt-0.5">${escaparHTML(item.presentacion)}</p>
                  ${item.detalleExtra ? `<p class="text-xs text-zinc-500">${escaparHTML(item.detalleExtra)}</p>` : ''}
                  <p class="text-sm font-bold text-zinc-900 tabular-nums mt-1.5">RD$ ${item.precioUnitario * item.cantidad}</p>
                </div>
              </div>
              <div class="flex flex-col items-end gap-2 shrink-0">
                <div class="inline-flex items-center border border-zinc-200 rounded-lg bg-zinc-50">
                  <button type="button" data-item-id="${escaparHTML(item.idItem)}" data-delta="-1" class="btn-qty w-8 h-8 inline-flex items-center justify-center text-zinc-700 hover:text-zinc-900 cursor-pointer" aria-label="Disminuir cantidad">-</button>
                  <span class="w-7 text-center text-xs font-semibold tabular-nums">${item.cantidad}</span>
                  <button type="button" data-item-id="${escaparHTML(item.idItem)}" data-delta="1" class="btn-qty w-8 h-8 inline-flex items-center justify-center text-zinc-700 hover:text-zinc-900 cursor-pointer" aria-label="Aumentar cantidad">+</button>
                </div>
                <button type="button" data-eliminar-id="${escaparHTML(item.idItem)}" class="btn-eliminar text-xs text-zinc-400 hover:text-[#C8102E] cursor-pointer">
                  Quitar
                </button>
              </div>
            </li>
          `
            )
            .join('')}
        </ul>

        <form id="form-confirmar-pedido" class="space-y-4 pt-4 border-t border-zinc-200">
          <h3 class="font-sans text-sm font-bold text-zinc-900">Datos de entrega (pago contra entrega)</h3>
          <div class="grid grid-cols-2 gap-2">
            ${['Entrega a domicilio', 'Recoger en sucursal']
              .map(
                (op) => `
              <button type="button" data-modalidad="${op}" class="btn-modalidad py-2 px-3 min-h-[40px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                modalidad === op
                  ? 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
              }">
                ${op}
              </button>
            `
              )
              .join('')}
          </div>

          <div>
            <label for="pedido-nombre" class="block text-xs font-semibold text-zinc-700 mb-1">
              Nombre completo <span class="text-[#C8102E]">*</span>
            </label>
            <input id="pedido-nombre" type="text" required value="${escaparHTML(nombreCliente)}" placeholder="Ej. Luis Martínez" class="w-full px-3 py-2 min-h-[40px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none" />
          </div>

          <div>
            <label for="pedido-telefono" class="block text-xs font-semibold text-zinc-700 mb-1">
              Teléfono de contacto <span class="text-[#C8102E]">*</span>
            </label>
            <input id="pedido-telefono" type="tel" required value="${escaparHTML(telefono)}" placeholder="Ej. 809-555-0142" class="w-full px-3 py-2 min-h-[40px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none" />
          </div>

          ${
            modalidad === 'Entrega a domicilio'
              ? `<div>
                  <label for="pedido-direccion" class="block text-xs font-semibold text-zinc-700 mb-1">
                    Dirección exacta <span class="text-[#C8102E]">*</span>
                  </label>
                  <input id="pedido-direccion" type="text" required value="${escaparHTML(direccion)}" placeholder="Calle, número, sector y ciudad" class="w-full px-3 py-2 min-h-[40px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none" />
                </div>`
              : `<div>
                  <label for="pedido-sucursal" class="block text-xs font-semibold text-zinc-700 mb-1">
                    Sucursal para recoger <span class="text-[#C8102E]">*</span>
                  </label>
                  <select id="pedido-sucursal" class="w-full px-3 py-2 min-h-[40px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none">
                    ${SUCURSALES_BON.map(
                      (suc) =>
                        `<option value="${escaparHTML(suc.nombre)}" ${
                          sucursal === suc.nombre ? 'selected' : ''
                        }>${escaparHTML(suc.nombre)} (${escaparHTML(suc.ciudad)})</option>`
                    ).join('')}
                  </select>
                </div>`
          }

          ${
            errores.length > 0
              ? `<div role="alert" class="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 space-y-1">
                  ${errores.map((err) => `<p>${escaparHTML(err)}</p>`).join('')}
                </div>`
              : ''
          }

          <dl class="pt-3 border-t border-zinc-200 space-y-1.5 text-sm">
            <div class="flex justify-between text-zinc-600"><dt>Subtotal</dt><dd class="tabular-nums">RD$ ${subtotal}</dd></div>
            <div class="flex justify-between text-zinc-600"><dt>Envío</dt><dd class="tabular-nums">${envio === 0 ? 'Gratis' : `RD$ ${envio}`}</dd></div>
            <div class="flex justify-between text-base font-bold text-zinc-900 pt-1"><dt>Total a pagar</dt><dd class="tabular-nums text-[#C8102E]">RD$ ${total}</dd></div>
          </dl>

          <button type="submit" class="w-full py-3 px-4 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer">
            Confirmar pedido · RD$ ${total}
          </button>
        </form>
      `;
    }

    cont.innerHTML = `
      <div class="fixed inset-0 z-50 flex justify-end bg-black/45" role="dialog" aria-modal="true" aria-label="Resumen de mi pedido">
        <div class="bg-white w-full max-w-md h-full flex flex-col border-l border-zinc-200 shadow-xl">
          <div class="px-6 py-4 border-b border-zinc-200 flex items-center justify-between gap-4">
            <h2 class="font-display text-xl font-bold text-zinc-900">Mi Pedido</h2>
            <button type="button" id="btn-cerrar-cajon" class="w-10 h-10 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer" aria-label="Cerrar panel de pedido">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div class="flex-1 overflow-y-auto px-6 py-5 space-y-6">
            ${cuerpoHTML}
          </div>
        </div>
      </div>
    `;

    cont.querySelector('#btn-cerrar-cajon')?.addEventListener('click', () => {
      cont.innerHTML = '';
    });

    cont.querySelector('#btn-cerrar-recibo')?.addEventListener('click', () => {
      cont.innerHTML = '';
    });

    cont.querySelectorAll('.btn-qty').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idItem = btn.getAttribute('data-item-id');
        const delta = Number(btn.getAttribute('data-delta') || 0);
        const actualizado = cargarCarrito()
          .map((i) => (i.idItem === idItem ? { ...i, cantidad: i.cantidad + delta } : i))
          .filter((i) => i.cantidad > 0);
        guardarCarrito(actualizado);
        window.dispatchEvent(new CustomEvent('bon:carrito-actualizado'));
        pintarCajon();
      });
    });

    cont.querySelectorAll('.btn-eliminar').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idItem = btn.getAttribute('data-eliminar-id');
        const actualizado = cargarCarrito().filter((i) => i.idItem !== idItem);
        guardarCarrito(actualizado);
        window.dispatchEvent(new CustomEvent('bon:carrito-actualizado'));
        pintarCajon();
      });
    });

    cont.querySelector('#pedido-nombre')?.addEventListener('input', (e) => {
      nombreCliente = e.target.value;
    });
    cont.querySelector('#pedido-telefono')?.addEventListener('input', (e) => {
      telefono = e.target.value;
    });
    cont.querySelector('#pedido-direccion')?.addEventListener('input', (e) => {
      direccion = e.target.value;
    });
    cont.querySelector('#pedido-sucursal')?.addEventListener('change', (e) => {
      sucursal = e.target.value;
    });

    cont.querySelectorAll('.btn-modalidad').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalidad = btn.getAttribute('data-modalidad') || 'Entrega a domicilio';
        pintarCajon();
      });
    });

    cont.querySelector('#form-confirmar-pedido')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const listaErrores = [];
      if (nombreCliente.trim().length < 2) {
        listaErrores.push('El nombre completo es obligatorio.');
      }
      if (telefono.trim().length < 7) {
        listaErrores.push('Ingresa un número de teléfono válido.');
      }
      if (modalidad === 'Entrega a domicilio' && direccion.trim().length < 6) {
        listaErrores.push('La dirección de entrega es obligatoria para envío a domicilio.');
      }

      if (listaErrores.length > 0) {
        errores = listaErrores;
        pintarCajon();
        return;
      }

      errores = [];
      const puntosGanados = Math.max(10, Math.floor(total / 25));
      const nuevoPedido = {
        numeroOrden: `BON-${Math.floor(1000 + Math.random() * 9000)}`,
        fecha: new Date().toLocaleDateString('es-DO', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        clienteNombre: nombreCliente.trim(),
        modalidad,
        destino: modalidad === 'Entrega a domicilio' ? direccion.trim() : sucursal,
        items: [...items],
        subtotal,
        envio,
        total,
        puntosGanados,
        estado: 'Confirmado · En preparación',
      };

      const historial = cargarPedidos();
      guardarPedidos([nuevoPedido, ...historial]);
      guardarCarrito([]);

      const sesionActual = cargarSesionActual();
      if (sesionActual) {
        const nuevosPuntos = sesionActual.puntos + puntosGanados;
        const actualizado = { ...sesionActual, puntos: nuevosPuntos };
        guardarSesionActual(actualizado);
        const listaUsuarios = cargarUsuariosRegistrados().map((u) =>
          u.id === actualizado.id ? { ...u, puntos: nuevosPuntos } : u
        );
        guardarUsuariosRegistrados(listaUsuarios);
      }

      window.dispatchEvent(new CustomEvent('bon:carrito-actualizado'));
      pedidoReciente = nuevoPedido;
      pintarCajon();
    });
  };

  pintarCajon();
}

export function inicializarComun() {
  renderEncabezado();
  renderPieDePagina();
  window.addEventListener('bon:carrito-actualizado', () => {
    renderEncabezado();
  });
}

if (document.getElementById('encabezado-sitio') && !window.__bonComunManual) {
  inicializarComun();
}
