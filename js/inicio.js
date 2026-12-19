import { agregarItemAlCarrito } from './almacenamiento.js';
import {
  abrirModalDetalle,
  escaparHTML,
  inicializarComun,
  mostrarAviso,
  renderImagenResiliente,
} from './comun.js';
import { PRODUCTOS_BON } from './datos.js';

window.__bonComunManual = true;
inicializarComun();

const contenedorDestacados = document.getElementById('sabores-destacados-inicio');
if (contenedorDestacados) {
  const saboresDestacados = PRODUCTOS_BON.filter((p) => p.destacado).slice(0, 3);

  contenedorDestacados.innerHTML = saboresDestacados
    .map(
      (producto) => `
    <article class="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5">
      <button type="button" data-ver-id="${escaparHTML(producto.id)}" class="btn-ver-detalle aspect-[4/3] w-full overflow-hidden bg-zinc-100 cursor-pointer block">
        ${renderImagenResiliente(producto)}
      </button>

      <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div class="flex items-center gap-2 text-xs text-zinc-500">
            <span>${escaparHTML(producto.categoria)}</span>
            ${
              producto.etiquetaSutil
                ? `<span aria-hidden="true">·</span><span>${escaparHTML(producto.etiquetaSutil)}</span>`
                : ''
            }
          </div>
          <h3 class="font-sans text-lg font-semibold text-zinc-900 mt-1">
            ${escaparHTML(producto.nombre)}
          </h3>
          <p class="text-sm text-zinc-600 mt-1.5 line-clamp-2">
            ${escaparHTML(producto.descripcion)}
          </p>
        </div>

        <div class="pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
          <div>
            <span class="text-xs text-zinc-500 block">Desde</span>
            <span class="text-base font-bold text-zinc-900 tabular-nums">
              RD$ ${producto.precioBase}
            </span>
          </div>
          <button type="button" data-agregar-id="${escaparHTML(producto.id)}" class="btn-agregar-rapido px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-zinc-900 hover:bg-[#C8102E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer">
            Agregar al pedido
          </button>
        </div>
      </div>
    </article>
  `
    )
    .join('');

  contenedorDestacados.querySelectorAll('.btn-ver-detalle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-ver-id');
      const prod = PRODUCTOS_BON.find((p) => p.id === id);
      if (prod) abrirModalDetalle(prod);
    });
  });

  contenedorDestacados.querySelectorAll('.btn-agregar-rapido').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-agregar-id');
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
