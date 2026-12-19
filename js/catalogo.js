import { agregarItemAlCarrito } from './almacenamiento.js';
import {
  abrirModalDetalle,
  escaparHTML,
  inicializarComun,
  mostrarAviso,
  renderImagenResiliente,
} from './comun.js';
import {
  CATEGORIAS,
  ENVASES_ARMADOR,
  PRODUCTOS_BON,
  SIROPES_ARMADOR,
  TOPPINGS_ARMADOR,
} from './datos.js';

window.__bonComunManual = true;
inicializarComun();

const PRECIO_POR_BOLAS = { 1: 165, 2: 275, 3: 375 };

const params = new URLSearchParams(window.location.search);
let modo = params.get('modo') === 'armador' ? 'armador' : 'catalogo';

// Estado del catálogo
let busqueda = '';
let categoriaActiva = 'Todos';
let soloSinAzucar = false;
let orden = 'predeterminado';

// Estado del armador
const saboresIndividuales = PRODUCTOS_BON.filter(
  (p) => p.categoria !== 'Postres y Potes'
);
let envaseId = 'barquilla';
let cantidadBolas = 2;
let bolasSeleccionadas = [saboresIndividuales[0], saboresIndividuales[1]];
let siropeId = 'ninguno';
let toppingId = 'ninguno';
let mensajeArmador = null;

const tabCatalogo = document.getElementById('tab-modo-catalogo');
const tabArmador = document.getElementById('tab-modo-armador');
const vistaCatalogo = document.getElementById('vista-catalogo');
const vistaArmador = document.getElementById('vista-armador');

function actualizarPestanas() {
  if (!tabCatalogo || !tabArmador || !vistaCatalogo || !vistaArmador) return;
  const esCatalogo = modo === 'catalogo';
  tabCatalogo.setAttribute('aria-selected', esCatalogo ? 'true' : 'false');
  tabArmador.setAttribute('aria-selected', esCatalogo ? 'false' : 'true');

  tabCatalogo.className = `px-4 py-2 min-h-[40px] text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
    esCatalogo ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600 hover:text-zinc-900'
  }`;
  tabArmador.className = `px-4 py-2 min-h-[40px] text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
    !esCatalogo ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600 hover:text-zinc-900'
  }`;

  vistaCatalogo.classList.toggle('hidden', !esCatalogo);
  vistaArmador.classList.toggle('hidden', esCatalogo);
}

function obtenerProductosFiltrados() {
  const termino = busqueda.trim().toLowerCase();
  const lista = PRODUCTOS_BON.filter((prod) => {
    const coincideCategoria =
      categoriaActiva === 'Todos' || prod.categoria === categoriaActiva;
    const coincideSinAzucar = !soloSinAzucar || prod.sinAzucarAnadida;
    const coincideTexto =
      termino.length === 0 ||
      prod.nombre.toLowerCase().includes(termino) ||
      prod.descripcion.toLowerCase().includes(termino) ||
      prod.ingredientes.toLowerCase().includes(termino);
    return coincideCategoria && coincideSinAzucar && coincideTexto;
  });

  if (orden === 'menor-mayor') {
    return [...lista].sort((a, b) => a.precioBase - b.precioBase);
  }
  if (orden === 'mayor-menor') {
    return [...lista].sort((a, b) => b.precioBase - a.precioBase);
  }
  return lista;
}

function renderCatalogo() {
  if (!vistaCatalogo) return;
  const filtrados = obtenerProductosFiltrados();

  vistaCatalogo.innerHTML = `
    <div class="bg-white border border-zinc-200 rounded-xl p-4 sm:p-5 space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div class="md:col-span-5 relative">
          <svg class="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <label for="buscar-sabor" class="sr-only">Buscar sabor o ingrediente</label>
          <input id="buscar-sabor" type="search" value="${escaparHTML(busqueda)}" placeholder="Buscar sabor o ingrediente (ej. macadamia, cacao)..." class="w-full pl-10 pr-4 py-2.5 min-h-[42px] text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-[#C8102E] focus:outline-none" />
        </div>

        <div class="md:col-span-4 flex items-center">
          <label class="inline-flex items-center gap-2.5 text-sm text-zinc-700 cursor-pointer select-none min-h-[40px]">
            <input id="check-sin-azucar" type="checkbox" ${soloSinAzucar ? 'checked' : ''} class="w-4 h-4 accent-[#C8102E] rounded cursor-pointer" />
            <span>Solo sin azúcar añadida / sorbetes</span>
          </label>
        </div>

        <div class="md:col-span-3">
          <label for="orden-catalogo" class="sr-only">Ordenar por precio</label>
          <select id="orden-catalogo" class="w-full px-3 py-2.5 min-h-[42px] text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-800 focus:bg-white focus:border-[#C8102E] focus:outline-none cursor-pointer">
            <option value="predeterminado" ${orden === 'predeterminado' ? 'selected' : ''}>Orden recomendado</option>
            <option value="menor-mayor" ${orden === 'menor-mayor' ? 'selected' : ''}>Precio: menor a mayor</option>
            <option value="mayor-menor" ${orden === 'mayor-menor' ? 'selected' : ''}>Precio: mayor a menor</option>
          </select>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-zinc-100" role="group" aria-label="Filtrar por categoría">
        ${CATEGORIAS.map(
          (cat) => `
          <button type="button" data-categoria="${escaparHTML(cat)}" class="btn-cat px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            categoriaActiva === cat
              ? 'bg-[#C8102E] text-white'
              : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
          }">
            ${escaparHTML(cat)}
          </button>
        `
        ).join('')}
      </div>
    </div>

    ${
      filtrados.length === 0
        ? `<div class="bg-white border border-zinc-200 rounded-xl p-12 text-center space-y-3">
            <p class="font-display text-xl font-bold text-zinc-900">No encontramos sabores con esos filtros</p>
            <p class="text-sm text-zinc-600">Prueba limpiar el término de búsqueda o cambiar la categoría seleccionada.</p>
            <button type="button" id="btn-reset-filtros" class="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] bg-zinc-900 text-white text-sm font-semibold rounded-lg hover:bg-[#C8102E] transition-colors cursor-pointer">
              Restablecer filtros
            </button>
          </div>`
        : `<div id="grid-productos-bon" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            ${filtrados
              .map(
                (producto) => `
              <article class="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5">
                <button type="button" data-ver-id="${escaparHTML(producto.id)}" class="btn-ver-prod aspect-[4/3] w-full bg-zinc-100 overflow-hidden cursor-pointer block" aria-label="Ver detalles de ${escaparHTML(producto.nombre)}">
                  ${renderImagenResiliente(producto)}
                </button>
                <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p class="text-xs text-zinc-500">
                      ${escaparHTML(producto.categoria)}${producto.etiquetaSutil ? ` · ${escaparHTML(producto.etiquetaSutil)}` : ''}
                    </p>
                    <h2 class="font-sans text-lg font-semibold text-zinc-900 mt-1">${escaparHTML(producto.nombre)}</h2>
                    <p class="text-sm text-zinc-600 mt-1.5 line-clamp-2">${escaparHTML(producto.descripcion)}</p>
                  </div>
                  <div class="pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
                    <div>
                      <span class="text-xs text-zinc-500 block">${escaparHTML(producto.presentaciones[0].etiqueta)}</span>
                      <span class="text-base font-bold text-zinc-900 tabular-nums">RD$ ${producto.precioBase}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <button type="button" data-ver-id="${escaparHTML(producto.id)}" class="btn-ver-prod px-3 py-2 min-h-[40px] text-xs font-semibold text-zinc-700 hover:text-zinc-900 border border-zinc-200 hover:bg-zinc-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer">
                        Detalles
                      </button>
                      <button type="button" data-add-id="${escaparHTML(producto.id)}" class="btn-add-prod inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-[#C8102E] hover:bg-[#A50D25] text-white">
                        + Agregar
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>`
    }
  `;

  const inputBuscar = vistaCatalogo.querySelector('#buscar-sabor');
  inputBuscar?.addEventListener('input', (e) => {
    busqueda = e.target.value;
    const pos = e.target.selectionStart;
    renderCatalogo();
    const nuevoInput = vistaCatalogo.querySelector('#buscar-sabor');
    if (nuevoInput) {
      nuevoInput.focus();
      if (pos !== null) nuevoInput.setSelectionRange(pos, pos);
    }
  });

  vistaCatalogo.querySelector('#check-sin-azucar')?.addEventListener('change', (e) => {
    soloSinAzucar = e.target.checked;
    renderCatalogo();
  });

  vistaCatalogo.querySelector('#orden-catalogo')?.addEventListener('change', (e) => {
    orden = e.target.value;
    renderCatalogo();
  });

  vistaCatalogo.querySelectorAll('.btn-cat').forEach((btn) => {
    btn.addEventListener('click', () => {
      categoriaActiva = btn.getAttribute('data-categoria') || 'Todos';
      renderCatalogo();
    });
  });

  vistaCatalogo.querySelector('#btn-reset-filtros')?.addEventListener('click', () => {
    busqueda = '';
    categoriaActiva = 'Todos';
    soloSinAzucar = false;
    renderCatalogo();
  });

  vistaCatalogo.querySelectorAll('.btn-ver-prod').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-ver-id');
      const prod = PRODUCTOS_BON.find((p) => p.id === id);
      if (prod) abrirModalDetalle(prod);
    });
  });

  vistaCatalogo.querySelectorAll('.btn-add-prod').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-add-id');
      const prod = PRODUCTOS_BON.find((p) => p.id === id);
      if (!prod) return;
      const primera = prod.presentaciones[0];
      agregarItemAlCarrito({
        idItem: `${prod.id}-${primera.etiqueta}`,
        productoId: prod.id,
        nombre: prod.nombre,
        presentacion: primera.etiqueta,
        precioUnitario: primera.precio,
        cantidad: 1,
        imagenUrl: prod.imagenUrl,
        colorSabor: prod.colorSabor,
      });
      mostrarAviso(`Se agregó "${prod.nombre}" a tu pedido.`);
    });
  });
}

function renderArmador() {
  if (!vistaArmador) return;

  const envaseSel = ENVASES_ARMADOR.find((e) => e.id === envaseId) || ENVASES_ARMADOR[0];
  const siropeSel = SIROPES_ARMADOR.find((s) => s.id === siropeId) || SIROPES_ARMADOR[0];
  const toppingSel = TOPPINGS_ARMADOR.find((t) => t.id === toppingId) || TOPPINGS_ARMADOR[0];
  const precioTotal =
    PRECIO_POR_BOLAS[cantidadBolas] +
    envaseSel.precioExtra +
    siropeSel.precioExtra +
    toppingSel.precioExtra;
  const completo = bolasSeleccionadas.length === cantidadBolas;

  vistaArmador.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-7 space-y-8">
        <section class="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
          <h2 class="font-display text-xl font-bold text-zinc-900">1. Selecciona tu envase y cantidad de bolas</h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            ${ENVASES_ARMADOR.map(
              (env) => `
              <button type="button" data-envase="${env.id}" class="btn-envase text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                env.id === envaseId
                  ? 'border-[#C8102E] bg-[#C8102E]/5'
                  : 'border-zinc-200 hover:border-zinc-300'
              }">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-sm font-semibold text-zinc-900">${escaparHTML(env.nombre)}</span>
                  <span class="text-xs font-semibold text-zinc-600 tabular-nums">${env.precioExtra === 0 ? 'Incluido' : `+RD$ ${env.precioExtra}`}</span>
                </div>
                <p class="text-xs text-zinc-500 mt-1">${escaparHTML(env.descripcion)}</p>
              </button>
            `
            ).join('')}
          </div>

          <div class="pt-2">
            <p class="text-xs font-semibold text-zinc-700 mb-2">Cantidad de bolas</p>
            <div class="grid grid-cols-3 gap-3">
              ${[1, 2, 3]
                .map(
                  (n) => `
                <button type="button" data-bolas="${n}" class="btn-cant-bolas py-2.5 px-3 min-h-[42px] rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                  cantidadBolas === n
                    ? 'bg-zinc-900 text-white border-zinc-900'
                    : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                }">
                  ${n} ${n === 1 ? 'Bola' : 'Bolas'} · <span class="tabular-nums">RD$ ${PRECIO_POR_BOLAS[n]}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
          <div class="flex items-center justify-between gap-4">
            <h2 class="font-display text-xl font-bold text-zinc-900">
              2. Elige tus sabores (${bolasSeleccionadas.length}/${cantidadBolas})
            </h2>
            <button type="button" id="btn-limpiar-bolas" class="text-xs font-semibold text-zinc-500 hover:text-[#C8102E] transition-colors cursor-pointer">
              Limpiar bolas
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${saboresIndividuales
              .map((sabor) => {
                const conteo = bolasSeleccionadas.filter((b) => b.id === sabor.id).length;
                return `
                  <button type="button" data-sabor-id="${sabor.id}" class="btn-sabor-armador flex items-center justify-between gap-3 p-3 rounded-lg border border-zinc-200 hover:border-zinc-400 bg-white text-left transition-colors cursor-pointer">
                    <div class="flex items-center gap-3 min-w-0">
                      <span class="w-6 h-6 rounded-full border border-zinc-300 shrink-0" style="background-color: ${escaparHTML(sabor.colorSabor)}" aria-hidden="true"></span>
                      <div class="min-w-0">
                        <p class="text-sm font-semibold text-zinc-900 truncate">${escaparHTML(sabor.nombre)}</p>
                        <p class="text-xs text-zinc-500">${escaparHTML(sabor.categoria)}</p>
                      </div>
                    </div>
                    ${conteo > 0 ? `<span class="text-xs font-bold text-[#C8102E] tabular-nums shrink-0">×${conteo}</span>` : ''}
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>

        <section class="bg-white border border-zinc-200 rounded-xl p-6 space-y-5">
          <h2 class="font-display text-xl font-bold text-zinc-900">3. Sirope y topping opcional</h2>
          <div class="space-y-2">
            <p class="text-xs font-semibold text-zinc-700">Sirope</p>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              ${SIROPES_ARMADOR.map(
                (sir) => `
                <button type="button" data-sirope="${sir.id}" class="btn-sirope p-2.5 min-h-[42px] rounded-lg border text-left transition-colors cursor-pointer ${
                  sir.id === siropeId
                    ? 'border-[#C8102E] bg-[#C8102E]/5'
                    : 'border-zinc-200 hover:border-zinc-300'
                }">
                  <span class="text-xs font-semibold text-zinc-900 block">${escaparHTML(sir.nombre)}</span>
                  <span class="text-xs text-zinc-500 tabular-nums">${sir.precioExtra === 0 ? 'RD$ 0' : `+RD$ ${sir.precioExtra}`}</span>
                </button>
              `
              ).join('')}
            </div>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-semibold text-zinc-700">Topping</p>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              ${TOPPINGS_ARMADOR.map(
                (top) => `
                <button type="button" data-topping="${top.id}" class="btn-topping p-2.5 min-h-[42px] rounded-lg border text-left transition-colors cursor-pointer ${
                  top.id === toppingId
                    ? 'border-[#C8102E] bg-[#C8102E]/5'
                    : 'border-zinc-200 hover:border-zinc-300'
                }">
                  <span class="text-xs font-semibold text-zinc-900 block">${escaparHTML(top.nombre)}</span>
                  <span class="text-xs text-zinc-500 tabular-nums">${top.precioExtra === 0 ? 'RD$ 0' : `+RD$ ${top.precioExtra}`}</span>
                </button>
              `
              ).join('')}
            </div>
          </div>
        </section>
      </div>

      <aside class="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 space-y-6 lg:sticky lg:top-24">
        <div class="space-y-1">
          <p class="text-xs font-semibold uppercase tracking-wider text-zinc-500">Vista previa en tiempo real</p>
          <h2 class="font-display text-2xl font-bold text-zinc-900">Tu ${escaparHTML(envaseSel.nombre)}</h2>
        </div>

        <div class="bg-zinc-50 border border-zinc-200 rounded-xl py-6 flex flex-col items-center justify-center">
          <svg viewBox="0 0 180 210" class="w-40 h-48" aria-label="Ilustración dinámica de tu helado armado">
            ${bolasSeleccionadas[2] ? `<circle cx="90" cy="48" r="26" fill="${escaparHTML(bolasSeleccionadas[2].colorSabor)}" stroke="#18181B" stroke-width="1.5" />` : ''}
            ${bolasSeleccionadas[1] ? `<circle cx="90" cy="${bolasSeleccionadas[2] ? 78 : 66}" r="28" fill="${escaparHTML(bolasSeleccionadas[1].colorSabor)}" stroke="#18181B" stroke-width="1.5" />` : ''}
            ${bolasSeleccionadas[0] ? `<circle cx="90" cy="${bolasSeleccionadas[2] ? 108 : bolasSeleccionadas[1] ? 98 : 95}" r="30" fill="${escaparHTML(bolasSeleccionadas[0].colorSabor)}" stroke="#18181B" stroke-width="1.5" />` : ''}
            ${
              envaseId === 'vasito'
                ? '<path d="M55 122 L125 122 L114 185 L66 185 Z" fill="#FFFFFF" stroke="#18181B" stroke-width="1.75" stroke-linejoin="round" />'
                : envaseId === 'waffle'
                  ? '<path d="M48 122 L132 122 L118 175 L62 175 Z" fill="#DFB16B" stroke="#18181B" stroke-width="1.75" stroke-linejoin="round" />'
                  : '<path d="M58 120 L90 198 L122 120 Z" fill="#E6C28B" stroke="#18181B" stroke-width="1.75" stroke-linejoin="round" />'
            }
          </svg>
          <p class="text-xs text-zinc-500 mt-2">
            ${bolasSeleccionadas.length} de ${cantidadBolas} ${cantidadBolas === 1 ? 'bola seleccionada' : 'bolas seleccionadas'}
          </p>
        </div>

        <div class="space-y-2">
          <p class="text-xs font-semibold text-zinc-700">Sabores elegidos</p>
          ${
            bolasSeleccionadas.length === 0
              ? '<p class="text-xs text-zinc-500">Haz clic en los sabores de la izquierda para agregar bolas.</p>'
              : `<ul class="space-y-1.5">
                  ${bolasSeleccionadas
                    .map(
                      (b, idx) => `
                    <li class="flex items-center justify-between text-sm bg-zinc-50 px-3 py-2 rounded-lg border border-zinc-200">
                      <span class="truncate font-medium text-zinc-800">Bola ${idx + 1}: ${escaparHTML(b.nombre)}</span>
                      <button type="button" data-quitar-bola="${idx}" class="btn-quitar-bola text-zinc-400 hover:text-[#C8102E] px-2 text-xs font-semibold cursor-pointer">
                        Quitar
                      </button>
                    </li>
                  `
                    )
                    .join('')}
                </ul>`
          }
        </div>

        <dl class="pt-3 border-t border-zinc-200 space-y-1.5 text-sm">
          <div class="flex justify-between text-zinc-600"><dt>Base (${cantidadBolas} ${cantidadBolas === 1 ? 'bola' : 'bolas'})</dt><dd class="tabular-nums">RD$ ${PRECIO_POR_BOLAS[cantidadBolas]}</dd></div>
          <div class="flex justify-between text-zinc-600"><dt>${escaparHTML(envaseSel.nombre)}</dt><dd class="tabular-nums">RD$ ${envaseSel.precioExtra}</dd></div>
          <div class="flex justify-between text-zinc-600"><dt>${escaparHTML(siropeSel.nombre)}</dt><dd class="tabular-nums">RD$ ${siropeSel.precioExtra}</dd></div>
          <div class="flex justify-between text-zinc-600"><dt>${escaparHTML(toppingSel.nombre)}</dt><dd class="tabular-nums">RD$ ${toppingSel.precioExtra}</dd></div>
          <div class="flex justify-between text-base font-bold text-zinc-900 pt-2 border-t border-zinc-200"><dt>Total de tu creación</dt><dd class="tabular-nums text-[#C8102E]">RD$ ${precioTotal}</dd></div>
        </dl>

        ${
          mensajeArmador
            ? `<div role="status" class="p-3 rounded-lg text-xs font-medium border ${
                completo
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }">${escaparHTML(mensajeArmador)}</div>`
            : ''
        }

        <button type="button" id="btn-agregar-armador" class="w-full py-3 px-4 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer">
          Agregar al pedido · RD$ ${precioTotal}
        </button>
      </aside>
    </div>
  `;

  vistaArmador.querySelectorAll('.btn-envase').forEach((btn) => {
    btn.addEventListener('click', () => {
      envaseId = btn.getAttribute('data-envase') || 'barquilla';
      renderArmador();
    });
  });

  vistaArmador.querySelectorAll('.btn-cant-bolas').forEach((btn) => {
    btn.addEventListener('click', () => {
      cantidadBolas = Number(btn.getAttribute('data-bolas') || 2);
      bolasSeleccionadas = bolasSeleccionadas.slice(0, cantidadBolas);
      mensajeArmador = null;
      renderArmador();
    });
  });

  vistaArmador.querySelector('#btn-limpiar-bolas')?.addEventListener('click', () => {
    bolasSeleccionadas = [];
    mensajeArmador = null;
    renderArmador();
  });

  vistaArmador.querySelectorAll('.btn-sabor-armador').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-sabor-id');
      const sabor = saboresIndividuales.find((s) => s.id === id);
      if (!sabor) return;
      mensajeArmador = null;
      if (bolasSeleccionadas.length < cantidadBolas) {
        bolasSeleccionadas = [...bolasSeleccionadas, sabor];
      } else {
        bolasSeleccionadas = [...bolasSeleccionadas.slice(0, cantidadBolas - 1), sabor];
      }
      renderArmador();
    });
  });

  vistaArmador.querySelectorAll('.btn-quitar-bola').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-quitar-bola'));
      bolasSeleccionadas = bolasSeleccionadas.filter((_, i) => i !== idx);
      renderArmador();
    });
  });

  vistaArmador.querySelectorAll('.btn-sirope').forEach((btn) => {
    btn.addEventListener('click', () => {
      siropeId = btn.getAttribute('data-sirope') || 'ninguno';
      renderArmador();
    });
  });

  vistaArmador.querySelectorAll('.btn-topping').forEach((btn) => {
    btn.addEventListener('click', () => {
      toppingId = btn.getAttribute('data-topping') || 'ninguno';
      renderArmador();
    });
  });

  vistaArmador.querySelector('#btn-agregar-armador')?.addEventListener('click', () => {
    if (!completo) {
      mensajeArmador = `Selecciona ${cantidadBolas} ${cantidadBolas === 1 ? 'sabor' : 'sabores'} para completar tu creación.`;
      renderArmador();
      return;
    }

    const nombresSabores = bolasSeleccionadas.map((b) => b.nombre).join(' + ');
    const extras = [
      siropeSel.id !== 'ninguno' ? siropeSel.nombre : null,
      toppingSel.id !== 'ninguno' ? toppingSel.nombre : null,
    ]
      .filter(Boolean)
      .join(', ');

    agregarItemAlCarrito({
      idItem: `custom-${Date.now()}`,
      productoId: 'barquilla-personalizada',
      nombre: `${envaseSel.nombre} (${cantidadBolas} ${cantidadBolas === 1 ? 'bola' : 'bolas'})`,
      presentacion: nombresSabores,
      detalleExtra: extras || 'Sin extras adicionales',
      precioUnitario: precioTotal,
      cantidad: 1,
      colorSabor: bolasSeleccionadas[0].colorSabor,
    });

    mensajeArmador = 'Tu creación personalizada se agregó al pedido.';
    mostrarAviso('Barquilla personalizada agregada a tu pedido.');
    renderArmador();
  });
}

tabCatalogo?.addEventListener('click', () => {
  modo = 'catalogo';
  actualizarPestanas();
});

tabArmador?.addEventListener('click', () => {
  modo = 'armador';
  actualizarPestanas();
});

actualizarPestanas();
renderCatalogo();
renderArmador();
