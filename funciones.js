// ==========================================================================
// CRHS TECHNOLOGY - SISTEMA DE COMERCIO ELECTRÓNICO (JavaScript)
// Universidad de Panamá - Facultad de Informática
// Asignatura: Programación para Web - Semestral II Semestre 2026
// Proyecto: Carolyn Herrera | Docente: Magíster Alma V. Bosquez
// Teléfono: 6548-2658
// ==========================================================================

const TASA_ITBMS = 0.07;

// Estado independiente del acordeón: todas las categorías inician cerradas.
const categoriasExpandidas = new Set();

// ==========================================
// 1. CATÁLOGO Y CATEGORÍAS BASE (50 productos, 10 por categoría)
// ==========================================
const CATEGORIAS_DEFAULT = [
    {
        id: "computadores", nombre: "Computadores", icono: "💻",
        subcategorias: [
            { id: "general", nombre: "Todos los productos" },
            { id: "laptops", nombre: "Laptops" },
            { id: "escritorio", nombre: "Computadoras de escritorio" },
            { id: "monitores", nombre: "Monitores" },
            { id: "tablets", nombre: "Tablets" },
            { id: "almacenamiento", nombre: "Almacenamiento" }
        ]
    },
    {
        id: "celulares", nombre: "Celulares", icono: "📱",
        subcategorias: [
            { id: "general", nombre: "Todos los productos" },
            { id: "android", nombre: "Smartphones Android" },
            { id: "iphone", nombre: "iPhone" },
            { id: "tablets-moviles", nombre: "Tablets" },
            { id: "wearables", nombre: "Relojes inteligentes" }
        ]
    },
    {
        id: "audio-video", nombre: "Audio y video", icono: "🎧",
        subcategorias: [
            { id: "general", nombre: "Todos los productos" },
            { id: "audifonos", nombre: "Audífonos y auriculares" },
            { id: "parlantes", nombre: "Parlantes y sonido" },
            { id: "microfonos", nombre: "Micrófonos" },
            { id: "camaras", nombre: "Cámaras y webcams" },
            { id: "proyeccion", nombre: "Proyectores e iluminación" }
        ]
    },
    {
        id: "impresion-redes", nombre: "Impresión y redes", icono: "🖨️",
        subcategorias: [
            { id: "general", nombre: "Todos los productos" },
            { id: "impresoras", nombre: "Impresoras" },
            { id: "tintas-toner", nombre: "Tintas y tóner" },
            { id: "routers", nombre: "Routers y Wi-Fi" },
            { id: "redes-cables", nombre: "Cables y switches" }
        ]
    },
    {
        id: "accesorios", nombre: "Accesorios", icono: "🔌",
        subcategorias: [
            { id: "general", nombre: "Todos los productos" },
            { id: "perifericos", nombre: "Teclados y mouse" },
            { id: "cables-cargadores", nombre: "Cables y cargadores" },
            { id: "almacenamiento-ext", nombre: "Memorias y discos" },
            { id: "soportes", nombre: "Soportes y complementos" }
        ]
    }
];

function detectarSubcategoria(producto) {
    const n = (producto.nombre || "").toLowerCase();
    const cat = producto.categoria;
    const reglas = {
        computadores: [
            [/laptop|portatil|portátil/, "laptops", "Laptops"],
            [/computadora de escritorio|mini pc/, "escritorio", "Computadoras de escritorio"],
            [/monitor/, "monitores", "Monitores"],
            [/tablet/, "tablets", "Tablets"],
            [/ssd|disco/, "almacenamiento", "Almacenamiento"]
        ],
        celulares: [
            [/iphone/, "iphone", "iPhone"],
            [/reloj inteligente/, "wearables", "Relojes inteligentes"],
            [/tablet/, "tablets-moviles", "Tablets"],
            [/samsung|xiaomi|motorola|pixel|google/, "android", "Smartphones Android"]
        ],
        "audio-video": [
            [/aud[ií]fonos|auriculares/, "audifonos", "Audífonos y auriculares"],
            [/parlante|barra de sonido/, "parlantes", "Parlantes y sonido"],
            [/micr[oó]fono/, "microfonos", "Micrófonos"],
            [/c[aá]mara|web/, "camaras", "Cámaras y webcams"],
            [/proyector|aro de luz/, "proyeccion", "Proyectores e iluminación"]
        ],
        "impresion-redes": [
            [/impresora/, "impresoras", "Impresoras"],
            [/t[oó]ner|cartucho|tinta/, "tintas-toner", "Tintas y tóner"],
            [/router|wi-fi|wifi|repetidor|punto de acceso/, "routers", "Routers y Wi-Fi"],
            [/switch|cable de red|ethernet/, "redes-cables", "Cables y switches"]
        ],
        accesorios: [
            [/teclado|mouse/, "perifericos", "Teclados y mouse"],
            [/cable|cargador|hub usb/, "cables-cargadores", "Cables y cargadores"],
            [/memoria usb|ssd externo|disco ssd/, "almacenamiento-ext", "Memorias y discos"],
            [/base refrigerante|mochila|soporte/, "soportes", "Soportes y complementos"]
        ]
    };
    for (const [regex, id, nombre] of (reglas[cat] || [])) {
        if (regex.test(n)) return { id, nombre };
    }
    return { id: "general", nombre: "Todos los productos" };
}


const PRODUCTOS_DEFAULT = [
    {
        "id": 1,
        "nombre": "Laptop Lenovo IdeaPad",
        "marca": "Multimarca",
        "categoria": "computadores",
        "categoriaNombre": "Computadores",
        "precio": 650,
        "stock": 12,
        "descripcion": "Portátil versátil para estudiar y trabajar.",
        "imagen": "imagenes/laptoplenovo.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 2,
        "nombre": "Laptop HP 15",
        "marca": "Multimarca",
        "categoria": "computadores",
        "categoriaNombre": "Computadores",
        "precio": 720,
        "stock": 13,
        "descripcion": "Computadora portátil para tareas y productividad.",
        "imagen": "imagenes/laptop.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 3,
        "nombre": "Computadora de escritorio",
        "marca": "Multimarca",
        "categoria": "computadores",
        "categoriaNombre": "Computadores",
        "precio": 580,
        "stock": 14,
        "descripcion": "Equipo de escritorio para hogar y oficina.",
        "imagen": "imagenes/computadoradeescritorio.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 4,
        "nombre": "Monitor Samsung",
        "marca": "Multimarca",
        "categoria": "computadores",
        "categoriaNombre": "Computadores",
        "precio": 180,
        "stock": 15,
        "descripcion": "Pantalla para trabajar y disfrutar contenido.",
        "imagen": "imagenes/monitor.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 5,
        "nombre": "Tablet educativa",
        "marca": "Multimarca",
        "categoria": "computadores",
        "categoriaNombre": "Computadores",
        "precio": 210,
        "stock": 16,
        "descripcion": "Dispositivo portátil para clases y lectura.",
        "imagen": "imagenes/tablet.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 6,
        "nombre": "Laptop ASUS VivoBook",
        "marca": "Multimarca",
        "categoria": "computadores",
        "categoriaNombre": "Computadores",
        "precio": 690,
        "stock": 17,
        "descripcion": "Portátil ligera para uso diario.",
        "imagen": "imagenes/Laptop ASUS VivoBook.avif",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 7,
        "nombre": "Laptop Dell Inspiron",
        "marca": "Multimarca",
        "categoria": "computadores",
        "categoriaNombre": "Computadores",
        "precio": 735,
        "stock": 10,
        "descripcion": "Equipo confiable para trabajo y estudio.",
        "imagen": "imagenes/Laptop Dell Inspiron.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 8,
        "nombre": "Monitor LED 24 pulgadas",
        "marca": "Multimarca",
        "categoria": "computadores",
        "categoriaNombre": "Computadores",
        "precio": 155,
        "stock": 11,
        "descripcion": "Monitor LED para oficina y entretenimiento.",
        "imagen": "imagenes/Monitor LED 24 pulgadas.avif",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 9,
        "nombre": "Mini PC de oficina",
        "marca": "Multimarca",
        "categoria": "computadores",
        "categoriaNombre": "Computadores",
        "precio": 390,
        "stock": 12,
        "descripcion": "Computadora compacta para espacios reducidos.",
        "imagen": "imagenes/Mini PC de oficina.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 10,
        "nombre": "Disco SSD interno 1 TB",
        "marca": "Multimarca",
        "categoria": "computadores",
        "categoriaNombre": "Computadores",
        "precio": 95,
        "stock": 13,
        "descripcion": "Unidad de estado sólido para ampliar almacenamiento.",
        "imagen": "imagenes/Disco SSD interno 1 TB.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 11,
        "nombre": "Samsung Galaxy A55",
        "marca": "Samsung",
        "categoria": "celulares",
        "categoriaNombre": "Celulares",
        "precio": 420,
        "stock": 14,
        "descripcion": "Smartphone con pantalla amplia y gran rendimiento.",
        "imagen": "imagenes/celular.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 12,
        "nombre": "iPhone 15",
        "marca": "iPhone",
        "categoria": "celulares",
        "categoriaNombre": "Celulares",
        "precio": 850,
        "stock": 15,
        "descripcion": "Teléfono inteligente para fotografía y productividad.",
        "imagen": "imagenes/iphone15.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 13,
        "nombre": "Xiaomi Redmi Note",
        "marca": "Xiaomi",
        "categoria": "celulares",
        "categoriaNombre": "Celulares",
        "precio": 280,
        "stock": 16,
        "descripcion": "Celular práctico para comunicación y entretenimiento.",
        "imagen": "imagenes/xiaomiredminote.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 14,
        "nombre": "Samsung Galaxy A15",
        "marca": "Samsung",
        "categoria": "celulares",
        "categoriaNombre": "Celulares",
        "precio": 165,
        "stock": 17,
        "descripcion": "Celular funcional para el uso cotidiano.",
        "imagen": "imagenes/Samsung Galaxy A15.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 15,
        "nombre": "iPhone 13",
        "marca": "iPhone",
        "categoria": "celulares",
        "categoriaNombre": "Celulares",
        "precio": 520,
        "stock": 10,
        "descripcion": "Smartphone con cámara avanzada y alto rendimiento.",
        "imagen": "imagenes/iPhone 13.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 16,
        "nombre": "Xiaomi Redmi 13C",
        "marca": "Xiaomi",
        "categoria": "celulares",
        "categoriaNombre": "Celulares",
        "precio": 135,
        "stock": 11,
        "descripcion": "Celular accesible para tus tareas diarias.",
        "imagen": "imagenes/Xiaomi Redmi 13C.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 17,
        "nombre": "Motorola Moto G54",
        "marca": "Motorola",
        "categoria": "celulares",
        "categoriaNombre": "Celulares",
        "precio": 190,
        "stock": 12,
        "descripcion": "Smartphone con conectividad y batería duradera.",
        "imagen": "imagenes/Motorola Moto G54.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 18,
        "nombre": "Samsung Galaxy S24",
        "marca": "Samsung",
        "categoria": "celulares",
        "categoriaNombre": "Celulares",
        "precio": 780,
        "stock": 13,
        "descripcion": "Celular premium para productividad y fotografía.",
        "imagen": "imagenes/Samsung Galaxy S24.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 19,
        "nombre": "Google Pixel 8",
        "marca": "Google",
        "categoria": "celulares",
        "categoriaNombre": "Celulares",
        "precio": 480,
        "stock": 14,
        "descripcion": "Smartphone con cámara avanzada y experiencia Android.",
        "imagen": "imagenes/Google Pixel 8.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 20,
        "nombre": "Reloj inteligente",
        "marca": "Multimarca",
        "categoria": "celulares",
        "categoriaNombre": "Celulares",
        "precio": 95,
        "stock": 15,
        "descripcion": "Consulta notificaciones y actividad desde tu muñeca.",
        "imagen": "imagenes/Reloj inteligente.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 21,
        "nombre": "Audífonos Bluetooth",
        "marca": "Multimarca",
        "categoria": "audio-video",
        "categoriaNombre": "Audio y video",
        "precio": 28,
        "stock": 16,
        "descripcion": "Escucha música y atiende llamadas sin cables.",
        "imagen": "imagenes/audifonos-bluetooth.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 22,
        "nombre": "Parlante Bluetooth",
        "marca": "Multimarca",
        "categoria": "audio-video",
        "categoriaNombre": "Audio y video",
        "precio": 35,
        "stock": 17,
        "descripcion": "Sonido inalámbrico para casa y oficina.",
        "imagen": "imagenes/Parlante Bluetooth.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 23,
        "nombre": "Cámara web HD",
        "marca": "Multimarca",
        "categoria": "audio-video",
        "categoriaNombre": "Audio y video",
        "precio": 32,
        "stock": 10,
        "descripcion": "Cámara para videollamadas y clases virtuales.",
        "imagen": "imagenes/camara-web-hd.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 24,
        "nombre": "Micrófono USB",
        "marca": "Multimarca",
        "categoria": "audio-video",
        "categoriaNombre": "Audio y video",
        "precio": 38,
        "stock": 11,
        "descripcion": "Micrófono para reuniones, streaming y grabaciones.",
        "imagen": "imagenes/microfono-usb.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 25,
        "nombre": "Audífonos con cable",
        "marca": "Multimarca",
        "categoria": "audio-video",
        "categoriaNombre": "Audio y video",
        "precio": 12,
        "stock": 12,
        "descripcion": "Audífonos cómodos con conexión alámbrica.",
        "imagen": "imagenes/Audífonos con cable.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 26,
        "nombre": "Barra de sonido",
        "marca": "Multimarca",
        "categoria": "audio-video",
        "categoriaNombre": "Audio y video",
        "precio": 85,
        "stock": 13,
        "descripcion": "Mejora el audio de tu televisor o computadora.",
        "imagen": "imagenes/Barra de sonido.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 27,
        "nombre": "Parlante portátil",
        "marca": "Multimarca",
        "categoria": "audio-video",
        "categoriaNombre": "Audio y video",
        "precio": 29,
        "stock": 14,
        "descripcion": "Altavoz compacto para llevar tu música.",
        "imagen": "imagenes/Parlante portátil.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 28,
        "nombre": "Auriculares gamer",
        "marca": "Multimarca",
        "categoria": "audio-video",
        "categoriaNombre": "Audio y video",
        "precio": 45,
        "stock": 15,
        "descripcion": "Audio envolvente y micrófono para videojuegos.",
        "imagen": "imagenes/Auriculares gamer.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 29,
        "nombre": "Aro de luz LED",
        "marca": "Multimarca",
        "categoria": "audio-video",
        "categoriaNombre": "Audio y video",
        "precio": 25,
        "stock": 16,
        "descripcion": "Iluminación para videollamadas y creación de contenido.",
        "imagen": "imagenes/Aro de luz LED.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 30,
        "nombre": "Proyector multimedia",
        "marca": "Multimarca",
        "categoria": "audio-video",
        "categoriaNombre": "Audio y video",
        "precio": 210,
        "stock": 17,
        "descripcion": "Proyecta presentaciones y contenido en pantalla grande.",
        "imagen": "imagenes/Proyector multimedia.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 31,
        "nombre": "Impresora multifuncional",
        "marca": "Multimarca",
        "categoria": "impresion-redes",
        "categoriaNombre": "Impresión y redes",
        "precio": 145,
        "stock": 10,
        "descripcion": "Imprime, escanea y copia documentos.",
        "imagen": "imagenes/Impresora multifuncional.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 32,
        "nombre": "Router inalámbrico",
        "marca": "Multimarca",
        "categoria": "impresion-redes",
        "categoriaNombre": "Impresión y redes",
        "precio": 48,
        "stock": 11,
        "descripcion": "Comparte conexión Wi-Fi en tu hogar u oficina.",
        "imagen": "imagenes/router-inalambrico.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 33,
        "nombre": "Impresora láser",
        "marca": "Multimarca",
        "categoria": "impresion-redes",
        "categoriaNombre": "Impresión y redes",
        "precio": 195,
        "stock": 12,
        "descripcion": "Impresión rápida para documentos de trabajo.",
        "imagen": "imagenes/Impresora láser.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 34,
        "nombre": "Impresora de tinta continua",
        "marca": "Multimarca",
        "categoria": "impresion-redes",
        "categoriaNombre": "Impresión y redes",
        "precio": 225,
        "stock": 13,
        "descripcion": "Impresión económica para grandes volúmenes.",
        "imagen": "imagenes/Impresora de tinta continua.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 35,
        "nombre": "Switch de red 8 puertos",
        "marca": "Multimarca",
        "categoria": "impresion-redes",
        "categoriaNombre": "Impresión y redes",
        "precio": 32,
        "stock": 14,
        "descripcion": "Conecta varios equipos mediante cable de red.",
        "imagen": "imagenes/Switch de red 8 puertos.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 36,
        "nombre": "Repetidor Wi-Fi",
        "marca": "Multimarca",
        "categoria": "impresion-redes",
        "categoriaNombre": "Impresión y redes",
        "precio": 28,
        "stock": 15,
        "descripcion": "Amplía la cobertura de tu red inalámbrica.",
        "imagen": "imagenes/Repetidor Wi-Fi.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 37,
        "nombre": "Punto de acceso Wi-Fi",
        "marca": "Multimarca",
        "categoria": "impresion-redes",
        "categoriaNombre": "Impresión y redes",
        "precio": 55,
        "stock": 16,
        "descripcion": "Proporciona conectividad inalámbrica adicional.",
        "imagen": "imagenes/Punto de acceso Wi-Fi.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 38,
        "nombre": "Cable de red Ethernet",
        "marca": "Multimarca",
        "categoria": "impresion-redes",
        "categoriaNombre": "Impresión y redes",
        "precio": 8,
        "stock": 17,
        "descripcion": "Cable para conexiones de internet estables.",
        "imagen": "imagenes/Cable de red Ethernet.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 39,
        "nombre": "Tóner para impresora",
        "marca": "Multimarca",
        "categoria": "impresion-redes",
        "categoriaNombre": "Impresión y redes",
        "precio": 42,
        "stock": 10,
        "descripcion": "Consumible de impresión para equipos compatibles.",
        "imagen": "imagenes/Tóner para impresora.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 40,
        "nombre": "Cartucho de tinta",
        "marca": "Multimarca",
        "categoria": "impresion-redes",
        "categoriaNombre": "Impresión y redes",
        "precio": 18,
        "stock": 11,
        "descripcion": "Cartucho de reemplazo para impresoras compatibles.",
        "imagen": "imagenes/Cartucho de tinta.avif",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 41,
        "nombre": "Teclado mecánico",
        "marca": "Multimarca",
        "categoria": "accesorios",
        "categoriaNombre": "Accesorios",
        "precio": 75,
        "stock": 12,
        "descripcion": "Teclado preciso para escribir y jugar.",
        "imagen": "imagenes/tecladomecanico.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 42,
        "nombre": "Mouse inalámbrico",
        "marca": "Multimarca",
        "categoria": "accesorios",
        "categoriaNombre": "Accesorios",
        "precio": 30,
        "stock": 13,
        "descripcion": "Mouse ergonómico para computadora portátil o de escritorio.",
        "imagen": "imagenes/mouseinalambrico.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 43,
        "nombre": "Memoria USB",
        "marca": "Multimarca",
        "categoria": "accesorios",
        "categoriaNombre": "Accesorios",
        "precio": 12,
        "stock": 14,
        "descripcion": "Almacena y transporta tus archivos fácilmente.",
        "imagen": "imagenes/Memoria USB.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 44,
        "nombre": "Disco SSD externo",
        "marca": "Multimarca",
        "categoria": "accesorios",
        "categoriaNombre": "Accesorios",
        "precio": 65,
        "stock": 15,
        "descripcion": "Almacenamiento portátil de alta velocidad.",
        "imagen": "imagenes/Disco SSD externo.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 45,
        "nombre": "Base refrigerante para laptop",
        "marca": "Multimarca",
        "categoria": "accesorios",
        "categoriaNombre": "Accesorios",
        "precio": 24,
        "stock": 16,
        "descripcion": "Ayuda a mantener fresca tu computadora portátil.",
        "imagen": "imagenes/Base refrigerante para laptop.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 46,
        "nombre": "Cargador USB-C",
        "marca": "Multimarca",
        "categoria": "accesorios",
        "categoriaNombre": "Accesorios",
        "precio": 22,
        "stock": 17,
        "descripcion": "Adaptador de carga para dispositivos compatibles.",
        "imagen": "imagenes/Cargador USB-C.png",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 47,
        "nombre": "Cable USB-C",
        "marca": "Multimarca",
        "categoria": "accesorios",
        "categoriaNombre": "Accesorios",
        "precio": 9,
        "stock": 10,
        "descripcion": "Cable para carga y transferencia de datos.",
        "imagen": "imagenes/Cable USB-C.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 48,
        "nombre": "Hub USB de 4 puertos",
        "marca": "Multimarca",
        "categoria": "accesorios",
        "categoriaNombre": "Accesorios",
        "precio": 16,
        "stock": 11,
        "descripcion": "Añade puertos USB a tu computadora.",
        "imagen": "imagenes/Hub USB de 4 puertos.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 49,
        "nombre": "Mochila para laptop",
        "marca": "Multimarca",
        "categoria": "accesorios",
        "categoriaNombre": "Accesorios",
        "precio": 35,
        "stock": 12,
        "descripcion": "Protege y transporta tu equipo portátil.",
        "imagen": "imagenes/Mochila para laptop.jpg",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    },
    {
        "id": 50,
        "nombre": "Soporte ajustable para laptop",
        "marca": "Multimarca",
        "categoria": "accesorios",
        "categoriaNombre": "Accesorios",
        "precio": 27,
        "stock": 13,
        "descripcion": "Eleva la pantalla para una postura cómoda.",
        "imagen": "imagenes/Soporte ajustable para laptop.webp",
        "subcategoria": "general",
        "subcategoriaNombre": "Todos los productos"
    }
];

PRODUCTOS_DEFAULT.forEach(p => {
    const asignada = detectarSubcategoria(p);
    p.subcategoria = asignada.id;
    p.subcategoriaNombre = asignada.nombre;
});

// ==========================================
// 2. GESTIÓN DE DATOS EN LOCALSTORAGE
// ==========================================
function escaparHTML(texto) {
    if (texto === null || texto === undefined) return "";
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .split('"').join("&quot;")
        .split("'").join("&#39;");
}

function slugify(texto) {
    return String(texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || ("cat-" + Date.now());
}

function obtenerCategorias() {
    let guardadas = localStorage.getItem("cybertech_categorias");
    let categorias;
    if (guardadas) {
        try {
            const parsed = JSON.parse(guardadas);
            categorias = Array.isArray(parsed) && parsed.length ? parsed : null;
        } catch (e) { console.error("Error al leer categorías:", e); }
    }
    if (!categorias) categorias = JSON.parse(JSON.stringify(CATEGORIAS_DEFAULT));

    // Actualiza las subcategorías base sin eliminar las categorías personalizadas del administrador.
    CATEGORIAS_DEFAULT.forEach(def => {
        const existente = categorias.find(c => c.id === def.id);
        if (!existente) {
            categorias.push(JSON.parse(JSON.stringify(def)));
            return;
        }
        if (!Array.isArray(existente.subcategorias)) existente.subcategorias = [];
        const soloGeneral = existente.subcategorias.length <= 1 &&
            existente.subcategorias.every(sub => sub.id === "general");
        if (soloGeneral) {
            existente.subcategorias = JSON.parse(JSON.stringify(def.subcategorias));
        } else {
            def.subcategorias.forEach(sub => {
                if (!existente.subcategorias.some(actual => actual.id === sub.id)) {
                    existente.subcategorias.push({ ...sub });
                }
            });
        }
    });
    localStorage.setItem("cybertech_categorias", JSON.stringify(categorias));
    return categorias;
}

function guardarCategorias(categorias) {
    localStorage.setItem("cybertech_categorias", JSON.stringify(categorias));
}

function obtenerProductos() {
    let guardados = localStorage.getItem("cybertech_productos");
    if (guardados) {
        try {
            let parsed = JSON.parse(guardados);
            if (Array.isArray(parsed) && parsed.length > 0) {
                // Migrar subcategorías si venían de versión previa
                let actualizado = false;
                parsed.forEach(p => {
                    if (!p.subcategoria || p.subcategoria === "general") {
                        const asignada = detectarSubcategoria(p);
                        if (asignada.id !== "general") {
                            p.subcategoria = asignada.id;
                            p.subcategoriaNombre = asignada.nombre;
                            actualizado = true;
                        } else if (!p.subcategoriaNombre) {
                            p.subcategoriaNombre = "Todos los productos";
                            actualizado = true;
                        }
                    }
                });
                if (actualizado) {
                    localStorage.setItem("cybertech_productos", JSON.stringify(parsed));
                }
                return parsed;
            }
        } catch (e) {
            console.error("Error al leer productos:", e);
        }
    }
    let copia = JSON.parse(JSON.stringify(PRODUCTOS_DEFAULT));
    localStorage.setItem("cybertech_productos", JSON.stringify(copia));
    return copia;
}

function guardarProductos(lista) {
    localStorage.setItem("cybertech_productos", JSON.stringify(lista));
}

function refrescarCatalogoGlobal() {
    productos = obtenerProductos();
    renderizarSidebarCategorias();
    renderizarCatalogoProductos();
    renderizarCategoriasIndex();
    renderizarDestacadosIndex();
    inicializarCarrusel();
    actualizarIconosFavoritos();
    renderizarAdminToolbar();
}

// Variable global reactiva usada por todo el sitio
let productos = obtenerProductos();
let categoriaActiva = "todos";
let subcategoriaActiva = null;

// ==========================================
// 3. SISTEMA DE SESIÓN (CLIENTE / ADMIN) ANTES DE ENTRAR
// ==========================================
let rolLoginSeleccionado = "cliente";

function obtenerSesion() {
    let s = localStorage.getItem("cybertech_sesion");
    if (s) {
        try {
            return JSON.parse(s);
        } catch (e) {
            return null;
        }
    }
    return null;
}

function guardarSesion(sesion) {
    localStorage.setItem("cybertech_sesion", JSON.stringify(sesion));
}

function esAdmin() {
    let s = obtenerSesion();
    return s && s.rol === "admin";
}

function seleccionarRolLogin(rol) {
    rolLoginSeleccionado = rol === "admin" ? "admin" : "cliente";
    let btnCli = document.getElementById("tabRolCliente");
    let btnAdm = document.getElementById("tabRolAdmin");
    let desc = document.getElementById("loginRolDesc");
    let inputHidden = document.getElementById("loginRol");
    if (inputHidden) inputHidden.value = rolLoginSeleccionado;

    if (btnCli && btnAdm) {
        btnCli.classList.toggle("activo", rolLoginSeleccionado === "cliente");
        btnAdm.classList.toggle("activo", rolLoginSeleccionado === "admin");
    }
    if (desc) {
        if (rolLoginSeleccionado === "admin") {
            desc.innerHTML = "🛠️ <strong>Modo Administrador:</strong> podrás agregar, modificar y eliminar productos, subir imágenes y crear nuevas categorías dentro de la tienda.";
        } else {
            desc.innerHTML = "✨ <strong>¡Tu experiencia tecnológica comienza aquí!</strong><br>Descubre productos increíbles, encuentra lo que necesitas y disfruta de una experiencia de compra fácil, segura y personalizada en CRHS Technology.";
        }
    }
}

function verificarAccesoIndex() {
    let gate = document.getElementById("pantallaAcceso");
    if (!gate) return;

    let sesion = obtenerSesion();
    if (!sesion) {
        gate.classList.add("abierto");
        document.body.style.overflow = "hidden";
    } else {
        gate.classList.remove("abierto");
        document.body.style.overflow = "auto";
    }
}

function mostrarRegistroCliente(mostrar) {
    const loginForm = document.getElementById("formLoginGate");
    const registroForm = document.getElementById("formRegistroCliente");
    const botonRegistro = document.getElementById("btnMostrarRegistro");
    const tip = document.querySelector(".login-tip-libre");
    if (loginForm) loginForm.style.display = mostrar ? "none" : "block";
    if (registroForm) registroForm.style.display = mostrar ? "block" : "none";
    if (botonRegistro) botonRegistro.style.display = mostrar ? "none" : "inline-block";
    if (tip) tip.style.display = mostrar ? "none" : "block";
}

function registrarCliente(event) {
    if (event) event.preventDefault();
    const nombre = (document.getElementById("registroNombre")?.value || "").trim();
    const correo = (document.getElementById("registroCorreo")?.value || "").trim().toLowerCase();
    const password = document.getElementById("registroPassword")?.value || "";
    if (!nombre || !correo || password.length < 4) {
        alert("Completa todos los campos. La contraseña debe tener al menos 4 caracteres.");
        return;
    }
    const cuentas = JSON.parse(localStorage.getItem("cybertech_clientes") || "[]");
    if (cuentas.some(c => c.correo === correo)) {
        alert("Ya existe una cuenta registrada con ese correo. Inicia sesión.");
        return;
    }
    cuentas.push({ nombre, correo, password, fechaRegistro: new Date().toISOString() });
    localStorage.setItem("cybertech_clientes", JSON.stringify(cuentas));
    guardarSesion({ rol: "cliente", correo, nombre, fecha: new Date().toISOString() });
    const gate = document.getElementById("pantallaAcceso");
    if (gate) {
        gate.classList.remove("abierto");
        document.body.style.overflow = "auto";
    }
    mostrarRegistroCliente(false);
    if (typeof actualizarBarraSesion === "function") actualizarBarraSesion();
    if (typeof renderizarAdminToolbar === "function") renderizarAdminToolbar();
    if (typeof renderizarCatalogoProductos === "function") renderizarCatalogoProductos();
    if (typeof mostrarNotificacion === "function") mostrarNotificacion("¡Cuenta de cliente creada correctamente, " + nombre + "!");
    else alert("¡Cuenta creada correctamente!");
}

function iniciarSesion(event) {
    if (event) event.preventDefault();
    let correoEl = document.getElementById("loginCorreo");
    let passEl = document.getElementById("loginPassword");
    let rolEl = document.getElementById("loginRol");

    let correo = correoEl ? correoEl.value.trim() : "";
    let pass = passEl ? passEl.value.trim() : "";
    let rol = rolEl ? rolEl.value : rolLoginSeleccionado;

    if (!correo || !pass) {
        alert("Por favor escribe algo en el campo de correo y contraseña para ingresar.");
        return;
    }

    if (rol !== "admin") {
        const cuentas = JSON.parse(localStorage.getItem("cybertech_clientes") || "[]");
        const cuentaRegistrada = cuentas.find(c => c.correo === correo.toLowerCase());
        if (cuentaRegistrada && cuentaRegistrada.password !== pass) {
            alert("La contraseña no coincide con la cuenta registrada.");
            return;
        }
    }

    let sesion = {
        rol: rol === "admin" ? "admin" : "cliente",
        correo: correo,
        fecha: new Date().toISOString()
    };
    guardarSesion(sesion);

    let gate = document.getElementById("pantallaAcceso");
    if (gate) {
        gate.classList.remove("abierto");
        document.body.style.overflow = "auto";
    }

    actualizarBarraSesion();
    renderizarAdminToolbar();
    renderizarCatalogoProductos();
    mostrarNotificacion(
        sesion.rol === "admin"
            ? `🛠️ Sesión iniciada como Administrador (${correo})`
            : `👤 Bienvenido a CRHS Technology, ${correo}`
    );
}

function cerrarSesion() {
    localStorage.removeItem("cybertech_sesion");
    let gate = document.getElementById("pantallaAcceso");
    if (gate) {
        gate.classList.add("abierto");
        document.body.style.overflow = "hidden";
        actualizarBarraSesion();
        renderizarAdminToolbar();
        renderizarCatalogoProductos();
    } else {
        window.location.href = "index.html";
    }
}

function actualizarBarraSesion() {
    let header = document.querySelector("header");
    if (!header) return;

    let sesionBar = document.getElementById("headerSesionInfo");
    if (!sesionBar) {
        sesionBar = document.createElement("div");
        sesionBar.id = "headerSesionInfo";
        sesionBar.className = "header-sesion-info";
        header.appendChild(sesionBar);
    }

    let sesion = obtenerSesion();
    if (!sesion) {
        sesionBar.innerHTML = `
            <a href="index.html" class="btn-sesion-chip" onclick="let g=document.getElementById('pantallaAcceso'); if(g){g.classList.add('abierto'); return false;}">
                🔑 Iniciar Sesión
            </a>
        `;
        return;
    }

    let esAdm = sesion.rol === "admin";
    let icono = esAdm ? "🛠️" : "👤";
    let etiqueta = esAdm ? "Admin" : "Cliente";

    let adminBtnHTML = esAdm
        ? `<button type="button" class="btn-admin-header" onclick="abrirPanelAdmin('producto')">⚙️ Administrar</button>`
        : "";

    sesionBar.innerHTML = `
        <span class="sesion-badge ${esAdm ? 'rol-admin' : 'rol-cliente'}" title="${escaparHTML(sesion.correo)}">
            ${icono} <strong>${etiqueta}:</strong> ${escaparHTML(sesion.correo)}
        </span>
        ${adminBtnHTML}
        <button type="button" class="btn-cerrar-sesion" onclick="cerrarSesion()" title="Cambiar cuenta o cerrar sesión">
            🚪 Salir
        </button>
    `;
}

// ==========================================
// 4. CARRITO DE COMPRAS (LOCALSTORAGE) + 7% ITBMS
// ==========================================
function obtenerCarrito() {
    let carrito = localStorage.getItem("carrito");
    if (carrito) {
        try {
            return JSON.parse(carrito);
        } catch (e) {
            console.error("Error al parsear el carrito:", e);
            return [];
        }
    }
    return [];
}

function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarCarrito(id, cantidad = 1) {
    id = parseInt(id);
    cantidad = parseInt(cantidad) || 1;
    if (cantidad < 1) cantidad = 1;

    productos = obtenerProductos();
    let carrito = obtenerCarrito();
    let producto = productos.find(p => p.id === id);

    if (!producto) {
        console.warn("Producto no encontrado:", id);
        return;
    }

    if (producto.stock <= 0) {
        alert(`Lo sentimos, ${producto.nombre} se encuentra agotado temporalmente.`);
        return;
    }

    let productoExistente = carrito.find(p => p.id === id);

    if (productoExistente) {
        if (productoExistente.cantidad + cantidad > producto.stock) {
            alert(`Solo hay ${producto.stock} unidades disponibles de ${producto.nombre}.`);
            productoExistente.cantidad = producto.stock;
        } else {
            productoExistente.cantidad += cantidad;
        }
    } else {
        if (cantidad > producto.stock) {
            cantidad = producto.stock;
        }
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            marca: producto.marca,
            precio: Number(producto.precio),
            categoria: producto.categoria,
            imagen: producto.imagen,
            cantidad: cantidad,
            stock: producto.stock
        });
    }

    guardarCarrito(carrito);
    actualizarContador();
    mostrarNotificacion(`${cantidad}x ${producto.nombre} agregado al carrito.`);
}

function actualizarContador() {
    let carrito = obtenerCarrito();
    let cantidadTotal = 0;

    carrito.forEach(producto => {
        cantidadTotal += producto.cantidad;
    });

    let contador = document.getElementById("contadorCarrito");
    if (contador) {
        contador.textContent = cantidadTotal;
        contador.style.transform = "scale(1.25)";
        setTimeout(() => {
            contador.style.transform = "scale(1)";
        }, 200);
    }
}

function calcularSubtotal() {
    let carrito = obtenerCarrito();
    let subtotal = 0;
    carrito.forEach(producto => {
        subtotal += Number(producto.precio) * producto.cantidad;
    });
    return subtotal;
}

function calcularITBMS() {
    return calcularSubtotal() * TASA_ITBMS;
}

function calcularTotal() {
    return calcularSubtotal() + calcularITBMS();
}

function actualizarTotal() {
    let subtotal = calcularSubtotal();
    let itbms = calcularITBMS();
    let total = calcularTotal();

    let elSub = document.getElementById("subtotalCarrito");
    let elItbms = document.getElementById("itbmsCarrito");
    let elTotal = document.getElementById("totalCarrito");

    if (elSub) elSub.textContent = subtotal.toFixed(2);
    if (elItbms) elItbms.textContent = itbms.toFixed(2);
    if (elTotal) elTotal.textContent = total.toFixed(2);
}

function mostrarCarrito() {
    let contenedor = document.getElementById("carritoContenido");
    if (!contenedor) return;

    let carrito = obtenerCarrito();
    contenedor.innerHTML = "";

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <div class="producto" style="padding: 40px; text-align: center;">
                <div style="font-size: 60px; margin-bottom: 15px;">🛒</div>
                <h2>Tu carrito está vacío</h2>
                <p style="color: #64748b; margin: 10px 0 25px;">No tienes productos agregados todavía. ¡Explora nuestro catálogo tecnológico!</p>
                <div>
                    <a href="productos.html" class="boton">
                        🛍️ Ver productos del catálogo
                    </a>
                </div>
            </div>
        `;
        actualizarTotal();
        let contenedorResumen = document.querySelector(".resumen");
        if (contenedorResumen) contenedorResumen.style.display = "none";
        return;
    }

    let contenedorResumen = document.querySelector(".resumen");
    if (contenedorResumen) contenedorResumen.style.display = "flex";

    let tablaHTML = `
        <div class="tabla-carrito-wrapper">
            <table class="tabla-carrito">
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Marca</th>
                        <th>Precio</th>
                        <th style="text-align: center;">Cantidad</th>
                        <th>Subtotal</th>
                        <th style="text-align: center;">Acciones</th>
                    </tr>
                </thead>
                <tbody>
    `;

    carrito.forEach(producto => {
        let subtotal = Number(producto.precio) * producto.cantidad;
        let imgRuta = producto.imagen || `imagenes/producto${producto.id}.jpg`;
        let marcaTexto = producto.marca || "CRHS Technology";

        tablaHTML += `
            <tr>
                <td>
                    <div class="item-info">
                        <div class="item-miniatura">
                            <img src="${imgRuta}" alt="${escaparHTML(producto.nombre)}">
                        </div>
                        <div>
                            <div class="item-nombre">${escaparHTML(producto.nombre)}</div>
                            <div class="item-categoria">${escaparHTML((producto.categoria || 'TECNOLOGÍA').toUpperCase())}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="badge-marca-tabla">${escaparHTML(marcaTexto)}</span>
                </td>
                <td>
                    <strong>$${Number(producto.precio).toFixed(2)}</strong>
                </td>
                <td style="text-align: center;">
                    <div class="cantidad-controles">
                        <button type="button" onclick="cambiarCantidad(${producto.id}, -1)" title="Disminuir cantidad">-</button>
                        <strong>${producto.cantidad}</strong>
                        <button type="button" onclick="cambiarCantidad(${producto.id}, 1)" title="Aumentar cantidad">+</button>
                    </div>
                </td>
                <td>
                    <strong style="color: var(--accent);">$${subtotal.toFixed(2)}</strong>
                </td>
                <td style="text-align: center;">
                    <button class="btn-eliminar" onclick="eliminarProducto(${producto.id})" title="Eliminar este producto">
                        🗑️ Eliminar
                    </button>
                </td>
            </tr>
        `;
    });

    tablaHTML += `
                </tbody>
            </table>
        </div>
    `;

    contenedor.innerHTML = tablaHTML;
    actualizarTotal();
}

function cambiarCantidad(id, cambio) {
    id = parseInt(id);
    let carrito = obtenerCarrito();
    let producto = carrito.find(p => p.id === id);
    if (!producto) return;

    producto.cantidad += cambio;
    productos = obtenerProductos();
    let prodOriginal = productos.find(p => p.id === id);
    let maxStock = prodOriginal ? prodOriginal.stock : 99;

    if (producto.cantidad > maxStock) {
        alert(`Disculpe, solo hay ${maxStock} unidades en inventario.`);
        producto.cantidad = maxStock;
    }

    if (producto.cantidad <= 0) {
        let confirmar = confirm("¿Deseas remover este producto del carrito?");
        if (confirmar) {
            carrito = carrito.filter(p => p.id !== id);
        } else {
            producto.cantidad = 1;
        }
    }

    guardarCarrito(carrito);
    mostrarCarrito();
    actualizarContador();
}

function eliminarProducto(id) {
    id = parseInt(id);
    if (!confirm("¿Desea eliminar este producto del carrito?")) return;

    let carrito = obtenerCarrito().filter(producto => producto.id !== id);
    guardarCarrito(carrito);
    mostrarCarrito();
    actualizarContador();
    mostrarNotificacion("Producto eliminado del carrito.");
}

function vaciarCarrito() {
    let carrito = obtenerCarrito();
    if (carrito.length === 0) {
        alert("El carrito ya está vacío.");
        return;
    }
    if (confirm("¿Está seguro de que desea vaciar todo el carrito?")) {
        localStorage.removeItem("carrito");
        mostrarCarrito();
        actualizarContador();
        mostrarNotificacion("El carrito ha sido vaciado.");
    }
}

// ==========================================
// 5. CARRUSEL DE 5 IMÁGENES EN INDEX.HTML
// ==========================================
let carruselIndice = 0;
let carruselIntervalo = null;

function inicializarCarrusel() {
    let track = document.getElementById("carruselTrack");
    let dotsCont = document.getElementById("carruselDots");
    if (!track || !dotsCont) return;

    productos = obtenerProductos();
    // Seleccionar 5 productos variados (preferiblemente 1 de cada categoría)
    let categorias = obtenerCategorias();
    let seleccionados = [];
    categorias.forEach(cat => {
        if (seleccionados.length < 5) {
            let match = productos.find(p => p.categoria === cat.id);
            if (match) seleccionados.push(match);
        }
    });
    for (let i = 0; i < productos.length && seleccionados.length < 5; i++) {
        if (!seleccionados.some(s => s.id === productos[i].id)) {
            seleccionados.push(productos[i]);
        }
    }

    if (seleccionados.length === 0) return;
    if (carruselIndice >= seleccionados.length) carruselIndice = 0;

    let slidesHTML = "";
    let dotsHTML = "";

    seleccionados.forEach((p, idx) => {
        slidesHTML += `
            <div class="carrusel-slide">
                <div class="carrusel-img-box">
                    <span class="carrusel-cat-pill">${escaparHTML(p.categoriaNombre)}</span>
                    <img src="${p.imagen}" alt="${escaparHTML(p.nombre)}" onerror="this.src='imagenes/laptoplenovo.jpg'">
                </div>
                <div class="carrusel-info-box">
                    <span class="carrusel-marca">Marca: ${escaparHTML(p.marca)} • 🟢 ${p.stock} disponibles</span>
                    <h3>${escaparHTML(p.nombre)}</h3>
                    <p>${escaparHTML(p.descripcion)}</p>
                    <div class="carrusel-precio">
                        <strong>$${Number(p.precio).toFixed(2)}</strong>
                        <span>B/. ${Number(p.precio).toFixed(2)}</span>
                    </div>
                    <div class="carrusel-acciones">
                        <button type="button" class="boton boton-success" onclick="agregarCarrito(${p.id}, 1)">
                            🛒 Agregar al carrito
                        </button>
                        <button type="button" class="boton boton-outline" onclick="abrirModalProducto(${p.id})">
                            👁️ Ver detalles
                        </button>
                    </div>
                </div>
            </div>
        `;

        dotsHTML += `
            <button type="button" class="carrusel-thumb-btn ${idx === carruselIndice ? 'activo' : ''}" onclick="irASlideCarrusel(${idx})" title="${escaparHTML(p.nombre)}">
                <img src="${p.imagen}" alt="${escaparHTML(p.nombre)}">
            </button>
        `;
    });

    track.innerHTML = slidesHTML;
    dotsCont.innerHTML = dotsHTML;
    actualizarPosicionCarrusel();

    let wrapper = document.querySelector(".carrusel-wrapper");
    if (wrapper && !wrapper._hoverBound) {
        wrapper._hoverBound = true;
        wrapper.addEventListener("mouseenter", () => clearInterval(carruselIntervalo));
        wrapper.addEventListener("mouseleave", iniciarAutoCarrusel);
    }
    iniciarAutoCarrusel();
}

function iniciarAutoCarrusel() {
    clearInterval(carruselIntervalo);
    let track = document.getElementById("carruselTrack");
    if (!track) return;
    carruselIntervalo = setInterval(() => {
        moverCarrusel(1);
    }, 4500);
}

function moverCarrusel(delta) {
    let track = document.getElementById("carruselTrack");
    if (!track) return;
    let totalSlides = track.children.length;
    if (totalSlides === 0) return;
    carruselIndice = (carruselIndice + delta + totalSlides) % totalSlides;
    actualizarPosicionCarrusel();
}

function irASlideCarrusel(idx) {
    let track = document.getElementById("carruselTrack");
    if (!track) return;
    let totalSlides = track.children.length;
    if (idx < 0 || idx >= totalSlides) return;
    carruselIndice = idx;
    actualizarPosicionCarrusel();
}

function actualizarPosicionCarrusel() {
    let track = document.getElementById("carruselTrack");
    if (!track) return;
    track.style.transform = `translateX(-${carruselIndice * 100}%)`;
    let dots = document.querySelectorAll("#carruselDots .carrusel-thumb-btn");
    dots.forEach((btn, i) => {
        btn.classList.toggle("activo", i === carruselIndice);
    });
}

function renderizarCategoriasIndex() {
    let cont = document.getElementById("categoriasGridIndex");
    if (!cont) return;
    let categorias = obtenerCategorias();
    productos = obtenerProductos();
    cont.innerHTML = categorias.map(cat => {
        let count = productos.filter(p => p.categoria === cat.id).length;
        let subNames = (cat.subcategorias || []).map(s => s.nombre).join(", ");
        let desc = subNames
            ? `${escaparHTML(subNames)} (${count} artículos disponibles).`
            : `Explora ${count} artículos disponibles en ${escaparHTML(cat.nombre)}.`;
        return `
            <a href="productos.html?cat=${cat.id}" class="categoria">
                <span>${cat.icono || '📦'}</span>
                <h3>${escaparHTML(cat.nombre)}</h3>
                <p>${desc}</p>
            </a>
        `;
    }).join("");
}

function renderizarDestacadosIndex() {
    let cont = document.getElementById("destacadosIndexGrid");
    if (!cont) return;
    productos = obtenerProductos();
    let idsPreferidos = [1, 12, 43];
    let destacados = [];
    idsPreferidos.forEach(id => {
        let f = productos.find(p => p.id === id);
        if (f) destacados.push(f);
    });
    for (let i = 0; i < productos.length && destacados.length < 3; i++) {
        if (!destacados.some(d => d.id === productos[i].id)) {
            destacados.push(productos[i]);
        }
    }
    cont.innerHTML = destacados.map(p => crearHTMLTarjetaProducto(p)).join("");
    actualizarIconosFavoritos();
}

// ==========================================
// 6. SIDEBAR VERTICAL CON CATEGORÍAS Y SUBCATEGORÍAS
// ==========================================
function renderizarSidebarCategorias() {
    let sidebar = document.getElementById("sidebarCategorias");
    if (!sidebar) return;

    let categorias = obtenerCategorias();
    productos = obtenerProductos();

    let totalProds = productos.length;
    let listaHTML = `
        <div class="sidebar-titulo">
            <span>📂 Categorías</span>
            <span>${totalProds} productos</span>
        </div>
        <ul class="lista-categorias-vertical">
            <li class="cat-grupo cat-grupo-todos">
                <button type="button" class="cat-btn ${categoriaActiva === 'todos' ? 'activo' : ''}" onclick="filtrarCategoria('todos', null)">
                    <span class="cat-info"><span>🌐</span> Todos los productos</span>
                    <span class="cat-badge">${totalProds}</span>
                </button>
            </li>
    `;

    categorias.forEach(cat => {
        let prodsCat = productos.filter(p => p.categoria === cat.id);
        let esCatActiva = categoriaActiva === cat.id;
        let subcats = Array.isArray(cat.subcategorias) ? cat.subcategorias : [];
        let estaExpandida = categoriasExpandidas.has(cat.id);

        let subHTML = "";
        if (subcats.length > 0) {
            subHTML += `<ul class="lista-subcategorias ${estaExpandida ? 'expandida' : ''}" id="subcategorias-${cat.id}" ${estaExpandida ? '' : 'hidden'}>`;
            subcats.forEach(sub => {
                const esGeneral = sub.id === "general";
                let countSub = esGeneral ? prodsCat.length : prodsCat.filter(p => p.subcategoria === sub.id).length;
                let esSubActiva = esCatActiva && (esGeneral ? !subcategoriaActiva : subcategoriaActiva === sub.id);
                if (!esGeneral && countSub === 0) return;
                subHTML += `
                    <li>
                        <button type="button" class="subcat-btn ${esSubActiva ? 'activo' : ''}" onclick="filtrarCategoria('${cat.id}', ${esGeneral ? 'null' : `'${sub.id}'`})">
                            <span><span class="subcat-flecha">${esGeneral ? '↳' : '›'}</span> ${escaparHTML(sub.nombre)}</span>
                            <span class="subcat-badge">${countSub}</span>
                        </button>
                    </li>
                `;
            });
            subHTML += `</ul>`;
        }

        listaHTML += `
            <li class="cat-grupo ${esCatActiva ? 'seleccionada' : ''} ${estaExpandida ? 'abierto' : ''}">
                <div class="cat-fila">
                    <button type="button" class="cat-btn ${esCatActiva && !subcategoriaActiva ? 'activo' : ''}" onclick="filtrarCategoria('${cat.id}', null)" aria-label="Filtrar ${escaparHTML(cat.nombre)}">
                        <span class="cat-info"><span>${cat.icono || '📦'}</span> ${escaparHTML(cat.nombre)}</span>
                        <span class="cat-badge">${prodsCat.length}</span>
                    </button>
                    <button type="button" class="cat-toggle ${estaExpandida ? 'expandido' : ''}" onclick="toggleSubcategorias('${cat.id}')" aria-expanded="${estaExpandida}" aria-controls="subcategorias-${cat.id}" aria-label="${estaExpandida ? 'Cerrar' : 'Abrir'} subcategorías de ${escaparHTML(cat.nombre)}">
                        <span class="cat-chevron">⌄</span>
                    </button>
                </div>
                ${subHTML}
            </li>
        `;
    });

    listaHTML += `
        </ul>
        <div class="sidebar-banner-promo">
            <h4>🚚 Envío Gratis a Todo Panamá</h4>
            <p>En compras seleccionadas con entrega rápida en Ciudad de Panamá, Panamá Oeste e Interior.</p>
        </div>
    `;

    sidebar.innerHTML = listaHTML;
}

function toggleSubcategorias(categoriaId) {
    if (categoriasExpandidas.has(categoriaId)) {
        categoriasExpandidas.delete(categoriaId);
    } else {
        categoriasExpandidas.add(categoriaId);
    }
    renderizarSidebarCategorias();
}

// ==========================================
// 7. RENDERIZADO DINÁMICO DEL CATÁLOGO DE PRODUCTOS
// ==========================================
function crearHTMLTarjetaProducto(p) {
    let stockClass = Number(p.stock) <= 7 ? "stock-bajo" : "";
    let subNombre = p.subcategoriaNombre ? ` • ${escaparHTML(p.subcategoriaNombre)}` : "";
    let esAdm = esAdmin();
    let adminControles = esAdm ? `
        <div class="admin-card-acciones">
            <button type="button" class="btn-admin-editar" onclick="editarProductoAdmin(${p.id})" title="Modificar producto">
                ✏️ Editar
            </button>
            <button type="button" class="btn-admin-eliminar" onclick="eliminarProductoAdmin(${p.id})" title="Eliminar producto">
                🗑️ Eliminar
            </button>
        </div>
    ` : "";

    return `
        <div class="producto"
             data-id="${p.id}"
             data-categoria="${escaparHTML(p.categoria)}"
             data-subcategoria="${escaparHTML(p.subcategoria || '')}"
             data-nombre="${escaparHTML(p.nombre)}"
             data-marca="${escaparHTML(p.marca)}">
            <button type="button" class="btn-card-fav" data-id="${p.id}" onclick="toggleFavorito(${p.id})" title="Agregar a favoritos">🤍</button>
            <span class="tag-categoria">${escaparHTML(p.categoriaNombre)}${subNombre}</span>
            <span class="tag-marca-card">${escaparHTML(p.marca)}</span>
            <div class="imagen-producto" onclick="abrirModalProducto(${p.id})" style="cursor: pointer;" title="Haz clic para ver detalles">
                <img src="${p.imagen}" alt="${escaparHTML(p.nombre)}" onerror="this.src='imagenes/laptoplenovo.jpg'">
            </div>
            <h3 onclick="abrirModalProducto(${p.id})" style="cursor: pointer;" title="Haz clic para ver detalles">${escaparHTML(p.nombre)}</h3>
            <div class="disponibilidad-box ${stockClass}">
                🟢 Disponibles: <strong>${p.stock} unidades</strong>
            </div>
            <p>${escaparHTML(p.descripcion)}</p>
            <div class="producto-precio-box">
                <strong>$${Number(p.precio).toFixed(2)} <span>B/. ${Number(p.precio).toFixed(2)}</span></strong>
                <div class="card-selector-box">
                    <span style="font-size: 11px; font-weight: 700; color: #64748b; margin-right: 4px;">Cantidad:</span>
                    <button type="button" onclick="cambiarQtyCard(${p.id}, -1)">-</button>
                    <input type="number" id="qtyCard_${p.id}" value="1" min="1" max="${Math.max(1, p.stock)}" readonly>
                    <button type="button" onclick="cambiarQtyCard(${p.id}, 1)">+</button>
                </div>
                <div class="card-botones-acciones">
                    <button type="button" onclick="agregarDesdeCard(${p.id})" style="flex: 1;">
                        🛒 Agregar
                    </button>
                    <button type="button" onclick="abrirModalProducto(${p.id})" class="btn-ver-detalle" title="Ver detalles y especificaciones completas">
                        👁️ Ver más
                    </button>
                </div>
                ${adminControles}
            </div>
        </div>
    `;
}

function renderizarCatalogoProductos() {
    let grid = document.getElementById("listaProductos");
    if (!grid) return;

    productos = obtenerProductos();
    let inputBuscador = document.getElementById("buscador");
    let texto = inputBuscador ? inputBuscador.value.toLowerCase().trim() : "";

    let filtrados = productos.filter(p => {
        let coincideCat = categoriaActiva === "todos" || (p.categoria || "").toLowerCase() === categoriaActiva.toLowerCase();
        let coincideSub = !subcategoriaActiva || (p.subcategoria || "").toLowerCase() === subcategoriaActiva.toLowerCase();
        if (texto.length > 0) {
            let n = (p.nombre || "").toLowerCase();
            let c = (p.categoriaNombre || p.categoria || "").toLowerCase();
            let s = (p.subcategoriaNombre || p.subcategoria || "").toLowerCase();
            let m = (p.marca || "").toLowerCase();
            return n.includes(texto) || c.includes(texto) || s.includes(texto) || m.includes(texto);
        }
        return coincideCat && coincideSub;
    });

    if (filtrados.length === 0) {
        grid.innerHTML = `
            <div class="producto" style="grid-column: 1 / -1; text-align: center; padding: 50px 20px;">
                <div style="font-size: 48px; margin-bottom: 10px;">🔍</div>
                <h3>No se encontraron productos</h3>
                <p style="color: #64748b; margin-bottom: 16px;">Prueba con otra búsqueda, categoría o subcategoría.</p>
                <button type="button" class="boton" onclick="filtrarCategoria('todos', null)">Ver todos los productos</button>
            </div>
        `;
    } else {
        grid.innerHTML = filtrados.map(p => crearHTMLTarjetaProducto(p)).join("");
    }

    let contadorResultados = document.getElementById("contadorResultados");
    if (contadorResultados) {
        contadorResultados.textContent = `Mostrando ${filtrados.length} de ${productos.length} productos disponibles`;
    }
    actualizarIconosFavoritos();
}

// ==========================================
// 8. BUSCADOR Y FILTROS
// ==========================================
function filtrarProductos() {
    let input = document.getElementById("buscador");
    if (!input) return;

    let btnLimpiar = document.querySelector(".btn-limpiar");
    if (btnLimpiar) {
        btnLimpiar.style.display = input.value.trim().length > 0 ? "block" : "none";
    }
    renderizarCatalogoProductos();
}

function limpiarBuscador() {
    let input = document.getElementById("buscador");
    if (input) {
        input.value = "";
        filtrarProductos();
        input.focus();
    }
}

function filtrarCategoria(categoria, subcategoria = null) {
    categoriaActiva = categoria || "todos";
    subcategoriaActiva = subcategoria || null;

    let inputBuscador = document.getElementById("buscador");
    if (inputBuscador) {
        inputBuscador.value = "";
        let btnLimpiar = document.querySelector(".btn-limpiar");
        if (btnLimpiar) btnLimpiar.style.display = "none";
    }

    renderizarSidebarCategorias();
    renderizarCatalogoProductos();
}

// ==========================================
// 9. MODAL DETALLE DE PRODUCTO
// ==========================================
function abrirModalProducto(id) {
    id = parseInt(id);
    productos = obtenerProductos();
    let p = productos.find(item => item.id === id);
    if (!p) return;

    let modal = document.getElementById("modalProducto");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "modalProducto";
        modal.className = "modal-overlay";
        document.body.appendChild(modal);
    }

    let esFav = esFavorito(p.id);
    let subBadge = p.subcategoriaNombre ? `<span class="badge-subcat">${escaparHTML(p.subcategoriaNombre)}</span>` : "";

    modal.innerHTML = `
        <div class="modal-card">
            <button type="button" class="modal-close" onclick="cerrarModalProducto()" title="Cerrar ventana">&times;</button>
            <div class="modal-grid">
                <div class="modal-img-col">
                    <img src="${p.imagen}" alt="${escaparHTML(p.nombre)}" onerror="this.src='imagenes/laptoplenovo.jpg'">
                    <span class="badge-stock ${p.stock <= 7 ? 'stock-bajo' : ''}">
                        🟢 En stock: <strong>${p.stock} unidades disponibles</strong>
                    </span>
                </div>
                <div class="modal-info-col">
                    <div class="modal-badges">
                        <span class="badge-cat">${escaparHTML((p.categoriaNombre || p.categoria).toUpperCase())}</span>
                        ${subBadge}
                        <span class="badge-marca">Marca: ${escaparHTML(p.marca)}</span>
                    </div>
                    <h2>${escaparHTML(p.nombre)}</h2>
                    <div class="modal-precio">
                        $${Number(p.precio).toFixed(2)} <small>B/. ${Number(p.precio).toFixed(2)}</small>
                    </div>
                    <div class="modal-descripcion-box">
                        <h4>Descripción y Especificaciones:</h4>
                        <p>${escaparHTML(p.descripcion)}</p>
                    </div>

                    <div class="modal-selector-box">
                        <label>Seleccionar Cantidad:</label>
                        <div class="cantidad-picker">
                            <button type="button" onclick="ajustarCantidadModal(-1)">-</button>
                            <input type="number" id="cantidadModal" value="1" min="1" max="${Math.max(1, p.stock)}" readonly>
                            <button type="button" onclick="ajustarCantidadModal(1)">+</button>
                        </div>
                        <span class="modal-stock-info">Máximo disponible: ${p.stock} unidades</span>
                    </div>

                    <div class="modal-acciones">
                        <button type="button" class="boton boton-success" onclick="agregarDesdeModal(${p.id})">
                            🛒 Agregar al Carrito
                        </button>
                        <button type="button" class="boton-fav-modal ${esFav ? 'activo' : ''}" id="btnFavModal" onclick="toggleFavoritoModal(${p.id})">
                            ${esFav ? '❤️ En Favoritos' : '🤍 Agregar a Favoritos'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    modal.classList.add("abierto");
    document.body.style.overflow = "hidden";
}

function cerrarModalProducto() {
    let modal = document.getElementById("modalProducto");
    if (modal) modal.classList.remove("abierto");
    if (!document.getElementById("pantallaAcceso")?.classList.contains("abierto")) {
        document.body.style.overflow = "auto";
    }
}

function ajustarCantidadModal(delta) {
    let input = document.getElementById("cantidadModal");
    if (!input) return;
    let actual = parseInt(input.value) || 1;
    let max = parseInt(input.getAttribute("max")) || 99;
    let nuevo = actual + delta;
    if (nuevo < 1) nuevo = 1;
    if (nuevo > max) nuevo = max;
    input.value = nuevo;
}

function agregarDesdeModal(id) {
    let input = document.getElementById("cantidadModal");
    let qty = input ? parseInt(input.value) || 1 : 1;
    agregarCarrito(id, qty);
    cerrarModalProducto();
}

function toggleFavoritoModal(id) {
    toggleFavorito(id);
    let btn = document.getElementById("btnFavModal");
    if (btn) {
        let esFav = esFavorito(id);
        btn.classList.toggle("activo", esFav);
        btn.innerHTML = esFav ? "❤️ En Favoritos" : "🤍 Agregar a Favoritos";
    }
}

window.addEventListener("click", function(e) {
    let modal = document.getElementById("modalProducto");
    if (modal && e.target === modal) cerrarModalProducto();
    let modalAdmin = document.getElementById("modalAdmin");
    if (modalAdmin && e.target === modalAdmin) cerrarPanelAdmin();
});

window.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        cerrarModalProducto();
        cerrarPanelAdmin();
    }
});

// ==========================================
// 10. SISTEMA DE FAVORITOS (LOCALSTORAGE)
// ==========================================
function obtenerFavoritos() {
    let favs = localStorage.getItem("cybertech_favoritos");
    if (favs) {
        try {
            return JSON.parse(favs);
        } catch (e) {
            return [];
        }
    }
    return [];
}

function guardarFavoritos(favs) {
    localStorage.setItem("cybertech_favoritos", JSON.stringify(favs));
}

function esFavorito(id) {
    id = parseInt(id);
    return obtenerFavoritos().includes(id);
}

function toggleFavorito(id) {
    id = parseInt(id);
    productos = obtenerProductos();
    let favs = obtenerFavoritos();
    let p = productos.find(item => item.id === id);
    let nombre = p ? p.nombre : "Producto";

    if (favs.includes(id)) {
        favs = favs.filter(favId => favId !== id);
        mostrarNotificacion(`"${nombre}" se eliminó de tus favoritos.`);
    } else {
        favs.push(id);
        mostrarNotificacion(`❤️ "${nombre}" agregado a tus favoritos.`);
    }

    guardarFavoritos(favs);
    actualizarContadorFavoritos();
    actualizarIconosFavoritos();

    if (window.location.pathname.includes("favoritos.html") || document.getElementById("favoritosContenido")) {
        mostrarFavoritos();
    }
}

function actualizarContadorFavoritos() {
    let contador = document.getElementById("contadorFavoritos");
    if (contador) contador.textContent = obtenerFavoritos().length;
}

function actualizarIconosFavoritos() {
    let favs = obtenerFavoritos();
    document.querySelectorAll(".btn-card-fav").forEach(btn => {
        let id = parseInt(btn.getAttribute("data-id"));
        if (favs.includes(id)) {
            btn.classList.add("activo");
            btn.setAttribute("title", "Quitar de favoritos");
            btn.innerHTML = "❤️";
        } else {
            btn.classList.remove("activo");
            btn.setAttribute("title", "Agregar a favoritos");
            btn.innerHTML = "🤍";
        }
    });
}

function vaciarFavoritos() {
    let favs = obtenerFavoritos();
    if (favs.length === 0) {
        alert("Tu lista de favoritos ya está vacía.");
        return;
    }
    if (confirm("¿Deseas vaciar toda tu lista de favoritos?")) {
        localStorage.removeItem("cybertech_favoritos");
        actualizarContadorFavoritos();
        mostrarFavoritos();
        mostrarNotificacion("Lista de favoritos vaciada.");
    }
}

function mostrarFavoritos() {
    let contenedor = document.getElementById("favoritosContenido");
    if (!contenedor) return;

    productos = obtenerProductos();
    let favs = obtenerFavoritos();
    contenedor.innerHTML = "";

    if (favs.length === 0) {
        contenedor.innerHTML = `
            <div class="producto" style="padding: 50px 20px; text-align: center; max-width: 600px; margin: 0 auto;">
                <div style="font-size: 60px; margin-bottom: 15px;">❤️</div>
                <h2>Aún no tienes productos favoritos</h2>
                <p style="color: #64748b; margin: 10px 0 25px;">Marca con el corazón los productos que más te gusten para guardarlos y consultarlos cuando desees.</p>
                <a href="productos.html" class="boton">
                    🛍️ Explorar catálogo completo
                </a>
            </div>
        `;
        let resumenFav = document.getElementById("favoritosAcciones");
        if (resumenFav) resumenFav.style.display = "none";
        return;
    }

    let resumenFav = document.getElementById("favoritosAcciones");
    if (resumenFav) resumenFav.style.display = "flex";

    let favProds = productos.filter(p => favs.includes(p.id));
    let html = `<div class="productos">`;
    favProds.forEach(p => {
        html += `
            <div class="producto" data-categoria="${escaparHTML(p.categoria)}" data-nombre="${escaparHTML(p.nombre)}">
                <button type="button" class="btn-card-fav activo" data-id="${p.id}" onclick="toggleFavorito(${p.id})" title="Quitar de favoritos">❤️</button>
                <span class="tag-categoria">${escaparHTML(p.categoriaNombre)}</span>
                <span class="tag-marca-card">${escaparHTML(p.marca)}</span>
                <div class="imagen-producto" onclick="abrirModalProducto(${p.id})" style="cursor: pointer;">
                    <img src="${p.imagen}" alt="${escaparHTML(p.nombre)}" onerror="this.src='imagenes/laptoplenovo.jpg'">
                </div>
                <h3 onclick="abrirModalProducto(${p.id})" style="cursor: pointer;">${escaparHTML(p.nombre)}</h3>
                <div class="disponibilidad-box">
                    🟢 Disponibles: <strong>${p.stock} unidades</strong>
                </div>
                <p>${escaparHTML(p.descripcion)}</p>
                <div class="producto-precio-box">
                    <strong>$${Number(p.precio).toFixed(2)} <span>B/. ${Number(p.precio).toFixed(2)}</span></strong>
                    <div style="display: flex; gap: 8px;">
                        <button type="button" onclick="agregarCarrito(${p.id}, 1)" style="flex: 1;">
                            🛒 Agregar al Carrito
                        </button>
                        <button type="button" onclick="abrirModalProducto(${p.id})" class="boton-secundario" style="padding: 10px 14px;" title="Ver detalles completos">
                            👁️
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    html += `</div>`;
    contenedor.innerHTML = html;
}

// ==========================================
// 11. CONTROL DEL SELECTOR RÁPIDO EN CARDS
// ==========================================
function cambiarQtyCard(id, delta) {
    let input = document.getElementById(`qtyCard_${id}`);
    if (!input) return;
    let actual = parseInt(input.value) || 1;
    let max = parseInt(input.getAttribute("max")) || 99;
    let nuevo = actual + delta;
    if (nuevo < 1) nuevo = 1;
    if (nuevo > max) nuevo = max;
    input.value = nuevo;
}

function agregarDesdeCard(id) {
    let input = document.getElementById(`qtyCard_${id}`);
    let qty = input ? parseInt(input.value) || 1 : 1;
    agregarCarrito(id, qty);
}

// ==========================================
// 12. PANEL DE ADMINISTRACIÓN EN LA TIENDA (ADMIN)
// ==========================================
function renderizarAdminToolbar() {
    let toolbar = document.getElementById("adminToolbar");
    if (!toolbar) return;

    if (!esAdmin()) {
        toolbar.style.display = "none";
        return;
    }

    toolbar.style.display = "flex";
    toolbar.innerHTML = `
        <div class="admin-toolbar-info">
            <span class="admin-pill">🛠️ MODO ADMINISTRADOR ACTIVO</span>
            <span>Administra el catálogo en vivo: agrega, edita o elimina productos, sube imágenes y crea nuevas categorías.</span>
        </div>
        <div class="admin-toolbar-botones">
            <button type="button" class="boton boton-success" onclick="abrirPanelAdmin('producto')">
                ➕ Agregar Producto
            </button>
            <button type="button" class="boton" onclick="abrirPanelAdmin('categoria')">
                📂 Agregar Categoría
            </button>
            <button type="button" class="boton boton-secundario" onclick="abrirPanelAdmin('lista')">
                📋 Gestionar Lista (${obtenerProductos().length})
            </button>
        </div>
    `;
}

function obtenerModalAdmin() {
    let modal = document.getElementById("modalAdmin");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "modalAdmin";
        modal.className = "modal-overlay";
        document.body.appendChild(modal);
    }
    return modal;
}

function abrirPanelAdmin(tab = "producto", prodEditarId = null) {
    if (!esAdmin()) {
        alert("Debes iniciar sesión como Administrador para acceder a este panel.");
        return;
    }

    let modal = obtenerModalAdmin();
    let categorias = obtenerCategorias();
    productos = obtenerProductos();
    let prodEditar = prodEditarId ? productos.find(p => p.id === parseInt(prodEditarId)) : null;

    let catOpciones = categorias.map(c =>
        `<option value="${c.id}" ${prodEditar && prodEditar.categoria === c.id ? 'selected' : ''}>${c.icono || '📦'} ${escaparHTML(c.nombre)}</option>`
    ).join("");

    let catInicial = prodEditar ? prodEditar.categoria : (categorias[0] ? categorias[0].id : "");
    let catObjInicial = categorias.find(c => c.id === catInicial) || categorias[0];
    let subOpciones = (catObjInicial && catObjInicial.subcategorias ? catObjInicial.subcategorias : []).map(s =>
        `<option value="${s.id}" ${prodEditar && prodEditar.subcategoria === s.id ? 'selected' : ''}>${escaparHTML(s.nombre)}</option>`
    ).join("");

    let imgActual = prodEditar ? prodEditar.imagen : "imagenes/laptoplenovo.jpg";

    let filasTabla = productos.map(p => `
        <tr>
            <td><strong>#${p.id}</strong></td>
            <td>
                <div style="display:flex; align-items:center; gap:8px;">
                    <img src="${p.imagen}" alt="" style="width:36px; height:36px; object-fit:contain; border-radius:6px; background:#f8fafc; border:1px solid #e2e8f0;" onerror="this.src='imagenes/laptoplenovo.jpg'">
                    <span>${escaparHTML(p.nombre)}</span>
                </div>
            </td>
            <td>${escaparHTML(p.categoriaNombre)}</td>
            <td>$${Number(p.precio).toFixed(2)}</td>
            <td>${p.stock} uds</td>
            <td style="white-space:nowrap;">
                <button type="button" class="btn-admin-editar" onclick="abrirPanelAdmin('producto', ${p.id})">✏️ Editar</button>
                <button type="button" class="btn-admin-eliminar" onclick="eliminarProductoAdmin(${p.id}, true)">🗑️</button>
            </td>
        </tr>
    `).join("");

    let listaCatsHTML = categorias.map(c => {
        let count = productos.filter(p => p.categoria === c.id).length;
        let subs = (c.subcategorias || []).map(s => `<span class="admin-sub-chip">${escaparHTML(s.nombre)}</span>`).join(" ");
        return `
            <div class="admin-cat-item">
                <div>
                    <strong>${c.icono || '📦'} ${escaparHTML(c.nombre)}</strong> <small style="color:#64748b;">(${count} productos)</small>
                    <div style="margin-top:4px; display:flex; flex-wrap:wrap; gap:4px;">${subs || '<small style="color:#94a3b8;">Sin subcategorías</small>'}</div>
                </div>
                <button type="button" class="btn-admin-eliminar" onclick="eliminarCategoriaAdmin('${c.id}')" title="Eliminar categoría">🗑️</button>
            </div>
        `;
    }).join("");

    modal.innerHTML = `
        <div class="modal-card modal-admin-card">
            <button type="button" class="modal-close" onclick="cerrarPanelAdmin()" title="Cerrar panel">&times;</button>
            <div class="admin-modal-header">
                <h2>🛠️ Administración de CRHS Technology</h2>
                <p>Gestiona productos, imágenes, precios, existencias y categorías directamente en tu tienda.</p>
            </div>

            <div class="admin-tabs">
                <button type="button" class="admin-tab-btn ${tab === 'producto' ? 'activo' : ''}" onclick="cambiarTabAdmin('producto')">
                    ${prodEditar ? '✏️ Modificar Producto' : '➕ Agregar Producto'}
                </button>
                <button type="button" class="admin-tab-btn ${tab === 'categoria' ? 'activo' : ''}" onclick="cambiarTabAdmin('categoria')">
                    📂 Categorías y Subcategorías
                </button>
                <button type="button" class="admin-tab-btn ${tab === 'lista' ? 'activo' : ''}" onclick="cambiarTabAdmin('lista')">
                    📋 Todos los Productos (${productos.length})
                </button>
            </div>

            <!-- TAB 1: AGREGAR / MODIFICAR PRODUCTO -->
            <div id="adminTabProducto" class="admin-tab-panel" style="display: ${tab === 'producto' ? 'block' : 'none'};">
                <form id="formAdminProducto" onsubmit="guardarProductoAdmin(event)">
                    <input type="hidden" id="adminProdId" value="${prodEditar ? prodEditar.id : ''}">
                    <div class="form-row">
                        <div>
                            <label for="adminProdNombre">Nombre del producto *</label>
                            <input type="text" id="adminProdNombre" required value="${prodEditar ? escaparHTML(prodEditar.nombre) : ''}" placeholder="Ej. Laptop ASUS ROG Strix">
                        </div>
                        <div>
                            <label for="adminProdMarca">Marca *</label>
                            <input type="text" id="adminProdMarca" required value="${prodEditar ? escaparHTML(prodEditar.marca) : ''}" placeholder="Ej. ASUS, Apple, Sony">
                        </div>
                    </div>

                    <div class="form-row">
                        <div>
                            <label for="adminProdCategoria">Categoría *</label>
                            <select id="adminProdCategoria" required onchange="actualizarSubcatsFormularioAdmin()">
                                ${catOpciones}
                            </select>
                        </div>
                        <div>
                            <label for="adminProdSubcategoria">Subcategoría *</label>
                            <select id="adminProdSubcategoria">
                                ${subOpciones}
                                <option value="__otra__">+ Otra / Nueva subcategoría...</option>
                            </select>
                            <input type="text" id="adminProdNuevaSub" placeholder="Escribe nueva subcategoría" style="display:none; margin-top:6px;">
                        </div>
                    </div>

                    <div class="form-row">
                        <div>
                            <label for="adminProdPrecio">Precio (B/. / USD) *</label>
                            <input type="number" step="0.01" min="0.01" id="adminProdPrecio" required value="${prodEditar ? prodEditar.precio : ''}" placeholder="Ej. 299.99">
                        </div>
                        <div>
                            <label for="adminProdStock">Stock disponible (unidades) *</label>
                            <input type="number" min="0" id="adminProdStock" required value="${prodEditar ? prodEditar.stock : 10}" placeholder="Ej. 15">
                        </div>
                    </div>

                    <label for="adminProdDesc">Descripción breve *</label>
                    <textarea id="adminProdDesc" rows="2" required placeholder="Especificaciones y detalles del producto...">${prodEditar ? escaparHTML(prodEditar.descripcion) : ''}</textarea>

                    <div class="admin-imagen-box">
                        <div class="admin-imagen-inputs">
                            <label>Imagen del producto (sube un archivo o pega una URL):</label>
                            <input type="file" id="adminProdImgFile" accept="image/*" onchange="leerImagenAdmin(this)">
                            <input type="text" id="adminProdImgUrl" value="${escaparHTML(imgActual)}" placeholder="O ruta/URL (ej. imagenes/laptoplenovo.jpg)" oninput="actualizarPreviewUrlAdmin(this.value)">
                            <input type="hidden" id="adminProdImgData" value="${escaparHTML(imgActual)}">
                        </div>
                        <div class="admin-imagen-preview">
                            <img id="adminImgPreview" src="${imgActual}" alt="Vista previa" onerror="this.src='imagenes/laptoplenovo.jpg'">
                            <small>Vista previa</small>
                        </div>
                    </div>

                    <div style="display:flex; gap:10px; margin-top:16px; flex-wrap:wrap;">
                        <button type="submit" class="boton boton-success" style="flex:1;">
                            ${prodEditar ? '💾 Guardar Cambios del Producto' : '➕ Agregar Producto a la Tienda'}
                        </button>
                        ${prodEditar ? `<button type="button" class="boton boton-outline" onclick="abrirPanelAdmin('producto', null)">Cancelar edición</button>` : ''}
                    </div>
                </form>
            </div>

            <!-- TAB 2: CATEGORÍAS Y SUBCATEGORÍAS -->
            <div id="adminTabCategoria" class="admin-tab-panel" style="display: ${tab === 'categoria' ? 'block' : 'none'};">
                <form id="formAdminCategoria" onsubmit="guardarCategoriaAdmin(event)" class="admin-cat-form">
                    <h3>➕ Crear Nueva Categoría</h3>
                    <div class="form-row">
                        <div>
                            <label for="adminCatNombre">Nombre de la categoría *</label>
                            <input type="text" id="adminCatNombre" required placeholder="Ej. Impresoras, Redes, Tablets">
                        </div>
                        <div>
                            <label for="adminCatIcono">Icono (Emoji)</label>
                            <input type="text" id="adminCatIcono" value="📦" placeholder="Ej. 🖨️ 📡 📲">
                        </div>
                    </div>
                    <label for="adminCatSubs">Subcategorías iniciales (separadas por coma)</label>
                    <input type="text" id="adminCatSubs" placeholder="Ej. Impresoras Láser, Tinta Continua, Escáneres">
                    <button type="submit" class="boton boton-success" style="margin-top:10px; width:100%;">
                        ➕ Agregar Categoría a la Tienda
                    </button>
                </form>

                <hr style="margin:20px 0; border:none; border-top:1px solid #e2e8f0;">

                <form onsubmit="agregarSubcategoriaExistente(event)" class="admin-cat-form">
                    <h3>↳ Agregar Subcategoría a Categoría Existente</h3>
                    <div class="form-row">
                        <div>
                            <label for="adminSubTargetCat">Categoría destino</label>
                            <select id="adminSubTargetCat">${catOpciones}</select>
                        </div>
                        <div>
                            <label for="adminSubNombreNueva">Nombre de la subcategoría *</label>
                            <input type="text" id="adminSubNombreNueva" required placeholder="Ej. Monitores 4K">
                        </div>
                    </div>
                    <button type="submit" class="boton" style="margin-top:8px; width:100%;">
                        ➕ Agregar Subcategoría
                    </button>
                </form>

                <div style="margin-top:20px;">
                    <h4 style="margin-bottom:10px;">Categorías Actuales (${categorias.length}):</h4>
                    <div class="admin-cats-lista">${listaCatsHTML}</div>
                </div>
            </div>

            <!-- TAB 3: LISTA DE PRODUCTOS -->
            <div id="adminTabLista" class="admin-tab-panel" style="display: ${tab === 'lista' ? 'block' : 'none'};">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px; flex-wrap:wrap;">
                    <input type="text" id="adminFiltroLista" placeholder="🔍 Filtrar tabla de productos..." oninput="filtrarTablaAdmin(this.value)" style="max-width:320px; margin-bottom:0;">
                    <button type="button" class="boton-danger" onclick="restaurarCatalogoOriginal()" style="padding:8px 14px; font-size:13px;">
                        🔄 Restaurar 50 productos originales
                    </button>
                </div>
                <div class="admin-tabla-scroll">
                    <table class="tabla-carrito" id="tablaAdminProductos">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Producto</th>
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>${filasTabla}</tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    // Listener para mostrar input de nueva subcategoría si elige __otra__
    let subSel = document.getElementById("adminProdSubcategoria");
    let subNuevo = document.getElementById("adminProdNuevaSub");
    if (subSel && subNuevo) {
        subSel.addEventListener("change", function() {
            subNuevo.style.display = this.value === "__otra__" ? "block" : "none";
        });
        if (!subSel.value || subSel.value === "__otra__") {
            subNuevo.style.display = "block";
        }
    }

    modal.classList.add("abierto");
    document.body.style.overflow = "hidden";
}

function cerrarPanelAdmin() {
    let modal = document.getElementById("modalAdmin");
    if (modal) modal.classList.remove("abierto");
    if (!document.getElementById("pantallaAcceso")?.classList.contains("abierto")) {
        document.body.style.overflow = "auto";
    }
}

function cambiarTabAdmin(tab) {
    document.querySelectorAll(".admin-tab-btn").forEach(b => b.classList.remove("activo"));
    let pProd = document.getElementById("adminTabProducto");
    let pCat = document.getElementById("adminTabCategoria");
    let pLista = document.getElementById("adminTabLista");

    if (pProd) pProd.style.display = tab === "producto" ? "block" : "none";
    if (pCat) pCat.style.display = tab === "categoria" ? "block" : "none";
    if (pLista) pLista.style.display = tab === "lista" ? "block" : "none";

    let btns = document.querySelectorAll(".admin-tab-btn");
    if (tab === "producto" && btns[0]) btns[0].classList.add("activo");
    if (tab === "categoria" && btns[1]) btns[1].classList.add("activo");
    if (tab === "lista" && btns[2]) btns[2].classList.add("activo");
}

function actualizarSubcatsFormularioAdmin() {
    let catId = document.getElementById("adminProdCategoria").value;
    let subSel = document.getElementById("adminProdSubcategoria");
    let subNuevo = document.getElementById("adminProdNuevaSub");
    if (!subSel) return;

    let categorias = obtenerCategorias();
    let cat = categorias.find(c => c.id === catId);
    let subs = cat && Array.isArray(cat.subcategorias) ? cat.subcategorias : [];

    subSel.innerHTML = subs.map(s => `<option value="${s.id}">${escaparHTML(s.nombre)}</option>`).join("")
        + `<option value="__otra__">+ Otra / Nueva subcategoría...</option>`;

    if (subNuevo) {
        subNuevo.style.display = subs.length === 0 || subSel.value === "__otra__" ? "block" : "none";
    }
}

function leerImagenAdmin(input) {
    if (!input.files || !input.files[0]) return;
    let file = input.files[0];
    let reader = new FileReader();
    reader.onload = function(e) {
        let img = new Image();
        img.onload = function() {
            let maxW = 560;
            let scale = img.width > maxW ? (maxW / img.width) : 1;
            let canvas = document.createElement("canvas");
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            let ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            let dataUrl = canvas.toDataURL("image/jpeg", 0.82);

            document.getElementById("adminProdImgData").value = dataUrl;
            document.getElementById("adminProdImgUrl").value = "(Imagen cargada: " + file.name + ")";
            document.getElementById("adminImgPreview").src = dataUrl;
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function actualizarPreviewUrlAdmin(url) {
    let limpio = url.trim();
    if (!limpio || limpio.startsWith("(Imagen cargada:")) return;
    document.getElementById("adminProdImgData").value = limpio;
    document.getElementById("adminImgPreview").src = limpio;
}

function guardarProductoAdmin(event) {
    event.preventDefault();
    let idVal = document.getElementById("adminProdId").value;
    let nombre = document.getElementById("adminProdNombre").value.trim();
    let marca = document.getElementById("adminProdMarca").value.trim();
    let catId = document.getElementById("adminProdCategoria").value;
    let subSel = document.getElementById("adminProdSubcategoria").value;
    let nuevaSubText = document.getElementById("adminProdNuevaSub").value.trim();
    let precio = parseFloat(document.getElementById("adminProdPrecio").value);
    let stock = parseInt(document.getElementById("adminProdStock").value);
    let descripcion = document.getElementById("adminProdDesc").value.trim();
    let imagen = document.getElementById("adminProdImgData").value.trim() || "imagenes/laptoplenovo.jpg";

    let categorias = obtenerCategorias();
    let catObj = categorias.find(c => c.id === catId);
    let catNombre = catObj ? catObj.nombre : catId;

    let subId = subSel;
    let subNombre = "General";
    if (subSel === "__otra__" && nuevaSubText) {
        subId = slugify(nuevaSubText);
        subNombre = nuevaSubText;
        if (catObj) {
            if (!Array.isArray(catObj.subcategorias)) catObj.subcategorias = [];
            if (!catObj.subcategorias.some(s => s.id === subId)) {
                catObj.subcategorias.push({ id: subId, nombre: subNombre });
                guardarCategorias(categorias);
            }
        }
    } else if (catObj && Array.isArray(catObj.subcategorias)) {
        let sObj = catObj.subcategorias.find(s => s.id === subSel);
        if (sObj) subNombre = sObj.nombre;
    }

    let lista = obtenerProductos();

    if (idVal) {
        let idNum = parseInt(idVal);
        let idx = lista.findIndex(p => p.id === idNum);
        if (idx !== -1) {
            lista[idx] = {
                ...lista[idx],
                nombre,
                marca,
                categoria: catId,
                categoriaNombre: catNombre,
                subcategoria: subId,
                subcategoriaNombre: subNombre,
                precio,
                stock,
                descripcion,
                imagen
            };
            guardarProductos(lista);
            refrescarCatalogoGlobal();
            cerrarPanelAdmin();
            mostrarNotificacion(`✅ Producto "${nombre}" actualizado correctamente.`);
        }
    } else {
        let maxId = lista.reduce((acc, item) => Math.max(acc, item.id || 0), 0);
        let nuevoProd = {
            id: maxId + 1,
            nombre,
            marca,
            categoria: catId,
            categoriaNombre: catNombre,
            subcategoria: subId,
            subcategoriaNombre: subNombre,
            precio,
            stock,
            descripcion,
            imagen
        };
        lista.unshift(nuevoProd);
        guardarProductos(lista);
        refrescarCatalogoGlobal();
        cerrarPanelAdmin();
        mostrarNotificacion(`➕ Producto "${nombre}" agregado a la tienda.`);
    }
}

function editarProductoAdmin(id) {
    abrirPanelAdmin("producto", id);
}

function eliminarProductoAdmin(id, desdeModal = false) {
    id = parseInt(id);
    let lista = obtenerProductos();
    let p = lista.find(item => item.id === id);
    if (!p) return;

    if (!confirm(`¿Seguro que deseas eliminar "${p.nombre}" del catálogo?`)) return;

    lista = lista.filter(item => item.id !== id);
    guardarProductos(lista);
    refrescarCatalogoGlobal();
    mostrarNotificacion(`🗑️ "${p.nombre}" eliminado del catálogo.`);

    if (desdeModal) {
        abrirPanelAdmin("lista");
    }
}

function guardarCategoriaAdmin(event) {
    event.preventDefault();
    let nombre = document.getElementById("adminCatNombre").value.trim();
    let icono = document.getElementById("adminCatIcono").value.trim() || "📦";
    let subsRaw = document.getElementById("adminCatSubs").value.trim();
    if (!nombre) return;

    let id = slugify(nombre);
    let categorias = obtenerCategorias();
    if (categorias.some(c => c.id === id)) {
        alert("Ya existe una categoría con un nombre similar.");
        return;
    }

    let subcategorias = [];
    if (subsRaw) {
        subsRaw.split(",").forEach(s => {
            let clean = s.trim();
            if (clean) subcategorias.push({ id: slugify(clean), nombre: clean });
        });
    }

    categorias.push({ id, nombre, icono, subcategorias });
    guardarCategorias(categorias);
    refrescarCatalogoGlobal();
    abrirPanelAdmin("categoria");
    mostrarNotificacion(`📂 Categoría "${nombre}" agregada al menú.`);
}

function agregarSubcategoriaExistente(event) {
    event.preventDefault();
    let catId = document.getElementById("adminSubTargetCat").value;
    let nombreSub = document.getElementById("adminSubNombreNueva").value.trim();
    if (!nombreSub) return;

    let categorias = obtenerCategorias();
    let cat = categorias.find(c => c.id === catId);
    if (!cat) return;
    if (!Array.isArray(cat.subcategorias)) cat.subcategorias = [];

    let subId = slugify(nombreSub);
    if (cat.subcategorias.some(s => s.id === subId)) {
        alert("Esa subcategoría ya existe en la categoría seleccionada.");
        return;
    }

    cat.subcategorias.push({ id: subId, nombre: nombreSub });
    guardarCategorias(categorias);
    refrescarCatalogoGlobal();
    abrirPanelAdmin("categoria");
    mostrarNotificacion(`↳ Subcategoría "${nombreSub}" agregada a ${cat.nombre}.`);
}

function eliminarCategoriaAdmin(catId) {
    let categorias = obtenerCategorias();
    let cat = categorias.find(c => c.id === catId);
    if (!cat) return;

    let count = obtenerProductos().filter(p => p.categoria === catId).length;
    let msg = count > 0
        ? `La categoría "${cat.nombre}" tiene ${count} productos. ¿Eliminarla igualmente de la lista lateral?`
        : `¿Deseas eliminar la categoría "${cat.nombre}"?`;
    if (!confirm(msg)) return;

    categorias = categorias.filter(c => c.id !== catId);
    guardarCategorias(categorias);
    if (categoriaActiva === catId) {
        categoriaActiva = "todos";
        subcategoriaActiva = null;
    }
    refrescarCatalogoGlobal();
    abrirPanelAdmin("categoria");
    mostrarNotificacion(`🗑️ Categoría "${cat.nombre}" eliminada.`);
}

function filtrarTablaAdmin(texto) {
    let t = (texto || "").toLowerCase().trim();
    document.querySelectorAll("#tablaAdminProductos tbody tr").forEach(tr => {
        tr.style.display = tr.textContent.toLowerCase().includes(t) ? "" : "none";
    });
}

function restaurarCatalogoOriginal() {
    if (!confirm("¿Restaurar los 50 productos y las 5 categorías originales de fábrica? Se perderán los cambios personalizados.")) return;
    localStorage.setItem("cybertech_productos", JSON.stringify(PRODUCTOS_DEFAULT));
    localStorage.setItem("cybertech_categorias", JSON.stringify(CATEGORIAS_DEFAULT));
    categoriaActiva = "todos";
    subcategoriaActiva = null;
    refrescarCatalogoGlobal();
    cerrarPanelAdmin();
    mostrarNotificacion("🔄 Catálogo original de 50 productos restaurado.");
}

// ==========================================
// 13. LOGOS DE BANCOS Y MÉTODOS DE PAGO (PANAMÁ)
// ==========================================
const LOGOS_BANCOS = {
    "Yappy - Banco General": {
        nombre: "Yappy (Banco General)",
        detalle: "Pago móvil instantáneo sin comisiones vía Yappy Panamá.",
        color: "#0055a5",
        svg: `<svg viewBox="0 0 120 36" width="108" height="32"><rect width="120" height="36" rx="8" fill="#0055a5"/><circle cx="20" cy="18" r="10" fill="#ff7a00"/><path d="M16 14 L20 20 L24 14 M20 20 L20 24" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/><text x="36" y="23" font-family="Segoe UI, sans-serif" font-weight="800" font-size="14" fill="#ffffff">Yappy</text></svg>`
    },
    "Banco General (ACH)": {
        nombre: "Banco General",
        detalle: "Transferencia directa o ACH a Cuenta Corriente Banco General.",
        color: "#004b93",
        svg: `<svg viewBox="0 0 130 36" width="118" height="32"><rect width="130" height="36" rx="8" fill="#004b93"/><rect x="8" y="8" width="20" height="20" rx="4" fill="#ff7a00"/><text x="12" y="22" font-family="Segoe UI, sans-serif" font-weight="900" font-size="11" fill="#fff">BG</text><text x="34" y="22" font-family="Segoe UI, sans-serif" font-weight="700" font-size="11" fill="#ffffff">Banco General</text></svg>`
    },
    "Banistmo": {
        nombre: "Banistmo",
        detalle: "Transferencia bancaria Banistmo Panamá (ACH / en línea).",
        color: "#c8102e",
        svg: `<svg viewBox="0 0 120 36" width="108" height="32"><rect width="120" height="36" rx="8" fill="#c8102e"/><circle cx="18" cy="18" r="8" fill="#ffd100"/><path d="M13 21 Q18 12 23 21" stroke="#c8102e" stroke-width="2.2" fill="none"/><text x="32" y="23" font-family="Segoe UI, sans-serif" font-weight="800" font-size="13" fill="#ffffff">Banistmo</text></svg>`
    },
    "BAC Credomatic": {
        nombre: "BAC Credomatic",
        detalle: "Transferencia o pago rápido con BAC Credomatic Panamá.",
        color: "#b91c1c",
        svg: `<svg viewBox="0 0 126 36" width="114" height="32"><rect width="126" height="36" rx="8" fill="#b91c1c"/><polygon points="18,8 28,26 8,26" fill="#ffffff"/><text x="34" y="23" font-family="Segoe UI, sans-serif" font-weight="800" font-size="12" fill="#ffffff">BAC Credomatic</text></svg>`
    },
    "Tarjeta Visa": {
        nombre: "Tarjeta Visa",
        detalle: "Tarjeta de Crédito o Débito Visa con validación segura.",
        color: "#1a1f71",
        svg: `<svg viewBox="0 0 110 36" width="100" height="32"><rect width="110" height="36" rx="8" fill="#1a1f71"/><rect x="0" y="28" width="110" height="8" rx="2" fill="#f7b600"/><text x="55" y="22" text-anchor="middle" font-family="Segoe UI, sans-serif" font-style="italic" font-weight="900" font-size="16" fill="#ffffff">VISA</text></svg>`
    },
    "Tarjeta Mastercard": {
        nombre: "Tarjeta Mastercard",
        detalle: "Tarjeta de Crédito o Débito Mastercard internacional.",
        color: "#1e293b",
        svg: `<svg viewBox="0 0 124 36" width="112" height="32"><rect width="124" height="36" rx="8" fill="#1e293b"/><circle cx="20" cy="18" r="9" fill="#eb001b"/><circle cx="30" cy="18" r="9" fill="#f79e1b" fill-opacity="0.88"/><text x="45" y="22" font-family="Segoe UI, sans-serif" font-weight="700" font-size="11.5" fill="#ffffff">Mastercard</text></svg>`
    },
    "Pago contra entrega": {
        nombre: "Efectivo Contra Entrega",
        detalle: "Paga en efectivo al recibir tu pedido en Ciudad de Panamá.",
        color: "#047857",
        svg: `<svg viewBox="0 0 124 36" width="112" height="32"><rect width="124" height="36" rx="8" fill="#047857"/><rect x="8" y="10" width="22" height="16" rx="3" fill="#a7f3d0"/><circle cx="19" cy="18" r="4" fill="#047857"/><text x="36" y="22" font-family="Segoe UI, sans-serif" font-weight="700" font-size="11.5" fill="#ffffff">Efectivo</text></svg>`
    }
};

function seleccionarMetodoPagoBanco(metodoKey) {
    let select = document.getElementById("metodo");
    if (select && metodoKey !== undefined) {
        select.value = metodoKey;
    }
    let actual = select ? select.value : metodoKey;

    document.querySelectorAll(".banco-opcion-card").forEach(card => {
        card.classList.toggle("activo", card.getAttribute("data-metodo") === actual);
    });

    let preview = document.getElementById("bancoLogoPreview");
    if (!preview) return;

    let info = LOGOS_BANCOS[actual];
    if (!info) {
        preview.innerHTML = `<span style="color:#64748b; font-size:13px;">Selecciona un banco o método arriba para visualizar su logotipo oficial.</span>`;
        return;
    }

    preview.innerHTML = `
        <div class="banco-preview-contenido" style="border-left: 4px solid ${info.color};">
            <div>${info.svg}</div>
            <div>
                <strong style="display:block; color:#0f172a;">${info.nombre}</strong>
                <span style="font-size:12.5px; color:#475569;">${info.detalle}</span>
            </div>
        </div>
    `;
}

// ==========================================
// 14. PROCESO DE COMPRA (contacto.html) CON 7% ITBMS
// ==========================================
function configurarFormulario() {
    let formulario = document.getElementById("formularioCompra");
    if (!formulario) return;

    // Prellenar correo si hay sesión activa
    let sesion = obtenerSesion();
    let correoInput = document.getElementById("correo");
    if (sesion && correoInput && !correoInput.value && sesion.correo.includes("@")) {
        correoInput.value = sesion.correo;
    }

    actualizarResumenCheckout();

    let selectMetodo = document.getElementById("metodo");
    if (selectMetodo) {
        selectMetodo.addEventListener("change", () => seleccionarMetodoPagoBanco(selectMetodo.value));
    }

    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        let carrito = obtenerCarrito();
        if (carrito.length === 0) {
            alert("⚠️ No puede realizar una compra porque el carrito está vacío.\nPor favor agregue productos desde el catálogo.");
            window.location.href = "productos.html";
            return;
        }

        let nombre = document.getElementById("nombre").value.trim();
        let cedula = document.getElementById("cedula") ? document.getElementById("cedula").value.trim() : "N/D";
        let correo = document.getElementById("correo").value.trim();
        let telefono = document.getElementById("telefono").value.trim();
        let direccion = document.getElementById("direccion").value.trim();
        let metodo = document.getElementById("metodo").value;
        let entrega = document.getElementById("entrega") ? document.getElementById("entrega").value : "Envío a domicilio";

        let subtotal = calcularSubtotal();
        let itbms = calcularITBMS();
        let totalCompra = calcularTotal();
        let bancoInfo = LOGOS_BANCOS[metodo];
        let bancoLogoHTML = bancoInfo ? `<div style="margin-top:6px;">${bancoInfo.svg}</div>` : "";

        let ordenNumero = "CRHS-" + Math.floor(100000 + Math.random() * 900000);
        let fechaActual = new Date().toLocaleDateString("es-PA", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });

        let mensaje = document.getElementById("mensajeCompra");
        if (mensaje) {
            const filasFactura = carrito.map((p, i) => {
                const cantidad = Number(p.cantidad) || 0;
                const precio = Number(p.precio) || 0;
                return `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${escaparHTML(p.nombre || "Producto")}</td>
                        <td class="factura-centro">${cantidad}</td>
                        <td class="factura-numero">B/. ${precio.toFixed(2)}</td>
                        <td class="factura-numero">B/. ${(precio * cantidad).toFixed(2)}</td>
                    </tr>`;
            }).join("");

            window.facturaDatosCRHS = {
                numero: ordenNumero, fecha: fechaActual, nombre, cedula, correo,
                telefono, direccion, entrega, metodo, subtotal, itbms, total: totalCompra,
                productos: carrito.map(p => ({nombre:p.nombre || "Producto", cantidad:Number(p.cantidad)||0, precio:Number(p.precio)||0}))
            };

            mensaje.innerHTML = `
                <div class="confirmacion-tarjeta">
                    <div class="confirmacion-icono">✓</div>
                    <h2>¡Compra confirmada exitosamente!</h2>
                    <p class="confirmacion-saludo">
                        Gracias por elegir <strong>CRHS Technology</strong>, ${escaparHTML(nombre)}.
                        Tu comprobante está listo para descargar en PDF.
                    </p>

                    <section id="facturaImprimible" class="factura-documento">
                        <header class="factura-encabezado">
                            <div class="factura-empresa">
                                <div>
                                    <h1>CRHS TECHNOLOGY</h1>
                                    <p>Soluciones tecnológicas y suministros</p>
                                    <p>Vista Alegre, Westland Mall, Pasillo 6 · Panamá</p>
                                    <p>Tel. / WhatsApp: 6548-2658 · Tel. 256-456</p>
                                </div>
                            </div>
                            <div class="factura-titulo">
                                <span>COMPROBANTE</span>
                                <strong>DE COMPRA</strong>
                                <small>ORIGINAL · CLIENTE</small>
                            </div>
                        </header>

                        <div class="factura-franja">
                            <div><span>N.º DE FACTURA</span><strong>${ordenNumero}</strong></div>
                            <div><span>FECHA DE EMISIÓN</span><strong>${fechaActual}</strong></div>
                        </div>

                        <section class="factura-seccion-cliente">
                            <h2>DATOS DEL CLIENTE</h2>
                            <div class="factura-datos-grid">
                                <p><span>Nombre completo</span><strong>${escaparHTML(nombre)}</strong></p>
                                <p><span>Cédula / identificación</span><strong>${escaparHTML(cedula)}</strong></p>
                                <p><span>Correo electrónico</span><strong>${escaparHTML(correo)}</strong></p>
                                <p><span>Teléfono</span><strong>${escaparHTML(telefono)}</strong></p>
                                <p class="factura-dato-ancho"><span>Dirección de entrega</span><strong>${escaparHTML(direccion)}</strong></p>
                                <p><span>Tipo de entrega</span><strong>${escaparHTML(entrega)}</strong></p>
                                <p><span>Método de pago</span><strong>${escaparHTML(metodo)}</strong></p>
                            </div>
                        </section>

                        <section class="factura-seccion-productos">
                            <h2>DETALLE DE LOS PRODUCTOS</h2>
                            <table class="factura-tabla">
                                <thead><tr>
                                    <th>#</th><th>Descripción</th><th>Cant.</th><th>Precio unitario</th><th>Importe</th>
                                </tr></thead>
                                <tbody>${filasFactura}</tbody>
                            </table>
                        </section>

                        <section class="factura-pie-totales">
                            <div class="factura-nota">
                                <strong>Gracias por su preferencia.</strong>
                                <p>Conserve este comprobante como respaldo de su compra.</p>
                                <p>CRHS Technology · Panamá</p>
                            </div>
                            <div class="factura-totales">
                                <p><span>Subtotal</span><strong>B/. ${subtotal.toFixed(2)}</strong></p>
                                <p><span>ITBMS (7%)</span><strong>B/. ${itbms.toFixed(2)}</strong></p>
                                <p class="factura-total"><span>TOTAL</span><strong>B/. ${totalCompra.toFixed(2)}</strong></p>
                            </div>
                        </section>
                        <footer class="factura-legal">
                            <span>Comprobante generado por el sistema de tienda virtual CRHS Technology.</span>
                            <span>Documento de referencia de compra · No constituye factura fiscal.</span>
                        </footer>
                    </section>

                    <div class="factura-acciones no-imprimir">
                        <button type="button" onclick="descargarFacturaPDF()" class="boton boton-outline boton-descargar-factura">
                            ⬇ Descargar factura
                        </button>
                        <a href="index.html" class="boton">🏠 Volver al inicio</a>
                    </div>
                </div>
            `;
            mensaje.scrollIntoView({ behavior: "smooth" });
        }
        localStorage.removeItem("carrito");
        actualizarContador();
        formulario.reset();
        seleccionarMetodoPagoBanco("");
        actualizarResumenCheckout();
    });
}

function actualizarResumenCheckout() {
    let previewContenedor = document.getElementById("checkoutItemsPreview");
    let subtotalSpan = document.getElementById("checkoutSubtotal");
    let itbmsSpan = document.getElementById("checkoutItbms");
    let totalSpan = document.getElementById("checkoutTotal");

    if (!previewContenedor) return;

    let carrito = obtenerCarrito();
    let subtotal = calcularSubtotal();
    let itbms = calcularITBMS();
    let total = calcularTotal();

    if (carrito.length === 0) {
        previewContenedor.innerHTML = `<p style="font-size: 13px; color: #94a3b8; text-align: center; padding: 15px 0;">El carrito está vacío.</p>`;
    } else {
        previewContenedor.innerHTML = carrito.map(p => `
            <div class="checkout-item-mini">
                <span>${escaparHTML(p.nombre)} (x${p.cantidad})</span>
                <strong>$${(Number(p.precio) * p.cantidad).toFixed(2)}</strong>
            </div>
        `).join("");
    }

    if (subtotalSpan) subtotalSpan.textContent = `$${subtotal.toFixed(2)}`;
    if (itbmsSpan) itbmsSpan.textContent = `$${itbms.toFixed(2)}`;
    if (totalSpan) totalSpan.textContent = `$${total.toFixed(2)}`;
}

// ==========================================
// 15. NOTIFICACIÓN VISUAL TOAST Y MENÚ MÓVIL
// ==========================================
function mostrarNotificacion(mensaje) {
    let toast = document.getElementById("cyberToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "cyberToast";
        toast.className = "toast-notificacion";
        document.body.appendChild(toast);
    }

    toast.innerHTML = `<span>🛒</span> <span>${mensaje}</span>`;
    toast.classList.add("mostrar");

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.classList.remove("mostrar");
    }, 2800);
}

function toggleMenu() {
    let nav = document.getElementById("menuNav") || document.querySelector("header nav");
    if (nav) nav.classList.toggle("nav-abierto");
}

function verificarParametrosURL() {
    let urlParams = new URLSearchParams(window.location.search);
    let categoria = urlParams.get("cat");
    let subcategoria = urlParams.get("sub");
    if (categoria) {
        filtrarCategoria(categoria, subcategoria);
    } else {
        renderizarSidebarCategorias();
        renderizarCatalogoProductos();
    }
}

// ==========================================
// 16. INICIALIZACIÓN GLOBAL AL CARGAR EL DOM
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    verificarAccesoIndex();
    actualizarBarraSesion();
    actualizarContador();
    actualizarContadorFavoritos();
    inicializarCarrusel();
    renderizarCategoriasIndex();
    renderizarDestacadosIndex();
    renderizarAdminToolbar();
    mostrarCarrito();
    mostrarFavoritos();
    configurarFormulario();
    verificarParametrosURL();
    actualizarIconosFavoritos();
});

/* Generador PDF integrado: no depende de librerias ni de Internet. */
function descargarFacturaPDF() {
    const d = window.facturaDatosCRHS;
    if (!d) {
        alert("No se encontraron los datos de la factura. Vuelve a finalizar la compra e inténtalo nuevamente.");
        return;
    }

    const W = 595.28, H = 841.89; // A4 en puntos
    const azul = [0.027, 0.349, 0.522], tinta = [0.118, 0.176, 0.235];
    const gris = [0.392, 0.455, 0.545], borde = [0.86, 0.898, 0.929];
    const pages = [];
    let ops = [], y = 0;
    const esc = v => String(v ?? "N/D")
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\x20-\x7E]/g, " ")
        .replace(/([\\()])/g, "\\$1").replace(/\s+/g, " ").trim().slice(0, 140) || "N/D";
    const money = n => "B/. " + Number(n || 0).toFixed(2);
    const rgb = c => c.map(v => Number(v).toFixed(3)).join(" ");
    const rect = (x, top, w, h, color) => {
        ops.push(`${rgb(color)} rg ${x.toFixed(2)} ${(H-top-h).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`);
    };
    const line = (x1, top, x2, color=borde, width=0.7) => {
        ops.push(`${rgb(color)} RG ${width} w ${x1.toFixed(2)} ${(H-top).toFixed(2)} m ${x2.toFixed(2)} ${(H-top).toFixed(2)} l S`);
    };
    const text = (str, x, top, size=9, color=tinta, bold=false, align="left") => {
        const s = esc(str), width = s.length * size * (bold ? 0.56 : 0.51);
        const xx = align === "right" ? x-width : align === "center" ? x-width/2 : x;
        ops.push(`BT /${bold ? "F2" : "F1"} ${size} Tf ${rgb(color)} rg 1 0 0 1 ${xx.toFixed(2)} ${(H-top-size).toFixed(2)} Tm (${s}) Tj ET`);
    };
    const newPage = () => {
        if (ops.length) pages.push(ops.join("\n"));
        ops = []; y = 0;
        // Encabezado corporativo tipografico: limpio, sin imagenes ni recuadros vacios.
        rect(0,0,W,116,[0.035,0.153,0.267]);
        rect(0,0,5,116,[0.02,0.62,0.78]);
        rect(34,22,3,68,[0.02,0.62,0.78]);
        text("CRHS TECHNOLOGY",52,25,21,[1,1,1],true);
        text("TECNOLOGIA  |  ACCESORIOS  |  SOLUCIONES",53,52,7.5,[0.62,0.82,0.90],true);
        line(53,68,315,[0.20,0.38,0.49],0.8);
        text("Soluciones tecnologicas y suministros",53,77,8.5,[0.94,0.97,1]);
        text("Vista Alegre, Westland Mall, Pasillo 6 - Panama",53,91,7,[0.78,0.86,0.92]);
        text("Tel. / WhatsApp: 6548-2658  |  Tel. 256-456",53,103,7,[0.78,0.86,0.92]);
        rect(390,25,158,66,[0.055,0.235,0.365]);
        rect(390,25,2,66,[0.02,0.62,0.78]);
        text("DOCUMENTO COMERCIAL",405,39,6.5,[0.62,0.82,0.90],true);
        text("COMPROBANTE",405,53,12,[1,1,1],true);
        text("DE COMPRA",405,68,10,[1,1,1],true);
        text("ORIGINAL  |  CLIENTE",405,82,6.5,[0.78,0.86,0.92]);
        y=145;
    };
    const section = (label) => { text(label.toUpperCase(),46,y,10,azul,true); y+=15; };
    const rule = top => line(46,top,549,borde,0.65);
    newPage();

    rect(46,y-5,503,54,[0.937,0.969,0.984]);
    text("NUMERO DE FACTURA",60,y+7,7,gris,true);
    text("FECHA DE EMISION",330,y+7,7,gris,true);
    text(d.numero,60,y+25,11,tinta,true);
    text(d.fecha,330,y+25,10,tinta,true);
    y+=70;

    section("Datos del cliente");
    rect(46,y-4,503,92,[0.976,0.984,0.992]);
    const fields=[
        ["Nombre completo",d.nombre],["Cedula / identificacion",d.cedula],
        ["Correo electronico",d.correo],["Telefono",d.telefono],
        ["Direccion de entrega",d.direccion],["Tipo de entrega",d.entrega],
        ["Metodo de pago",d.metodo]
    ];
    fields.forEach((f,i)=>{
        const col=i%2, row=Math.floor(i/2), xx=60+col*245, yy=y+13+row*23;
        text(f[0].toUpperCase(),xx,yy,6.5,gris,true);
        text(f[1],xx,yy+9,8,tinta,true);
    });
    y+=108;

    section("Detalle de los productos");
    const tableHeader=()=>{
        rect(46,y,503,25,azul);
        text("#",55,y+8,8,[1,1,1],true);
        text("DESCRIPCION",82,y+8,8,[1,1,1],true);
        text("CANT.",382,y+8,8,[1,1,1],true,"center");
        text("PRECIO UNIT.",474,y+8,8,[1,1,1],true,"right");
        text("IMPORTE",540,y+8,8,[1,1,1],true,"right");
        y+=25;
    };
    tableHeader();
    (Array.isArray(d.productos)?d.productos:[]).forEach((p,i)=>{
        const name=esc(p.nombre);
        const chunks=[];
        for(let k=0;k<name.length;k+=58) chunks.push(name.slice(k,k+58));
        const rowH=Math.max(25,chunks.length*11+12);
        if(y+rowH>735){ newPage(); tableHeader(); }
        if(i%2===1) rect(46,y,503,rowH,[0.969,0.980,0.988]);
        text(String(i+1),55,y+8,8,tinta);
        chunks.slice(0,3).forEach((part,j)=>text(part,82,y+6+j*10,8,tinta));
        text(String(p.cantidad ?? 1),382,y+8,8,tinta,false,"center");
        text(money(p.precio),474,y+8,8,tinta,false,"right");
        text(money(Number(p.precio||0)*Number(p.cantidad||1)),540,y+8,8,tinta,false,"right");
        line(46,y+rowH,549);
        y+=rowH;
    });
    if(y>690){ newPage(); }
    y+=28;
    text("Gracias por su preferencia.",46,y,10,azul,true);
    text("Conserve este comprobante como respaldo de su compra.",46,y+17,8,gris);
    const totals=[["Subtotal",d.subtotal],["ITBMS (7%)",d.itbms]];
    totals.forEach((r,i)=>{
        text(r[0],385,y+i*22,9,tinta);
        text(money(r[1]),540,y+i*22,9,tinta,false,"right");
        rule(y+14+i*22);
    });
    rect(365,y+51,184,39,azul);
    text("TOTAL",379,y+63,12,[1,1,1],true);
    text(money(d.total),535,y+63,12,[1,1,1],true,"right");

    pages.push(ops.join("\n"));
    const totalPages=pages.length;
    // Logotipo corporativo incrustado en el propio PDF (no depende de rutas ni Internet).
    const objects=[];
    const add=obj=>{objects.push(obj);return objects.length;};
    const catalogId=add("");
    const pagesId=add("");
    const font1=add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
    const font2=add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    const pageIds=[];
    pages.forEach((content,i)=>{
        const footer=`BT /F1 7 Tf 0.392 0.455 0.545 rg 1 0 0 1 190 25 Tm (CRHS Technology - Panama - Comprobante de compra) Tj ET\nBT /F1 7 Tf 0.392 0.455 0.545 rg 1 0 0 1 500 25 Tm (Pagina ${i+1} de ${totalPages}) Tj ET`;
        const stream=content+"\n"+footer;
        const contentId=add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
        const pageId=add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${font1} 0 R /F2 ${font2} 0 R >> >> /Contents ${contentId} 0 R >>`);
        pageIds.push(pageId);
    });
    objects[catalogId-1]=`<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
    objects[pagesId-1]=`<< /Type /Pages /Kids [${pageIds.map(id=>id+" 0 R").join(" ")}] /Count ${pageIds.length} >>`;
    let pdf="%PDF-1.4\n%CRHS\n", offsets=[0];
    objects.forEach((obj,i)=>{offsets.push(pdf.length);pdf+=`${i+1} 0 obj\n${obj}\nendobj\n`;});
    const xref=pdf.length;
    pdf+=`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`;
    for(let i=1;i<offsets.length;i++) pdf+=String(offsets[i]).padStart(10,"0")+" 00000 n \n";
    pdf+=`trailer\n<< /Size ${objects.length+1} /Root ${catalogId} 0 R >>\nstartxref\n${xref}\n%%EOF`;
    const pdfBytes=new Uint8Array(pdf.length);
    for(let i=0;i<pdf.length;i++) pdfBytes[i]=pdf.charCodeAt(i)&255;
    const blob=new Blob([pdfBytes],{type:"application/pdf"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    const numero=String(d.numero||"CRHS").replace(/[^a-zA-Z0-9_-]/g,"");
    a.href=url; a.download="Factura_"+(numero||"CRHS")+".pdf";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
}

