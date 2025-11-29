// script.js (actualizado con compatibilidad para imágenes base64)
function initializeSampleData() {
    try {
        // Verificar si ya existen productos
        if (!localStorage.getItem('products')) {
            const sampleProducts = [
  {
    "id": 1,
    "name": "Cafetera Nespresso",
    "price": 2933.27,
    "category": "Hogar",
    "image": "🏠",
    "description": "Cafetera automática",
    "seller": "Store1",
    "rating": 4.0,
    "reviews": 128,
    "sellerEmail": "store1@example.com"
  },
  {
    "id": 2,
    "name": "Mesa de Comedor Usada",
    "price": 2747.9,
    "category": "Segunda Mano",
    "image": "🔄",
    "description": "Mueble en buen estado",
    "seller": "Store2",
    "rating": 4.5,
    "reviews": 11,
    "sellerEmail": "store2@example.com"
  },
  {
    "id": 3,
    "name": "Hot Wheels Pack",
    "price": 834.06,
    "category": "Juguetes",
    "image": "🎮",
    "description": "Autos coleccionables",
    "seller": "Store3",
    "rating": 4.8,
    "reviews": 382,
    "sellerEmail": "store3@example.com"
  },
  {
    "id": 4,
    "name": "Cien Años de Soledad",
    "price": 1308.84,
    "category": "Libros",
    "image": "📚",
    "description": "Realismo mágico",
    "seller": "Store4",
    "rating": 4.4,
    "reviews": 128,
    "sellerEmail": "store4@example.com"
  },
  {
    "id": 5,
    "name": "Harry Potter y la Piedra Filosofal",
    "price": 270.25,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía juvenil",
    "seller": "Store5",
    "rating": 4.0,
    "reviews": 582,
    "sellerEmail": "store5@example.com"
  },
  {
    "id": 6,
    "name": "Figura de Madera Tallada",
    "price": 2940.29,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Decoración artesanal",
    "seller": "Store6",
    "rating": 5.0,
    "reviews": 574,
    "sellerEmail": "store6@example.com"
  },
  {
    "id": 7,
    "name": "iPhone 14 Pro",
    "price": 1903.71,
    "category": "Tecnología",
    "image": "📱",
    "description": "Smartphone de alta gama",
    "seller": "Store7",
    "rating": 4.8,
    "reviews": 691,
    "sellerEmail": "store7@example.com"
  },
  {
    "id": 8,
    "name": "Hot Wheels Pack",
    "price": 1268.07,
    "category": "Juguetes",
    "image": "🎮",
    "description": "Autos coleccionables",
    "seller": "Store8",
    "rating": 4.4,
    "reviews": 463,
    "sellerEmail": "store8@example.com"
  },
  {
    "id": 9,
    "name": "Notebook Dell Usado",
    "price": 14.07,
    "category": "Segunda Mano",
    "image": "🔄",
    "description": "Laptop reacondicionada",
    "seller": "Store9",
    "rating": 4.1,
    "reviews": 450,
    "sellerEmail": "store9@example.com"
  },
  {
    "id": 10,
    "name": "Aspiradora Robot Roomba",
    "price": 2273.3,
    "category": "Hogar",
    "image": "🏠",
    "description": "Aspiradora inteligente",
    "seller": "Store10",
    "rating": 3.7,
    "reviews": 497,
    "sellerEmail": "store10@example.com"
  },
  {
    "id": 11,
    "name": "Audífonos Bose 700",
    "price": 1605.04,
    "category": "Tecnología",
    "image": "📱",
    "description": "Cancelación de ruido premium",
    "seller": "Store11",
    "rating": 5.0,
    "reviews": 481,
    "sellerEmail": "store11@example.com"
  },
  {
    "id": 12,
    "name": "Bicicleta Mountain Bike",
    "price": 1324.22,
    "category": "Deportes",
    "image": "⚽",
    "description": "Bicicleta todo terreno",
    "seller": "Store12",
    "rating": 3.7,
    "reviews": 533,
    "sellerEmail": "store12@example.com"
  },
  {
    "id": 13,
    "name": "Balón de Fútbol Adidas",
    "price": 1042.91,
    "category": "Deportes",
    "image": "⚽",
    "description": "Balón profesional",
    "seller": "Store13",
    "rating": 4.9,
    "reviews": 260,
    "sellerEmail": "store13@example.com"
  },
  {
    "id": 14,
    "name": "Manta Tejida a Mano",
    "price": 1989.98,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Textil artesanal",
    "seller": "Store14",
    "rating": 4.9,
    "reviews": 53,
    "sellerEmail": "store14@example.com"
  },
  {
    "id": 15,
    "name": "Chaqueta Adidas",
    "price": 242.21,
    "category": "Ropa",
    "image": "👕",
    "description": "Chaqueta deportiva",
    "seller": "Store15",
    "rating": 3.5,
    "reviews": 286,
    "sellerEmail": "store15@example.com"
  },
  {
    "id": 16,
    "name": "Lámpara LED Decorativa",
    "price": 1275.87,
    "category": "Hogar",
    "image": "🏠",
    "description": "Iluminación ambiental",
    "seller": "Store16",
    "rating": 4.6,
    "reviews": 734,
    "sellerEmail": "store16@example.com"
  },
  {
    "id": 17,
    "name": "Lámpara LED Decorativa",
    "price": 2343.45,
    "category": "Hogar",
    "image": "🏠",
    "description": "Iluminación ambiental",
    "seller": "Store17",
    "rating": 4.9,
    "reviews": 795,
    "sellerEmail": "store17@example.com"
  },
  {
    "id": 18,
    "name": "Cien Años de Soledad",
    "price": 331.74,
    "category": "Libros",
    "image": "📚",
    "description": "Realismo mágico",
    "seller": "Store18",
    "rating": 4.2,
    "reviews": 632,
    "sellerEmail": "store18@example.com"
  },
  {
    "id": 19,
    "name": " muñeca Barbie",
    "price": 948.96,
    "category": "Juguetes",
    "image": "🎮",
    "description": "Muñeca articulada",
    "seller": "Store19",
    "rating": 4.6,
    "reviews": 104,
    "sellerEmail": "store19@example.com"
  },
  {
    "id": 20,
    "name": "Cámara Nikon Usada",
    "price": 1547.55,
    "category": "Segunda Mano",
    "image": "🔄",
    "description": "Cámara semiprofesional",
    "seller": "Store20",
    "rating": 4.2,
    "reviews": 530,
    "sellerEmail": "store20@example.com"
  },
  {
    "id": 21,
    "name": "Aspiradora Robot Roomba",
    "price": 620.77,
    "category": "Hogar",
    "image": "🏠",
    "description": "Aspiradora inteligente",
    "seller": "Store21",
    "rating": 4.4,
    "reviews": 370,
    "sellerEmail": "store21@example.com"
  },
  {
    "id": 22,
    "name": "Raqueta de Tenis Wilson",
    "price": 1201.14,
    "category": "Deportes",
    "image": "⚽",
    "description": "Raqueta ligera",
    "seller": "Store22",
    "rating": 3.6,
    "reviews": 243,
    "sellerEmail": "store22@example.com"
  },
  {
    "id": 23,
    "name": "Manta Tejida a Mano",
    "price": 800.3,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Textil artesanal",
    "seller": "Store23",
    "rating": 4.5,
    "reviews": 610,
    "sellerEmail": "store23@example.com"
  },
  {
    "id": 24,
    "name": "Lego Star Wars",
    "price": 2244.92,
    "category": "Juguetes",
    "image": "🎮",
    "description": "Set de construcción",
    "seller": "Store24",
    "rating": 4.7,
    "reviews": 523,
    "sellerEmail": "store24@example.com"
  },
  {
    "id": 25,
    "name": "Kia Rio 2015",
    "price": 490.57,
    "category": "Vehículos",
    "image": "🚗",
    "description": "Vehículo económico",
    "seller": "Store25",
    "rating": 4.2,
    "reviews": 702,
    "sellerEmail": "store25@example.com"
  },
  {
    "id": 26,
    "name": "Audífonos Bose 700",
    "price": 1188.25,
    "category": "Tecnología",
    "image": "📱",
    "description": "Cancelación de ruido premium",
    "seller": "Store26",
    "rating": 4.6,
    "reviews": 752,
    "sellerEmail": "store26@example.com"
  },
  {
    "id": 27,
    "name": "Bicicleta Mountain Bike",
    "price": 1346.02,
    "category": "Deportes",
    "image": "⚽",
    "description": "Bicicleta todo terreno",
    "seller": "Store27",
    "rating": 4.9,
    "reviews": 31,
    "sellerEmail": "store27@example.com"
  },
  {
    "id": 28,
    "name": "Lámpara LED Decorativa",
    "price": 2324.72,
    "category": "Hogar",
    "image": "🏠",
    "description": "Iluminación ambiental",
    "seller": "Store28",
    "rating": 3.6,
    "reviews": 587,
    "sellerEmail": "store28@example.com"
  },
  {
    "id": 29,
    "name": "Harry Potter y la Piedra Filosofal",
    "price": 2767.29,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía juvenil",
    "seller": "Store29",
    "rating": 4.5,
    "reviews": 151,
    "sellerEmail": "store29@example.com"
  },
  {
    "id": 30,
    "name": "PlayStation 4 Usada",
    "price": 772.26,
    "category": "Segunda Mano",
    "image": "🔄",
    "description": "Consola usada en buen estado",
    "seller": "Store30",
    "rating": 4.4,
    "reviews": 687,
    "sellerEmail": "store30@example.com"
  },
  {
    "id": 31,
    "name": "Audífonos Bose 700",
    "price": 1229.49,
    "category": "Tecnología",
    "image": "📱",
    "description": "Cancelación de ruido premium",
    "seller": "Store31",
    "rating": 4.0,
    "reviews": 790,
    "sellerEmail": "store31@example.com"
  },
  {
    "id": 32,
    "name": "Chaqueta Adidas",
    "price": 1178.17,
    "category": "Ropa",
    "image": "👕",
    "description": "Chaqueta deportiva",
    "seller": "Store32",
    "rating": 4.1,
    "reviews": 291,
    "sellerEmail": "store32@example.com"
  },
  {
    "id": 33,
    "name": "El Hobbit",
    "price": 2664.3,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía clásica",
    "seller": "Store33",
    "rating": 4.5,
    "reviews": 170,
    "sellerEmail": "store33@example.com"
  },
  {
    "id": 34,
    "name": "Silla de Oficina Ergonómica",
    "price": 2236.14,
    "category": "Hogar",
    "image": "🏠",
    "description": "Silla para largas jornadas",
    "seller": "Store34",
    "rating": 4.8,
    "reviews": 600,
    "sellerEmail": "store34@example.com"
  },
  {
    "id": 35,
    "name": "Pantalón Levis 501",
    "price": 2602.09,
    "category": "Ropa",
    "image": "👕",
    "description": "Pantalón clásico de mezclilla",
    "seller": "Store35",
    "rating": 4.4,
    "reviews": 546,
    "sellerEmail": "store35@example.com"
  },
  {
    "id": 36,
    "name": "El Hobbit",
    "price": 995.84,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía clásica",
    "seller": "Store36",
    "rating": 4.8,
    "reviews": 403,
    "sellerEmail": "store36@example.com"
  },
  {
    "id": 37,
    "name": "Polera Puma",
    "price": 1367.4,
    "category": "Ropa",
    "image": "👕",
    "description": "Polera de algodón premium",
    "seller": "Store37",
    "rating": 4.2,
    "reviews": 666,
    "sellerEmail": "store37@example.com"
  },
  {
    "id": 38,
    "name": "Laptop ASUS Pro",
    "price": 682.74,
    "category": "Tecnología",
    "image": "📱",
    "description": "Laptop para oficina y gaming",
    "seller": "Store38",
    "rating": 4.5,
    "reviews": 731,
    "sellerEmail": "store38@example.com"
  },
  {
    "id": 39,
    "name": "Audífonos Bose 700",
    "price": 318.58,
    "category": "Tecnología",
    "image": "📱",
    "description": "Cancelación de ruido premium",
    "seller": "Store39",
    "rating": 4.8,
    "reviews": 747,
    "sellerEmail": "store39@example.com"
  },
  {
    "id": 40,
    "name": "Balón de Fútbol Adidas",
    "price": 1832.44,
    "category": "Deportes",
    "image": "⚽",
    "description": "Balón profesional",
    "seller": "Store40",
    "rating": 4.6,
    "reviews": 311,
    "sellerEmail": "store40@example.com"
  },
  {
    "id": 41,
    "name": "Pulsera de Cuero",
    "price": 2475.15,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Accesorio hecho a mano",
    "seller": "Store41",
    "rating": 4.0,
    "reviews": 526,
    "sellerEmail": "store41@example.com"
  },
  {
    "id": 42,
    "name": "El Hobbit",
    "price": 1141.42,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía clásica",
    "seller": "Store42",
    "rating": 3.7,
    "reviews": 648,
    "sellerEmail": "store42@example.com"
  },
  {
    "id": 43,
    "name": "1984 - George Orwell",
    "price": 2777.38,
    "category": "Libros",
    "image": "📚",
    "description": "Novela distópica",
    "seller": "Store43",
    "rating": 4.2,
    "reviews": 315,
    "sellerEmail": "store43@example.com"
  },
  {
    "id": 44,
    "name": "Pintura al Óleo",
    "price": 575.04,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Arte original",
    "seller": "Store44",
    "rating": 3.6,
    "reviews": 245,
    "sellerEmail": "store44@example.com"
  },
  {
    "id": 45,
    "name": " muñeca Barbie",
    "price": 2949.96,
    "category": "Juguetes",
    "image": "🎮",
    "description": "Muñeca articulada",
    "seller": "Store45",
    "rating": 4.3,
    "reviews": 31,
    "sellerEmail": "store45@example.com"
  },
  {
    "id": 46,
    "name": "Figura de Madera Tallada",
    "price": 2004.96,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Decoración artesanal",
    "seller": "Store46",
    "rating": 3.8,
    "reviews": 40,
    "sellerEmail": "store46@example.com"
  },
  {
    "id": 47,
    "name": "Lego Star Wars",
    "price": 2740.37,
    "category": "Juguetes",
    "image": "🎮",
    "description": "Set de construcción",
    "seller": "Store47",
    "rating": 4.2,
    "reviews": 590,
    "sellerEmail": "store47@example.com"
  },
  {
    "id": 48,
    "name": "Vaso de Greda Chilena",
    "price": 522.6,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Artesanía tradicional",
    "seller": "Store48",
    "rating": 4.0,
    "reviews": 189,
    "sellerEmail": "store48@example.com"
  },
  {
    "id": 49,
    "name": "Cámara Nikon Usada",
    "price": 394.59,
    "category": "Segunda Mano",
    "image": "🔄",
    "description": "Cámara semiprofesional",
    "seller": "Store49",
    "rating": 3.8,
    "reviews": 87,
    "sellerEmail": "store49@example.com"
  },
  {
    "id": 50,
    "name": "Olla Eléctrica Oster",
    "price": 480.27,
    "category": "Hogar",
    "image": "🏠",
    "description": "Olla multiuso",
    "seller": "Store50",
    "rating": 4.2,
    "reviews": 261,
    "sellerEmail": "store50@example.com"
  },
  {
    "id": 51,
    "name": "Hot Wheels Pack",
    "price": 2894.19,
    "category": "Juguetes",
    "image": "🎮",
    "description": "Autos coleccionables",
    "seller": "Store51",
    "rating": 4.5,
    "reviews": 653,
    "sellerEmail": "store51@example.com"
  },
  {
    "id": 52,
    "name": "Lego Star Wars",
    "price": 865.25,
    "category": "Juguetes",
    "image": "🎮",
    "description": "Set de construcción",
    "seller": "Store52",
    "rating": 5.0,
    "reviews": 30,
    "sellerEmail": "store52@example.com"
  },
  {
    "id": 53,
    "name": "El Hobbit",
    "price": 1106.38,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía clásica",
    "seller": "Store53",
    "rating": 4.5,
    "reviews": 609,
    "sellerEmail": "store53@example.com"
  },
  {
    "id": 54,
    "name": "Figura de Madera Tallada",
    "price": 1103.66,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Decoración artesanal",
    "seller": "Store54",
    "rating": 4.3,
    "reviews": 433,
    "sellerEmail": "store54@example.com"
  },
  {
    "id": 55,
    "name": "Raqueta de Tenis Wilson",
    "price": 244.04,
    "category": "Deportes",
    "image": "⚽",
    "description": "Raqueta ligera",
    "seller": "Store55",
    "rating": 4.4,
    "reviews": 505,
    "sellerEmail": "store55@example.com"
  },
  {
    "id": 56,
    "name": "Aspiradora Robot Roomba",
    "price": 2607.14,
    "category": "Hogar",
    "image": "🏠",
    "description": "Aspiradora inteligente",
    "seller": "Store56",
    "rating": 4.9,
    "reviews": 575,
    "sellerEmail": "store56@example.com"
  },
  {
    "id": 57,
    "name": "Harry Potter y la Piedra Filosofal",
    "price": 2355.15,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía juvenil",
    "seller": "Store57",
    "rating": 3.9,
    "reviews": 184,
    "sellerEmail": "store57@example.com"
  },
  {
    "id": 58,
    "name": "Harry Potter y la Piedra Filosofal",
    "price": 413.52,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía juvenil",
    "seller": "Store58",
    "rating": 4.6,
    "reviews": 488,
    "sellerEmail": "store58@example.com"
  },
  {
    "id": 59,
    "name": "Pantalón Levis 501",
    "price": 1661.07,
    "category": "Ropa",
    "image": "👕",
    "description": "Pantalón clásico de mezclilla",
    "seller": "Store59",
    "rating": 4.6,
    "reviews": 248,
    "sellerEmail": "store59@example.com"
  },
  {
    "id": 60,
    "name": "Notebook Dell Usado",
    "price": 2561.18,
    "category": "Segunda Mano",
    "image": "🔄",
    "description": "Laptop reacondicionada",
    "seller": "Store60",
    "rating": 4.7,
    "reviews": 235,
    "sellerEmail": "store60@example.com"
  },
  {
    "id": 61,
    "name": "Aspiradora Robot Roomba",
    "price": 2127.78,
    "category": "Hogar",
    "image": "🏠",
    "description": "Aspiradora inteligente",
    "seller": "Store61",
    "rating": 4.9,
    "reviews": 570,
    "sellerEmail": "store61@example.com"
  },
  {
    "id": 62,
    "name": "Zapatillas Nike Revolution",
    "price": 1392.64,
    "category": "Ropa",
    "image": "👕",
    "description": "Calzado cómodo para correr",
    "seller": "Store62",
    "rating": 3.7,
    "reviews": 27,
    "sellerEmail": "store62@example.com"
  },
  {
    "id": 63,
    "name": "Pintura al Óleo",
    "price": 1413.01,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Arte original",
    "seller": "Store63",
    "rating": 3.9,
    "reviews": 728,
    "sellerEmail": "store63@example.com"
  },
  {
    "id": 64,
    "name": "Cien Años de Soledad",
    "price": 2800.81,
    "category": "Libros",
    "image": "📚",
    "description": "Realismo mágico",
    "seller": "Store64",
    "rating": 3.7,
    "reviews": 75,
    "sellerEmail": "store64@example.com"
  },
  {
    "id": 65,
    "name": "Vaso de Greda Chilena",
    "price": 1886.86,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Artesanía tradicional",
    "seller": "Store65",
    "rating": 4.6,
    "reviews": 487,
    "sellerEmail": "store65@example.com"
  },
  {
    "id": 66,
    "name": "Lámpara LED Decorativa",
    "price": 1062.91,
    "category": "Hogar",
    "image": "🏠",
    "description": "Iluminación ambiental",
    "seller": "Store66",
    "rating": 3.9,
    "reviews": 598,
    "sellerEmail": "store66@example.com"
  },
  {
    "id": 67,
    "name": "Cámara Nikon Usada",
    "price": 663.03,
    "category": "Segunda Mano",
    "image": "🔄",
    "description": "Cámara semiprofesional",
    "seller": "Store67",
    "rating": 4.3,
    "reviews": 311,
    "sellerEmail": "store67@example.com"
  },
  {
    "id": 68,
    "name": "Hoodie Champion",
    "price": 1106.79,
    "category": "Ropa",
    "image": "👕",
    "description": "Polerón de abrigo clásico",
    "seller": "Store68",
    "rating": 4.7,
    "reviews": 716,
    "sellerEmail": "store68@example.com"
  },
  {
    "id": 69,
    "name": "Guantes de Box Everlast",
    "price": 1404.36,
    "category": "Deportes",
    "image": "⚽",
    "description": "Guantes acolchados",
    "seller": "Store69",
    "rating": 4.5,
    "reviews": 697,
    "sellerEmail": "store69@example.com"
  },
  {
    "id": 70,
    "name": "PlayStation 4 Usada",
    "price": 1905.39,
    "category": "Segunda Mano",
    "image": "🔄",
    "description": "Consola usada en buen estado",
    "seller": "Store70",
    "rating": 3.6,
    "reviews": 762,
    "sellerEmail": "store70@example.com"
  },
  {
    "id": 71,
    "name": "Vaso de Greda Chilena",
    "price": 88.08,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Artesanía tradicional",
    "seller": "Store71",
    "rating": 3.9,
    "reviews": 770,
    "sellerEmail": "store71@example.com"
  },
  {
    "id": 72,
    "name": "El Hobbit",
    "price": 765.76,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía clásica",
    "seller": "Store72",
    "rating": 3.6,
    "reviews": 728,
    "sellerEmail": "store72@example.com"
  },
  {
    "id": 73,
    "name": "Chaqueta Adidas",
    "price": 520.38,
    "category": "Ropa",
    "image": "👕",
    "description": "Chaqueta deportiva",
    "seller": "Store73",
    "rating": 4.6,
    "reviews": 463,
    "sellerEmail": "store73@example.com"
  },
  {
    "id": 74,
    "name": "Harry Potter y la Piedra Filosofal",
    "price": 1547.77,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía juvenil",
    "seller": "Store74",
    "rating": 4.2,
    "reviews": 151,
    "sellerEmail": "store74@example.com"
  },
  {
    "id": 75,
    "name": "Cámara Nikon Usada",
    "price": 2888.67,
    "category": "Segunda Mano",
    "image": "🔄",
    "description": "Cámara semiprofesional",
    "seller": "Store75",
    "rating": 4.0,
    "reviews": 474,
    "sellerEmail": "store75@example.com"
  },
  {
    "id": 76,
    "name": "Silla de Oficina Ergonómica",
    "price": 1648.95,
    "category": "Hogar",
    "image": "🏠",
    "description": "Silla para largas jornadas",
    "seller": "Store76",
    "rating": 4.1,
    "reviews": 10,
    "sellerEmail": "store76@example.com"
  },
  {
    "id": 77,
    "name": "Hoodie Champion",
    "price": 1786.42,
    "category": "Ropa",
    "image": "👕",
    "description": "Polerón de abrigo clásico",
    "seller": "Store77",
    "rating": 4.5,
    "reviews": 768,
    "sellerEmail": "store77@example.com"
  },
  {
    "id": 78,
    "name": "Harry Potter y la Piedra Filosofal",
    "price": 327.99,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía juvenil",
    "seller": "Store78",
    "rating": 4.3,
    "reviews": 250,
    "sellerEmail": "store78@example.com"
  },
  {
    "id": 79,
    "name": "Moto Yamaha FZ",
    "price": 2372.76,
    "category": "Vehículos",
    "image": "🚗",
    "description": "Moto deportiva",
    "seller": "Store79",
    "rating": 4.5,
    "reviews": 208,
    "sellerEmail": "store79@example.com"
  },
  {
    "id": 80,
    "name": "Raqueta de Tenis Wilson",
    "price": 526.94,
    "category": "Deportes",
    "image": "⚽",
    "description": "Raqueta ligera",
    "seller": "Store80",
    "rating": 3.6,
    "reviews": 769,
    "sellerEmail": "store80@example.com"
  },
  {
    "id": 81,
    "name": "Bicicleta Urbana Usada",
    "price": 2850.73,
    "category": "Segunda Mano",
    "image": "🔄",
    "description": "Transporte económico",
    "seller": "Store81",
    "rating": 4.6,
    "reviews": 532,
    "sellerEmail": "store81@example.com"
  },
  {
    "id": 82,
    "name": "Lego Star Wars",
    "price": 1953.97,
    "category": "Juguetes",
    "image": "🎮",
    "description": "Set de construcción",
    "seller": "Store82",
    "rating": 3.9,
    "reviews": 641,
    "sellerEmail": "store82@example.com"
  },
  {
    "id": 83,
    "name": "Figura de Madera Tallada",
    "price": 2993.92,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Decoración artesanal",
    "seller": "Store83",
    "rating": 4.2,
    "reviews": 448,
    "sellerEmail": "store83@example.com"
  },
  {
    "id": 84,
    "name": "Raqueta de Tenis Wilson",
    "price": 972.05,
    "category": "Deportes",
    "image": "⚽",
    "description": "Raqueta ligera",
    "seller": "Store84",
    "rating": 4.1,
    "reviews": 758,
    "sellerEmail": "store84@example.com"
  },
  {
    "id": 85,
    "name": "Figura de Madera Tallada",
    "price": 995.09,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Decoración artesanal",
    "seller": "Store85",
    "rating": 4.6,
    "reviews": 65,
    "sellerEmail": "store85@example.com"
  },
  {
    "id": 86,
    "name": "Manta Tejida a Mano",
    "price": 2282.01,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Textil artesanal",
    "seller": "Store86",
    "rating": 4.3,
    "reviews": 520,
    "sellerEmail": "store86@example.com"
  },
  {
    "id": 87,
    "name": "Harry Potter y la Piedra Filosofal",
    "price": 2212.71,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía juvenil",
    "seller": "Store87",
    "rating": 4.7,
    "reviews": 484,
    "sellerEmail": "store87@example.com"
  },
  {
    "id": 88,
    "name": "Scooter Eléctrico",
    "price": 536.15,
    "category": "Vehículos",
    "image": "🚗",
    "description": "Transporte urbano",
    "seller": "Store88",
    "rating": 4.9,
    "reviews": 609,
    "sellerEmail": "store88@example.com"
  },
  {
    "id": 89,
    "name": "Smartwatch Xiaomi",
    "price": 732.37,
    "category": "Tecnología",
    "image": "📱",
    "description": "Reloj inteligente económico",
    "seller": "Store89",
    "rating": 4.7,
    "reviews": 410,
    "sellerEmail": "store89@example.com"
  },
  {
    "id": 90,
    "name": "Figura de Madera Tallada",
    "price": 1418.15,
    "category": "Artesanías",
    "image": "🖼️",
    "description": "Decoración artesanal",
    "seller": "Store90",
    "rating": 4.8,
    "reviews": 793,
    "sellerEmail": "store90@example.com"
  },
  {
    "id": 91,
    "name": "Tablet Samsung S8",
    "price": 1244.61,
    "category": "Tecnología",
    "image": "📱",
    "description": "Tablet de alto rendimiento",
    "seller": "Store91",
    "rating": 4.4,
    "reviews": 280,
    "sellerEmail": "store91@example.com"
  },
  {
    "id": 92,
    "name": "Moto Yamaha FZ",
    "price": 2336.17,
    "category": "Vehículos",
    "image": "🚗",
    "description": "Moto deportiva",
    "seller": "Store92",
    "rating": 4.2,
    "reviews": 643,
    "sellerEmail": "store92@example.com"
  },
  {
    "id": 93,
    "name": "Harry Potter y la Piedra Filosofal",
    "price": 862.15,
    "category": "Libros",
    "image": "📚",
    "description": "Fantasía juvenil",
    "seller": "Store93",
    "rating": 3.6,
    "reviews": 769,
    "sellerEmail": "store93@example.com"
  },
  {
    "id": 94,
    "name": "Audífonos Bose 700",
    "price": 2334.38,
    "category": "Tecnología",
    "image": "📱",
    "description": "Cancelación de ruido premium",
    "seller": "Store94",
    "rating": 4.0,
    "reviews": 248,
    "sellerEmail": "store94@example.com"
  },
  {
    "id": 95,
    "name": "Cafetera Nespresso",
    "price": 2196.92,
    "category": "Hogar",
    "image": "🏠",
    "description": "Cafetera automática",
    "seller": "Store95",
    "rating": 3.9,
    "reviews": 321,
    "sellerEmail": "store95@example.com"
  },
  {
    "id": 96,
    "name": "Cafetera Nespresso",
    "price": 319.29,
    "category": "Hogar",
    "image": "🏠",
    "description": "Cafetera automática",
    "seller": "Store96",
    "rating": 4.9,
    "reviews": 430,
    "sellerEmail": "store96@example.com"
  },
  {
    "id": 97,
    "name": "Toyota Corolla 2018",
    "price": 1769.32,
    "category": "Vehículos",
    "image": "🚗",
    "description": "Automóvil usado",
    "seller": "Store97",
    "rating": 5.0,
    "reviews": 395,
    "sellerEmail": "store97@example.com"
  },
  {
    "id": 98,
    "name": "Polera Puma",
    "price": 2812.38,
    "category": "Ropa",
    "image": "👕",
    "description": "Polera de algodón premium",
    "seller": "Store98",
    "rating": 3.6,
    "reviews": 703,
    "sellerEmail": "store98@example.com"
  },
  {
    "id": 99,
    "name": "Caminadora ProForm",
    "price": 987.72,
    "category": "Deportes",
    "image": "⚽",
    "description": "Máquina para correr",
    "seller": "Store99",
    "rating": 3.9,
    "reviews": 131,
    "sellerEmail": "store99@example.com"
  },
  {
    "id": 100,
    "name": "Kia Rio 2015",
    "price": 2993.12,
    "category": "Vehículos",
    "image": "🚗",
    "description": "Vehículo económico",
    "seller": "Store100",
    "rating": 4.3,
    "reviews": 374,
    "sellerEmail": "store100@example.com"
  }
]
            
            localStorage.setItem('products', JSON.stringify(sampleProducts));
        }

        // Verificar si ya existen usuarios
        if (!localStorage.getItem('users')) {
            const sampleUsers = [
                {
                    firstname: "Juan",
                    lastname: "Pérez",
                    email: "juan@example.com",
                    password: "password123",
                    userType: "both",
                    registrationDate: new Date().toLocaleDateString()
                }
            ];
            localStorage.setItem('users', JSON.stringify(sampleUsers));
        }

        // Inicializar compras si no existen
        if (!localStorage.getItem('purchases')) {
            localStorage.setItem('purchases', JSON.stringify([]));
        }
    } catch (e) {
        console.error('Error al inicializar datos:', e);
    }
}

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para mostrar notificaciones
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Estilos de notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s;
        box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    `;

    // Colores según el tipo
    const colors = {
        success: '#2ecc71',
        error: '#e74c3c',
        info: '#3498db',
        warning: '#f39c12'
    };

    notification.style.backgroundColor = colors[type] || colors.info;

    document.body.appendChild(notification);

    // Animación de entrada
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 100);

    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Verificar si el usuario está autenticado
function checkAuth() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return null;
    }
    return currentUser;
}

// Función para cerrar sesión
function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Función para cargar productos por categoría
function loadProductsByCategory(category) {
    try {
        const products = JSON.parse(localStorage.getItem('products')) || [];
        const filteredProducts = category === 'all'
            ? products
            : products.filter(product => product.category === category);

        return filteredProducts;
    } catch (e) {
        console.error('Error al cargar productos por categoría:', e);
        return [];
    }
}

// Función para agregar una compra
function addPurchase(product) {
    try {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
        if (!currentUser) return false;

        const purchases = JSON.parse(localStorage.getItem('purchases')) || [];
        const newPurchase = {
            id: purchases.length > 0 ? Math.max(...purchases.map(p => p.id)) + 1 : 1,
            productId: product.id,
            productName: product.name,
            price: product.price,
            buyerEmail: currentUser.email,
            purchaseDate: new Date().toLocaleDateString(),
            status: 'Completado'
        };

        purchases.push(newPurchase);
        localStorage.setItem('purchases', JSON.stringify(purchases));
        return true;
    } catch (e) {
        console.error('Error al agregar compra:', e);
        return false;
    }
}

// Función para obtener compras del usuario actual
function getUserPurchases() {
    try {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
        if (!currentUser) return [];

        const purchases = JSON.parse(localStorage.getItem('purchases')) || [];
        return purchases.filter(purchase => purchase.buyerEmail === currentUser.email);
    } catch (e) {
        console.error('Error al obtener compras del usuario:', e);
        return [];
    }
}

// Función para obtener productos del usuario actual
function getUserProducts() {
    try {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
        if (!currentUser) return [];

        const products = JSON.parse(localStorage.getItem('products')) || [];
        return products.filter(product => product.sellerEmail === currentUser.email);
    } catch (e) {
        console.error('Error al obtener productos del usuario:', e);
        return [];
    }
}

// Función para agregar un producto (actualizada para compatibilidad con imágenes base64)
function addProduct(productData) {
    try {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
        if (!currentUser) return false;

        const products = JSON.parse(localStorage.getItem('products')) || [];
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

        const newProduct = {
            id: newId,
            name: productData.name,
            price: parseFloat(productData.price),
            category: productData.category,
            description: productData.description,
            seller: currentUser.firstname + ' ' + currentUser.lastname,
            sellerEmail: currentUser.email,
            image: productData.image || getCategoryIcon(productData.category),
            rating: 0,
            reviews: 0
        };

        products.push(newProduct);
        localStorage.setItem('products', JSON.stringify(products));
        return true;
    } catch (e) {
        console.error('Error al agregar producto:', e);
        return false;
    }
}

// Función para obtener icono de categoría
function getCategoryIcon(category) {
    const icons = {
        'Tecnología': '📱',
        'Ropa': '👕',
        'Hogar': '🏠',
        'Juguetes': '🎮',
        'Libros': '📚',
        'Deportes': '⚽',
        'Artesanías': '🖼️',
        'Vehículos': '🚗',
        'Segunda Mano': '🔄',
        'Tecnologia': '📱',
        'Deporte': '⚽'
    };
    return icons[category] || '📦';
}

// Inicializar datos al cargar la aplicación
document.addEventListener('DOMContentLoaded', function () {
    initializeSampleData();
});
