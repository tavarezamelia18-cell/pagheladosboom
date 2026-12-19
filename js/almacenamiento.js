const KEYS = {
  CARRITO: 'helados_bon_carrito_v1',
  USUARIOS: 'helados_bon_usuarios_v1',
  SESION: 'helados_bon_sesion_v1',
  PEDIDOS: 'helados_bon_pedidos_v1',
  CONSULTAS: 'helados_bon_consultas_v1',
};

function leerJSON(clave, valorInicial) {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? JSON.parse(raw) : valorInicial;
  } catch {
    return valorInicial;
  }
}

function guardarJSON(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // Ignorar errores de cuota
  }
}

export function cargarCarrito() {
  return leerJSON(KEYS.CARRITO, []);
}

export function guardarCarrito(items) {
  guardarJSON(KEYS.CARRITO, items);
}

export function agregarItemAlCarrito(nuevoItem) {
  const actual = cargarCarrito();
  const existente = actual.find((i) => i.idItem === nuevoItem.idItem);
  let actualizado;
  if (existente) {
    actualizado = actual.map((i) =>
      i.idItem === nuevoItem.idItem
        ? { ...i, cantidad: i.cantidad + nuevoItem.cantidad }
        : i
    );
  } else {
    actualizado = [...actual, nuevoItem];
  }
  guardarCarrito(actualizado);
  window.dispatchEvent(new CustomEvent('bon:carrito-actualizado'));
  return actualizado;
}

export function cargarUsuariosRegistrados() {
  const usuarios = leerJSON(KEYS.USUARIOS, []);
  if (usuarios.length === 0) {
    const demoUser = {
      id: 'bon-demo-01',
      nombre: 'Camila Rodríguez',
      correo: 'camila@clubbon.do',
      telefono: '809-555-0190',
      saborFavorito: 'Macadamia Tostada',
      sucursalPreferida: 'Helados Bon — Plaza Naco',
      puntos: 240,
      fechaRegistro: '15 Dic 2026',
      contrasena: 'bon2026',
    };
    guardarJSON(KEYS.USUARIOS, [demoUser]);
    return [demoUser];
  }
  return usuarios;
}

export function guardarUsuariosRegistrados(usuarios) {
  guardarJSON(KEYS.USUARIOS, usuarios);
}

export function cargarSesionActual() {
  return leerJSON(KEYS.SESION, null);
}

export function guardarSesionActual(usuario) {
  guardarJSON(KEYS.SESION, usuario);
}

export function cargarPedidos() {
  return leerJSON(KEYS.PEDIDOS, []);
}

export function guardarPedidos(pedidos) {
  guardarJSON(KEYS.PEDIDOS, pedidos);
}

export function cargarConsultas() {
  return leerJSON(KEYS.CONSULTAS, []);
}

export function guardarConsultas(consultas) {
  guardarJSON(KEYS.CONSULTAS, consultas);
}
