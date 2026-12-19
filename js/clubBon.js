import {
  cargarPedidos,
  cargarSesionActual,
  cargarUsuariosRegistrados,
  guardarSesionActual,
  guardarUsuariosRegistrados,
} from './almacenamiento.js';
import { escaparHTML, inicializarComun, mostrarAviso } from './comun.js';
import { PRODUCTOS_BON, SUCURSALES_BON } from './datos.js';

window.__bonComunManual = true;
inicializarComun();

const contenedor = document.getElementById('contenido-club-bon');
let pestana = 'login';
let errorLogin = null;
let erroresRegistro = [];
let mensajePerfil = null;

function renderClubBon() {
  if (!contenedor) return;
  const usuarioActivo = cargarSesionActual();
  const usuarios = cargarUsuariosRegistrados();
  const pedidos = cargarPedidos();

  if (usuarioActivo) {
    contenedor.innerHTML = `
      <div class="space-y-10">
        <div class="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-1.5">
            <p class="text-xs font-semibold uppercase tracking-wider text-[#C8102E]">Socio activo · Club Bon</p>
            <h1 class="font-display text-3xl font-bold text-zinc-900">Hola, ${escaparHTML(usuarioActivo.nombre)}</h1>
            <p class="text-sm text-zinc-600">${escaparHTML(usuarioActivo.correo)} · Miembro desde ${escaparHTML(usuarioActivo.fechaRegistro)}</p>
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <div class="px-5 py-3 bg-zinc-50 border border-zinc-200 rounded-xl">
              <p class="text-xs text-zinc-500">Puntos acumulados</p>
              <p class="text-xl font-bold text-zinc-900 tabular-nums">${usuarioActivo.puntos} pts</p>
            </div>
            <button type="button" id="btn-cerrar-sesion" class="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-800 text-sm font-semibold rounded-lg transition-colors cursor-pointer">
              Cerrar sesión
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section class="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 space-y-5">
            <h2 class="font-display text-xl font-bold text-zinc-900">Preferencias de socio</h2>
            <form id="form-preferencias" class="space-y-4">
              <div>
                <label for="perfil-sabor" class="block text-xs font-semibold text-zinc-700 mb-1">Sabor favorito</label>
                <select id="perfil-sabor" class="w-full px-3 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none">
                  ${PRODUCTOS_BON.map(
                    (p) => `<option value="${escaparHTML(p.nombre)}" ${usuarioActivo.saborFavorito === p.nombre ? 'selected' : ''}>${escaparHTML(p.nombre)}</option>`
                  ).join('')}
                </select>
              </div>
              <div>
                <label for="perfil-sucursal" class="block text-xs font-semibold text-zinc-700 mb-1">Sucursal habitual</label>
                <select id="perfil-sucursal" class="w-full px-3 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none">
                  ${SUCURSALES_BON.map(
                    (s) => `<option value="${escaparHTML(s.nombre)}" ${usuarioActivo.sucursalPreferida === s.nombre ? 'selected' : ''}>${escaparHTML(s.nombre)}</option>`
                  ).join('')}
                </select>
              </div>
              ${
                mensajePerfil
                  ? `<div role="status" class="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">${escaparHTML(mensajePerfil)}</div>`
                  : ''
              }
              <button type="submit" class="w-full py-2.5 px-4 min-h-[42px] bg-zinc-900 hover:bg-[#C8102E] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer">
                Guardar preferencias
              </button>
            </form>
          </section>

          <section class="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 space-y-5">
            <div class="flex items-center justify-between gap-4">
              <h2 class="font-display text-xl font-bold text-zinc-900">Historial de pedidos</h2>
              <a href="/html/catalogo.html" class="text-xs font-semibold text-[#C8102E] hover:underline">Hacer nuevo pedido</a>
            </div>
            ${
              pedidos.length === 0
                ? `<div class="py-10 text-center space-y-2 border-t border-zinc-100">
                    <p class="text-sm font-semibold text-zinc-800">Aún no has realizado pedidos en esta sesión</p>
                    <p class="text-xs text-zinc-500">Cuando confirmes un pedido desde el catálogo, aparecerá aquí con los puntos sumados a tu cuenta.</p>
                  </div>`
                : `<div class="overflow-x-auto">
                    <table class="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr class="border-b border-zinc-200 text-xs text-zinc-500">
                          <th class="py-2.5 pr-4 font-semibold">Orden</th>
                          <th class="py-2.5 pr-4 font-semibold">Fecha</th>
                          <th class="py-2.5 pr-4 font-semibold">Modalidad</th>
                          <th class="py-2.5 pr-4 font-semibold text-right">Total</th>
                          <th class="py-2.5 font-semibold text-right">Puntos</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-zinc-100">
                        ${pedidos
                          .map(
                            (ped) => `
                          <tr>
                            <td class="py-3 pr-4 font-semibold text-zinc-900 tabular-nums whitespace-nowrap">#${escaparHTML(ped.numeroOrden)}</td>
                            <td class="py-3 pr-4 text-zinc-600 tabular-nums whitespace-nowrap">${escaparHTML(ped.fecha)}</td>
                            <td class="py-3 pr-4 text-zinc-600">${escaparHTML(ped.modalidad)}</td>
                            <td class="py-3 pr-4 font-semibold text-zinc-900 tabular-nums text-right whitespace-nowrap">RD$ ${ped.total}</td>
                            <td class="py-3 font-semibold text-[#C8102E] tabular-nums text-right whitespace-nowrap">+${ped.puntosGanados}</td>
                          </tr>
                        `
                          )
                          .join('')}
                      </tbody>
                    </table>
                  </div>`
            }
          </section>
        </div>
      </div>
    `;

    contenedor.querySelector('#btn-cerrar-sesion')?.addEventListener('click', () => {
      guardarSesionActual(null);
      renderClubBon();
    });

    contenedor.querySelector('#form-preferencias')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const saborSel = contenedor.querySelector('#perfil-sabor')?.value;
      const sucursalSel = contenedor.querySelector('#perfil-sucursal')?.value;
      const actualizado = {
        ...usuarioActivo,
        saborFavorito: saborSel,
        sucursalPreferida: sucursalSel,
      };
      guardarSesionActual(actualizado);
      guardarUsuariosRegistrados(
        usuarios.map((u) =>
          u.id === actualizado.id
            ? { ...u, saborFavorito: saborSel, sucursalPreferida: sucursalSel }
            : u
        )
      );
      mensajePerfil = 'Tus preferencias del Club Bon han sido actualizadas.';
      renderClubBon();
    });
    return;
  }

  contenedor.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div class="lg:col-span-5 space-y-5">
        <p class="text-xs font-semibold uppercase tracking-wider text-[#C8102E]">Gestión de usuarios · Club Bon</p>
        <h1 class="font-display text-3xl sm:text-4xl font-bold text-zinc-900">
          Únete al Club Bon y acumula puntos en cada pedido
        </h1>
        <p class="text-sm sm:text-base text-zinc-600 leading-relaxed">
          Al registrarte recibes 100 puntos de bienvenida, guardas tu sabor y sucursal
          preferida y mantienes un registro completo de tus órdenes realizadas.
        </p>

        <div class="bg-white border border-zinc-200 rounded-xl p-5 space-y-3">
          <h2 class="text-sm font-semibold text-zinc-900">Acceso rápido para evaluación</h2>
          <p class="text-xs text-zinc-600 leading-relaxed">
            Puedes crear una cuenta nueva en el formulario o probar inmediatamente la
            gestión de socio con nuestra cuenta precargada:
          </p>
          <div class="text-xs text-zinc-700 bg-zinc-50 border border-zinc-200 rounded-lg p-3 space-y-1">
            <p><strong>Correo:</strong> camila@clubbon.do</p>
            <p><strong>Contraseña:</strong> bon2026</p>
          </div>
          <button type="button" id="btn-demo-club" class="w-full py-2.5 px-4 min-h-[40px] bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer">
            Entrar con cuenta de demostración
          </button>
        </div>
      </div>

      <div class="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div class="grid grid-cols-2 gap-1 p-1 bg-zinc-100 rounded-lg" role="tablist" aria-label="Acceso de usuario">
          <button type="button" id="tab-login" role="tab" aria-selected="${pestana === 'login'}" class="py-2.5 min-h-[40px] text-sm font-semibold rounded-md transition-colors cursor-pointer ${
            pestana === 'login' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600 hover:text-zinc-900'
          }">
            Iniciar Sesión
          </button>
          <button type="button" id="tab-registro" role="tab" aria-selected="${pestana === 'registro'}" class="py-2.5 min-h-[40px] text-sm font-semibold rounded-md transition-colors cursor-pointer ${
            pestana === 'registro' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600 hover:text-zinc-900'
          }">
            Crear Cuenta
          </button>
        </div>

        ${
          pestana === 'login'
            ? `<form id="form-login" class="space-y-4">
                <div>
                  <label for="login-correo" class="block text-xs font-semibold text-zinc-700 mb-1">
                    Correo electrónico <span class="text-[#C8102E]">*</span>
                  </label>
                  <input id="login-correo" type="email" required placeholder="nombre@correo.com" class="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none" />
                </div>
                <div>
                  <label for="login-contrasena" class="block text-xs font-semibold text-zinc-700 mb-1">
                    Contraseña <span class="text-[#C8102E]">*</span>
                  </label>
                  <input id="login-contrasena" type="password" required placeholder="Ingresa tu contraseña" class="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none" />
                </div>
                ${
                  errorLogin
                    ? `<div role="alert" class="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">${escaparHTML(errorLogin)}</div>`
                    : ''
                }
                <button type="submit" class="w-full py-3 px-4 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer">
                  Iniciar sesión en Club Bon
                </button>
              </form>`
            : `<form id="form-registro" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label for="reg-nombre" class="block text-xs font-semibold text-zinc-700 mb-1">
                      Nombre completo <span class="text-[#C8102E]">*</span>
                    </label>
                    <input id="reg-nombre" type="text" required placeholder="Ej. Carlos Pérez" class="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none" />
                  </div>
                  <div>
                    <label for="reg-telefono" class="block text-xs font-semibold text-zinc-700 mb-1">
                      Teléfono <span class="text-[#C8102E]">*</span>
                    </label>
                    <input id="reg-telefono" type="tel" required placeholder="809-555-0100" class="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label for="reg-correo" class="block text-xs font-semibold text-zinc-700 mb-1">
                    Correo electrónico <span class="text-[#C8102E]">*</span>
                  </label>
                  <input id="reg-correo" type="email" required placeholder="usuario@correo.com" class="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none" />
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label for="reg-sabor" class="block text-xs font-semibold text-zinc-700 mb-1">Sabor favorito</label>
                    <select id="reg-sabor" class="w-full px-3 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none">
                      ${PRODUCTOS_BON.map((p) => `<option value="${escaparHTML(p.nombre)}">${escaparHTML(p.nombre)}</option>`).join('')}
                    </select>
                  </div>
                  <div>
                    <label for="reg-sucursal" class="block text-xs font-semibold text-zinc-700 mb-1">Sucursal habitual</label>
                    <select id="reg-sucursal" class="w-full px-3 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none">
                      ${SUCURSALES_BON.map((s) => `<option value="${escaparHTML(s.nombre)}">${escaparHTML(s.nombre)}</option>`).join('')}
                    </select>
                  </div>
                </div>
                <div>
                  <label for="reg-contrasena" class="block text-xs font-semibold text-zinc-700 mb-1">
                    Contraseña (mínimo 6 caracteres) <span class="text-[#C8102E]">*</span>
                  </label>
                  <input id="reg-contrasena" type="password" required minlength="6" placeholder="Crea una contraseña segura" class="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none" />
                </div>
                ${
                  erroresRegistro.length > 0
                    ? `<div role="alert" class="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 space-y-1">
                        ${erroresRegistro.map((err) => `<p>${escaparHTML(err)}</p>`).join('')}
                      </div>`
                    : ''
                }
                <button type="submit" class="w-full py-3 px-4 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer">
                  Registrarme y recibir 100 puntos
                </button>
              </form>`
        }
      </div>
    </div>
  `;

  contenedor.querySelector('#tab-login')?.addEventListener('click', () => {
    pestana = 'login';
    renderClubBon();
  });

  contenedor.querySelector('#tab-registro')?.addEventListener('click', () => {
    pestana = 'registro';
    renderClubBon();
  });

  contenedor.querySelector('#btn-demo-club')?.addEventListener('click', () => {
    const demo = usuarios[0];
    if (!demo) return;
    const { contrasena: _omitida, ...perfilPublico } = demo;
    guardarSesionActual(perfilPublico);
    renderClubBon();
  });

  contenedor.querySelector('#form-login')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const correo = (contenedor.querySelector('#login-correo')?.value || '').trim().toLowerCase();
    const pass = contenedor.querySelector('#login-contrasena')?.value || '';
    const encontrado = usuarios.find(
      (u) => u.correo.toLowerCase() === correo && u.contrasena === pass
    );
    if (!encontrado) {
      errorLogin = 'Correo o contraseña incorrectos. Verifica tus datos o usa la cuenta de demostración.';
      renderClubBon();
      return;
    }
    errorLogin = null;
    const { contrasena: _omitida, ...perfilPublico } = encontrado;
    guardarSesionActual(perfilPublico);
    renderClubBon();
  });

  contenedor.querySelector('#form-registro')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = (contenedor.querySelector('#reg-nombre')?.value || '').trim();
    const telefono = (contenedor.querySelector('#reg-telefono')?.value || '').trim();
    const correo = (contenedor.querySelector('#reg-correo')?.value || '').trim().toLowerCase();
    const sabor = contenedor.querySelector('#reg-sabor')?.value || PRODUCTOS_BON[0].nombre;
    const sucursal = contenedor.querySelector('#reg-sucursal')?.value || SUCURSALES_BON[0].nombre;
    const contrasena = contenedor.querySelector('#reg-contrasena')?.value || '';

    const errs = [];
    if (nombre.length < 2) errs.push('El nombre completo es obligatorio.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) errs.push('Ingresa un correo electrónico válido.');
    if (telefono.length < 7) errs.push('Ingresa un teléfono de al menos 7 dígitos.');
    if (contrasena.length < 6) errs.push('La contraseña debe tener al menos 6 caracteres.');
    if (usuarios.some((u) => u.correo.toLowerCase() === correo)) {
      errs.push('Ya existe una cuenta registrada con ese correo.');
    }

    if (errs.length > 0) {
      erroresRegistro = errs;
      renderClubBon();
      return;
    }

    erroresRegistro = [];
    const nuevo = {
      id: `bon-${Date.now()}`,
      nombre,
      correo,
      telefono,
      saborFavorito: sabor,
      sucursalPreferida: sucursal,
      puntos: 100,
      fechaRegistro: new Date().toLocaleDateString('es-DO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      contrasena,
    };

    guardarUsuariosRegistrados([...usuarios, nuevo]);
    const { contrasena: _omitida, ...perfilPublico } = nuevo;
    guardarSesionActual(perfilPublico);
    mostrarAviso(`Bienvenido al Club Bon, ${nombre}.`);
    renderClubBon();
  });
}

renderClubBon();
