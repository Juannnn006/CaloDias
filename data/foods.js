/**
 * Base de datos de alimentos comunes para CaloDías.
 * Cada alimento tiene: nombre, calorías (por porción), porción, categoría y emoji.
 * Calorías aproximadas basadas en fuentes nutricionales estándar.
 */
const FOOD_DATABASE = [
  // ── Frutas ──
  { nombre: "Manzana", calorias: 95, porcion: "1 unidad (180g)", categoria: "frutas", emoji: "🍎" },
  { nombre: "Plátano", calorias: 105, porcion: "1 unidad (120g)", categoria: "frutas", emoji: "🍌" },
  { nombre: "Naranja", calorias: 62, porcion: "1 unidad (130g)", categoria: "frutas", emoji: "🍊" },
  { nombre: "Fresas", calorias: 49, porcion: "1 taza (150g)", categoria: "frutas", emoji: "🍓" },
  { nombre: "Uvas", calorias: 104, porcion: "1 taza (150g)", categoria: "frutas", emoji: "🍇" },
  { nombre: "Sandía", calorias: 86, porcion: "2 tazas (300g)", categoria: "frutas", emoji: "🍉" },
  { nombre: "Piña", calorias: 82, porcion: "1 taza (165g)", categoria: "frutas", emoji: "🍍" },
  { nombre: "Melocotón", calorias: 59, porcion: "1 unidad (150g)", categoria: "frutas", emoji: "🍑" },
  { nombre: "Pera", calorias: 101, porcion: "1 unidad (180g)", categoria: "frutas", emoji: "🍐" },
  { nombre: "Kiwi", calorias: 42, porcion: "1 unidad (70g)", categoria: "frutas", emoji: "🥝" },
  { nombre: "Mango", calorias: 99, porcion: "1 taza (165g)", categoria: "frutas", emoji: "🥭" },
  { nombre: "Cereza", calorias: 77, porcion: "1 taza (140g)", categoria: "frutas", emoji: "🍒" },
  { nombre: "Aguacate", calorias: 240, porcion: "1 unidad (150g)", categoria: "frutas", emoji: "🥑" },

  // ── Verduras ──
  { nombre: "Lechuga", calorias: 5, porcion: "1 taza (36g)", categoria: "verduras", emoji: "🥬" },
  { nombre: "Tomate", calorias: 22, porcion: "1 unidad (125g)", categoria: "verduras", emoji: "🍅" },
  { nombre: "Zanahoria", calorias: 25, porcion: "1 unidad (60g)", categoria: "verduras", emoji: "🥕" },
  { nombre: "Brócoli", calorias: 55, porcion: "1 taza (160g)", categoria: "verduras", emoji: "🥦" },
  { nombre: "Espinacas", calorias: 7, porcion: "1 taza (30g)", categoria: "verduras", emoji: "🥬" },
  { nombre: "Pimiento", calorias: 30, porcion: "1 unidad (120g)", categoria: "verduras", emoji: "🫑" },
  { nombre: "Cebolla", calorias: 44, porcion: "1 unidad (110g)", categoria: "verduras", emoji: "🧅" },
  { nombre: "Pepino", calorias: 16, porcion: "1/2 unidad (150g)", categoria: "verduras", emoji: "🥒" },
  { nombre: "Calabacín", calorias: 33, porcion: "1 unidad (200g)", categoria: "verduras", emoji: "🥒" },
  { nombre: "Champiñones", calorias: 15, porcion: "1 taza (70g)", categoria: "verduras", emoji: "🍄" },
  { nombre: "Patata", calorias: 161, porcion: "1 unidad (210g)", categoria: "verduras", emoji: "🥔" },
  { nombre: "Boniato", calorias: 112, porcion: "1 unidad (130g)", categoria: "verduras", emoji: "🍠" },
  { nombre: "Berenjena", calorias: 35, porcion: "1 taza (100g)", categoria: "verduras", emoji: "🍆" },
  { nombre: "Maíz", calorias: 88, porcion: "1 mazorca (100g)", categoria: "verduras", emoji: "🌽" },

  // ── Proteínas ──
  { nombre: "Pechuga de pollo", calorias: 165, porcion: "100g", categoria: "proteinas", emoji: "🍗" },
  { nombre: "Muslo de pollo", calorias: 209, porcion: "100g", categoria: "proteinas", emoji: "🍗" },
  { nombre: "Ternera (filete)", calorias: 271, porcion: "100g", categoria: "proteinas", emoji: "🥩" },
  { nombre: "Cerdo (lomo)", calorias: 242, porcion: "100g", categoria: "proteinas", emoji: "🥩" },
  { nombre: "Salmón", calorias: 208, porcion: "100g", categoria: "proteinas", emoji: "🐟" },
  { nombre: "Atún (lata)", calorias: 116, porcion: "1 lata (80g)", categoria: "proteinas", emoji: "🐟" },
  { nombre: "Merluza", calorias: 82, porcion: "100g", categoria: "proteinas", emoji: "🐟" },
  { nombre: "Gambas", calorias: 85, porcion: "100g", categoria: "proteinas", emoji: "🦐" },
  { nombre: "Huevo cocido", calorias: 78, porcion: "1 unidad (50g)", categoria: "proteinas", emoji: "🥚" },
  { nombre: "Huevo frito", calorias: 90, porcion: "1 unidad (50g)", categoria: "proteinas", emoji: "🍳" },
  { nombre: "Tofu", calorias: 144, porcion: "100g", categoria: "proteinas", emoji: "🧊" },
  { nombre: "Pavo", calorias: 135, porcion: "100g", categoria: "proteinas", emoji: "🦃" },
  { nombre: "Jamón serrano", calorias: 195, porcion: "50g (4 lonchas)", categoria: "proteinas", emoji: "🥓" },
  { nombre: "Jamón york", calorias: 62, porcion: "50g (2 lonchas)", categoria: "proteinas", emoji: "🥓" },

  // ── Lácteos ──
  { nombre: "Leche entera", calorias: 149, porcion: "1 vaso (250ml)", categoria: "lacteos", emoji: "🥛" },
  { nombre: "Leche desnatada", calorias: 83, porcion: "1 vaso (250ml)", categoria: "lacteos", emoji: "🥛" },
  { nombre: "Yogur natural", calorias: 100, porcion: "1 unidad (125g)", categoria: "lacteos", emoji: "🥛" },
  { nombre: "Yogur griego", calorias: 130, porcion: "1 unidad (125g)", categoria: "lacteos", emoji: "🥛" },
  { nombre: "Queso fresco", calorias: 175, porcion: "100g", categoria: "lacteos", emoji: "🧀" },
  { nombre: "Queso curado", calorias: 390, porcion: "100g", categoria: "lacteos", emoji: "🧀" },
  { nombre: "Queso manchego", calorias: 370, porcion: "100g", categoria: "lacteos", emoji: "🧀" },
  { nombre: "Mantequilla", calorias: 102, porcion: "1 cda (14g)", categoria: "lacteos", emoji: "🧈" },

  // ── Cereales y Pan ──
  { nombre: "Arroz blanco", calorias: 206, porcion: "1 taza cocido (160g)", categoria: "cereales", emoji: "🍚" },
  { nombre: "Arroz integral", calorias: 218, porcion: "1 taza cocido (160g)", categoria: "cereales", emoji: "🍚" },
  { nombre: "Pan blanco", calorias: 79, porcion: "1 rebanada (30g)", categoria: "cereales", emoji: "🍞" },
  { nombre: "Pan integral", calorias: 69, porcion: "1 rebanada (30g)", categoria: "cereales", emoji: "🍞" },
  { nombre: "Pasta", calorias: 220, porcion: "1 taza cocida (140g)", categoria: "cereales", emoji: "🍝" },
  { nombre: "Avena", calorias: 150, porcion: "1/2 taza (40g)", categoria: "cereales", emoji: "🥣" },
  { nombre: "Cereales de desayuno", calorias: 110, porcion: "30g", categoria: "cereales", emoji: "🥣" },
  { nombre: "Tortilla de maíz", calorias: 52, porcion: "1 unidad (25g)", categoria: "cereales", emoji: "🫓" },
  { nombre: "Tostada", calorias: 64, porcion: "1 unidad (15g)", categoria: "cereales", emoji: "🍞" },
  { nombre: "Galletas María", calorias: 44, porcion: "1 unidad (10g)", categoria: "cereales", emoji: "🍪" },

  // ── Legumbres ──
  { nombre: "Lentejas", calorias: 230, porcion: "1 taza cocida (200g)", categoria: "legumbres", emoji: "🫘" },
  { nombre: "Garbanzos", calorias: 269, porcion: "1 taza cocida (164g)", categoria: "legumbres", emoji: "🫘" },
  { nombre: "Judías blancas", calorias: 225, porcion: "1 taza cocida (180g)", categoria: "legumbres", emoji: "🫘" },
  { nombre: "Guisantes", calorias: 118, porcion: "1 taza (160g)", categoria: "legumbres", emoji: "🫛" },

  // ── Snacks y Dulces ──
  { nombre: "Almendras", calorias: 164, porcion: "30g (23 unidades)", categoria: "snacks", emoji: "🥜" },
  { nombre: "Nueces", calorias: 185, porcion: "30g (7 unidades)", categoria: "snacks", emoji: "🥜" },
  { nombre: "Chocolate negro", calorias: 170, porcion: "30g", categoria: "snacks", emoji: "🍫" },
  { nombre: "Chocolate con leche", calorias: 153, porcion: "30g", categoria: "snacks", emoji: "🍫" },
  { nombre: "Patatas fritas", calorias: 152, porcion: "30g", categoria: "snacks", emoji: "🍟" },
  { nombre: "Palomitas", calorias: 93, porcion: "3 tazas (30g)", categoria: "snacks", emoji: "🍿" },
  { nombre: "Croissant", calorias: 231, porcion: "1 unidad (60g)", categoria: "snacks", emoji: "🥐" },
  { nombre: "Magdalena", calorias: 174, porcion: "1 unidad (50g)", categoria: "snacks", emoji: "🧁" },
  { nombre: "Helado", calorias: 207, porcion: "1 taza (133g)", categoria: "snacks", emoji: "🍨" },
  { nombre: "Tarta", calorias: 260, porcion: "1 porción (100g)", categoria: "snacks", emoji: "🍰" },

  // ── Comidas Preparadas ──
  { nombre: "Pizza margarita", calorias: 266, porcion: "1 porción (120g)", categoria: "preparados", emoji: "🍕" },
  { nombre: "Hamburguesa", calorias: 354, porcion: "1 unidad (150g)", categoria: "preparados", emoji: "🍔" },
  { nombre: "Bocadillo de jamón", calorias: 350, porcion: "1 unidad", categoria: "preparados", emoji: "🥖" },
  { nombre: "Tortilla española", calorias: 180, porcion: "1 porción (120g)", categoria: "preparados", emoji: "🥘" },
  { nombre: "Ensalada César", calorias: 190, porcion: "1 plato (200g)", categoria: "preparados", emoji: "🥗" },
  { nombre: "Sopa de verduras", calorias: 80, porcion: "1 plato (300ml)", categoria: "preparados", emoji: "🍲" },
  { nombre: "Croquetas", calorias: 65, porcion: "1 unidad (30g)", categoria: "preparados", emoji: "🥘" },
  { nombre: "Empanada", calorias: 280, porcion: "1 unidad (100g)", categoria: "preparados", emoji: "🥟" },

  // ── Bebidas ──
  { nombre: "Agua", calorias: 0, porcion: "1 vaso (250ml)", categoria: "bebidas", emoji: "💧" },
  { nombre: "Café solo", calorias: 2, porcion: "1 taza (240ml)", categoria: "bebidas", emoji: "☕" },
  { nombre: "Café con leche", calorias: 67, porcion: "1 taza (240ml)", categoria: "bebidas", emoji: "☕" },
  { nombre: "Té", calorias: 2, porcion: "1 taza (240ml)", categoria: "bebidas", emoji: "🍵" },
  { nombre: "Zumo de naranja", calorias: 112, porcion: "1 vaso (250ml)", categoria: "bebidas", emoji: "🧃" },
  { nombre: "Coca-Cola", calorias: 139, porcion: "1 lata (330ml)", categoria: "bebidas", emoji: "🥤" },
  { nombre: "Cerveza", calorias: 153, porcion: "1 caña (330ml)", categoria: "bebidas", emoji: "🍺" },
  { nombre: "Vino tinto", calorias: 125, porcion: "1 copa (150ml)", categoria: "bebidas", emoji: "🍷" },
  { nombre: "Batido de proteínas", calorias: 120, porcion: "1 servicio (30g)", categoria: "bebidas", emoji: "🥤" },

  // ── Salsas y Condimentos ──
  { nombre: "Aceite de oliva", calorias: 119, porcion: "1 cda (14ml)", categoria: "salsas", emoji: "🫒" },
  { nombre: "Ketchup", calorias: 20, porcion: "1 cda (15g)", categoria: "salsas", emoji: "🍅" },
  { nombre: "Mayonesa", calorias: 94, porcion: "1 cda (14g)", categoria: "salsas", emoji: "🥫" },
  { nombre: "Miel", calorias: 64, porcion: "1 cda (21g)", categoria: "salsas", emoji: "🍯" },
  { nombre: "Azúcar", calorias: 16, porcion: "1 cdta (4g)", categoria: "salsas", emoji: "🧂" },
  { nombre: "Mermelada", calorias: 56, porcion: "1 cda (20g)", categoria: "salsas", emoji: "🫙" },
];

/**
 * Actividades predefinidas con calorías quemadas por minuto (promedio).
 */
const ACTIVITY_DATABASE = [
  { nombre: "Caminar", caloriasMin: 4, emoji: "🚶" },
  { nombre: "Correr", caloriasMin: 10, emoji: "🏃" },
  { nombre: "Ciclismo", caloriasMin: 8, emoji: "🚴" },
  { nombre: "Natación", caloriasMin: 9, emoji: "🏊" },
  { nombre: "Gimnasio (pesas)", caloriasMin: 6, emoji: "🏋️" },
  { nombre: "Yoga", caloriasMin: 3, emoji: "🧘" },
  { nombre: "Fútbol", caloriasMin: 9, emoji: "⚽" },
  { nombre: "Baloncesto", caloriasMin: 8, emoji: "🏀" },
  { nombre: "Tenis", caloriasMin: 7, emoji: "🎾" },
  { nombre: "Baile", caloriasMin: 6, emoji: "💃" },
  { nombre: "Senderismo", caloriasMin: 7, emoji: "🥾" },
  { nombre: "Escalada", caloriasMin: 8, emoji: "🧗" },
  { nombre: "Patinaje", caloriasMin: 5, emoji: "⛸️" },
  { nombre: "Boxeo", caloriasMin: 10, emoji: "🥊" },
  { nombre: "Pilates", caloriasMin: 4, emoji: "🤸" },
  { nombre: "Saltar la cuerda", caloriasMin: 12, emoji: "🪢" },
  { nombre: "Elíptica", caloriasMin: 7, emoji: "🏃" },
  { nombre: "Remo", caloriasMin: 8, emoji: "🚣" },
  { nombre: "Artes marciales", caloriasMin: 10, emoji: "🥋" },
  { nombre: "Limpieza del hogar", caloriasMin: 3, emoji: "🧹" },
];

/** Categorías con su emoji y nombre legible */
const FOOD_CATEGORIES = {
  frutas: { nombre: "Frutas", emoji: "🍎" },
  verduras: { nombre: "Verduras", emoji: "🥬" },
  proteinas: { nombre: "Proteínas", emoji: "🥩" },
  lacteos: { nombre: "Lácteos", emoji: "🧀" },
  cereales: { nombre: "Cereales y Pan", emoji: "🍞" },
  legumbres: { nombre: "Legumbres", emoji: "🫘" },
  snacks: { nombre: "Snacks y Dulces", emoji: "🍫" },
  preparados: { nombre: "Preparados", emoji: "🍕" },
  bebidas: { nombre: "Bebidas", emoji: "☕" },
  salsas: { nombre: "Salsas", emoji: "🫒" },
};

/** Categorías de comida del día */
const MEAL_CATEGORIES = [
  { id: "desayuno", nombre: "Desayuno", emoji: "🌅", horaInicio: 6, horaFin: 11 },
  { id: "almuerzo", nombre: "Almuerzo", emoji: "☀️", horaInicio: 11, horaFin: 16 },
  { id: "merienda", nombre: "Merienda", emoji: "🍎", horaInicio: 16, horaFin: 20 },
  { id: "cena", nombre: "Cena", emoji: "🌙", horaInicio: 20, horaFin: 23 },
];
