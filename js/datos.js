export const IMAGEN_HERO_BON = '/img/hero-helados-bon.jpg';
export const IMAGEN_TRADICION_BON = '/img/heladeria-tradicion.jpg';

export const CATEGORIAS = [
  'Todos',
  'Clásicos',
  'Tropicales',
  'Especiales',
  'Postres y Potes',
];

export const PRODUCTOS_BON = [
  {
    id: 'fresa-leche',
    nombre: 'Fresa con Leche Condensada',
    categoria: 'Clásicos',
    descripcion:
      'Helado cremoso elaborado con fresas frescas de Constanza y vetas suaves de leche condensada.',
    ingredientes:
      'Leche fresca entera, pulpa de fresa natural, leche condensada, azúcar de caña y crema de leche.',
    alergenos: 'Contiene lácteos.',
    calorias: 210,
    precioBase: 165,
    presentaciones: [
      { etiqueta: '1 Bola', precio: 165 },
      { etiqueta: '2 Bolas', precio: 275 },
      { etiqueta: 'Pote 16 oz', precio: 495 },
    ],
    sinAzucarAnadida: false,
    destacado: true,
    etiquetaSutil: 'Favorito nacional',
    imagenUrl: '/img/fresa-crema.jpg',
    colorSabor: '#F6C5CE',
    colorAcentoSabor: '#C8102E',
  },
  {
    id: 'macadamia-caramelo',
    nombre: 'Macadamia Tostada',
    categoria: 'Especiales',
    descripcion:
      'Base aterciopelada de vainilla natural con trozos generosos de macadamia caramelizada y tostada.',
    ingredientes:
      'Crema láctea, nueces de macadamia tostadas, extracto de vainilla natural, caramelo artesanal.',
    alergenos: 'Contiene lácteos y frutos secos (macadamia).',
    calorias: 255,
    precioBase: 195,
    presentaciones: [
      { etiqueta: '1 Bola', precio: 195 },
      { etiqueta: '2 Bolas', precio: 325 },
      { etiqueta: 'Pote 16 oz', precio: 565 },
    ],
    sinAzucarAnadida: false,
    destacado: true,
    etiquetaSutil: 'Receta insignia',
    imagenUrl: '/img/macadamia-tostada.jpg',
    colorSabor: '#EFE1C6',
    colorAcentoSabor: '#B47B38',
  },
  {
    id: 'chocolate-cacao-rd',
    nombre: 'Chocolate Cacao Dominicano',
    categoria: 'Clásicos',
    descripcion:
      'Cacao fino de aroma cultivado en San Francisco de Macorís con nibs crujientes de chocolate oscuro.',
    ingredientes:
      'Leche fresca, pasta de cacao dominicano al 70%, cacao alcalinizado, nibs tostados.',
    alergenos: 'Contiene lácteos. Puede contener trazas de nueces.',
    calorias: 230,
    precioBase: 175,
    presentaciones: [
      { etiqueta: '1 Bola', precio: 175 },
      { etiqueta: '2 Bolas', precio: 290 },
      { etiqueta: 'Pote 16 oz', precio: 515 },
    ],
    sinAzucarAnadida: false,
    destacado: true,
    etiquetaSutil: 'Cacao 70%',
    imagenUrl: '/img/chocolate-cacao.jpg',
    colorSabor: '#5B3A29',
    colorAcentoSabor: '#2E1A11',
  },
  {
    id: 'mango-chinola',
    nombre: 'Sorbete Mango Banilejo & Chinola',
    categoria: 'Tropicales',
    descripcion:
      'Sorbete ligero de mango maduro de Baní equilibrado con el punto cítrico de la chinola caribeña.',
    ingredientes:
      'Puré de mango Banilejo (55%), jugo natural de chinola, agua purificada y fibra vegetal.',
    alergenos: 'Libre de lácteos y gluten.',
    calorias: 120,
    precioBase: 165,
    presentaciones: [
      { etiqueta: '1 Bola', precio: 165 },
      { etiqueta: '2 Bolas', precio: 270 },
      { etiqueta: 'Pote 16 oz', precio: 480 },
    ],
    sinAzucarAnadida: true,
    destacado: true,
    etiquetaSutil: 'Sin lácteos',
    imagenUrl: '/img/mango-tropical.jpg',
    colorSabor: '#F7C948',
    colorAcentoSabor: '#D97706',
  },
  {
    id: 'bizcocho-vainilla',
    nombre: 'Bizcocho Dominicano',
    categoria: 'Especiales',
    descripcion:
      'Inspirado en el tradicional bizcocho de cumpleaños con suaves trozos de masa esponjosa y suspiro.',
    ingredientes:
      'Leche entera, crema, trozos de bizcocho de vainilla horneado, ralladura de limón y almendra.',
    alergenos: 'Contiene lácteos, gluten y huevo.',
    calorias: 245,
    precioBase: 185,
    presentaciones: [
      { etiqueta: '1 Bola', precio: 185 },
      { etiqueta: '2 Bolas', precio: 305 },
      { etiqueta: 'Pote 16 oz', precio: 540 },
    ],
    sinAzucarAnadida: false,
    etiquetaSutil: 'Edición festiva',
    colorSabor: '#F9E7B2',
    colorAcentoSabor: '#C58F2B',
  },
  {
    id: 'coco-cremoso',
    nombre: 'Coco Caribeño Cremoso',
    categoria: 'Tropicales',
    descripcion:
      'Preparado con crema natural de coco de Samaná y delicadas lascas de coco rallado tostado.',
    ingredientes:
      'Leche de coco natural, leche descremada, coco rallado tostado y esencia natural.',
    alergenos: 'Contiene lácteos.',
    calorias: 205,
    precioBase: 170,
    presentaciones: [
      { etiqueta: '1 Bola', precio: 170 },
      { etiqueta: '2 Bolas', precio: 280 },
      { etiqueta: 'Pote 16 oz', precio: 495 },
    ],
    sinAzucarAnadida: false,
    etiquetaSutil: 'Fruta local',
    colorSabor: '#F4F1EA',
    colorAcentoSabor: '#8C7A6B',
  },
  {
    id: 'ron-pasas',
    nombre: 'Ron Añejo con Pasas',
    categoria: 'Clásicos',
    descripcion:
      'Clásico adulto con pasas jugosas maceradas lentamente y notas cálidas de vainilla especiada.',
    ingredientes:
      'Crema de leche, pasas negras maceradas, aroma de ron añejo dominicano y vainilla.',
    alergenos: 'Contiene lácteos.',
    calorias: 220,
    precioBase: 180,
    presentaciones: [
      { etiqueta: '1 Bola', precio: 180 },
      { etiqueta: '2 Bolas', precio: 295 },
      { etiqueta: 'Pote 16 oz', precio: 525 },
    ],
    sinAzucarAnadida: false,
    etiquetaSutil: 'Tradición 1972',
    colorSabor: '#E5D3B3',
    colorAcentoSabor: '#6F4E37',
  },
  {
    id: 'fresa-sin-azucar',
    nombre: 'Fresa Ligera Sin Azúcar',
    categoria: 'Tropicales',
    descripcion:
      'Todo el sabor de la fresa fresca endulzado naturalmente con estevia para quienes cuidan su consumo.',
    ingredientes:
      'Leche descremada, pulpa de fresa natural, fibra prebiótica y extracto de hoja de estevia.',
    alergenos: 'Contiene lácteos.',
    calorias: 105,
    precioBase: 185,
    presentaciones: [
      { etiqueta: '1 Bola', precio: 185 },
      { etiqueta: '2 Bolas', precio: 300 },
      { etiqueta: 'Pote 16 oz', precio: 530 },
    ],
    sinAzucarAnadida: true,
    etiquetaSutil: 'Sin azúcar añadida',
    colorSabor: '#F3B0BE',
    colorAcentoSabor: '#B91C2C',
  },
  {
    id: 'medio-galon-familiar',
    nombre: 'Medio Galón Familiar Mixto',
    categoria: 'Postres y Potes',
    descripcion:
      'Envase térmico de 64 oz para compartir en casa, combinando Vainilla, Chocolate Cacao y Fresa.',
    ingredientes:
      'Selección triple de crema láctea fresca, cacao dominicano y pulpa natural de fresa.',
    alergenos: 'Contiene lácteos.',
    calorias: 195,
    precioBase: 890,
    presentaciones: [
      { etiqueta: 'Medio Galón (64 oz)', precio: 890 },
      { etiqueta: 'Galón Completo', precio: 1590 },
    ],
    sinAzucarAnadida: false,
    etiquetaSutil: 'Para compartir',
    colorSabor: '#E8D5C4',
    colorAcentoSabor: '#C8102E',
  },
];

export const ENVASES_ARMADOR = [
  { id: 'barquilla', nombre: 'Barquilla Clásica', precioExtra: 0, descripcion: 'Cono crujiente recién horneado' },
  { id: 'waffle', nombre: 'Canasta de Waffle', precioExtra: 65, descripcion: 'Waffle dorado artesanal' },
  { id: 'vasito', nombre: 'Vasito Térmico', precioExtra: 0, descripcion: 'Incluye cucharilla biodegradable' },
];

export const SIROPES_ARMADOR = [
  { id: 'ninguno', nombre: 'Sin sirope', precioExtra: 0, descripcion: 'Disfruta el sabor puro' },
  { id: 'chocolate', nombre: 'Sirope de Chocolate', precioExtra: 35, descripcion: 'Fudge tibio de cacao' },
  { id: 'caramelo', nombre: 'Caramelo Salado', precioExtra: 40, descripcion: 'Toque dorado de mantequilla' },
  { id: 'fresa', nombre: 'Jalea de Fresa', precioExtra: 35, descripcion: 'Reducción de fruta natural' },
];

export const TOPPINGS_ARMADOR = [
  { id: 'ninguno', nombre: 'Sin topping', precioExtra: 0, descripcion: 'Presentación clásica' },
  { id: 'mani', nombre: 'Maní Triturado', precioExtra: 45, descripcion: 'Tostado crujiente' },
  { id: 'chispas', nombre: 'Chispas de Chocolate', precioExtra: 45, descripcion: 'Cacao semiamargo' },
  { id: 'coco', nombre: 'Coco Rallado', precioExtra: 40, descripcion: 'Lascas naturales' },
];

export const SUCURSALES_BON = [
  {
    id: 'naco',
    nombre: 'Helados Bon — Plaza Naco',
    ciudad: 'Santo Domingo',
    direccion: 'Av. Tiradentes esq. Fantino Falco, Ensanche Naco',
    horario: 'Lunes a Domingo · 10:00 a.m. – 10:00 p.m.',
    telefono: '(809) 555-0142',
  },
  {
    id: 'zona-colonial',
    nombre: 'Helados Bon — El Conde',
    ciudad: 'Santo Domingo',
    direccion: 'Calle El Conde #204, Ciudad Colonial',
    horario: 'Lunes a Domingo · 9:30 a.m. – 10:30 p.m.',
    telefono: '(809) 555-0188',
  },
  {
    id: 'santiago',
    nombre: 'Helados Bon — Monumento',
    ciudad: 'Santiago de los Caballeros',
    direccion: 'Av. Las Carreras esq. Calle Del Sol',
    horario: 'Lunes a Domingo · 10:00 a.m. – 10:00 p.m.',
    telefono: '(809) 555-0231',
  },
  {
    id: 'bavaro',
    nombre: 'Helados Bon — Downtown Punta Cana',
    ciudad: 'Punta Cana',
    direccion: 'Blvd. Turístico del Este, Local 14',
    horario: 'Lunes a Domingo · 11:00 a.m. – 11:00 p.m.',
    telefono: '(809) 555-0319',
  },
];
