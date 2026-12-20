// Catálogo local de demostración GlowUpSV.
// No es el catálogo de producción de pico ni de ningún Firestore.
const MOCK_CATALOG = [
  {
    "id": "gu-face-cleanser",
    "name": "Limpiador facial diario",
    "price": 8.5,
    "stock": 24,
    "desc": "Gel suave para limpiar grasa y suciedad sin resecar. Base del glow-up: piel limpia, sin brillo excesivo.",
    "categoria": "Cuidado facial",
    "imageUrl": "/imagenes/mock/gu-face-cleanser.jpg",
    "orden": 1,
    "updatedAt": 1
  },
  {
    "id": "gu-vitc-serum",
    "name": "Sérum vitamina C 30 ml",
    "price": 14.9,
    "stock": 18,
    "desc": "Sérum antioxidante para un tono más uniforme y aspecto descansado. Úsalo de día bajo el protector solar.",
    "categoria": "Cuidado facial",
    "imageUrl": "/imagenes/mock/gu-vitc-serum.jpg",
    "orden": 2,
    "updatedAt": 1
  },
  {
    "id": "gu-matte-moist",
    "name": "Hidratante mate 50 ml",
    "price": 11.5,
    "stock": 20,
    "desc": "Hidratación ligera con acabado mate. Pensado para piel masculina que no quiere verse grasosa.",
    "categoria": "Cuidado facial",
    "imageUrl": "/imagenes/mock/gu-matte-moist.jpg",
    "orden": 3,
    "updatedAt": 1
  },
  {
    "id": "gu-eye-caffeine",
    "name": "Contorno de ojos con cafeína",
    "price": 9.9,
    "stock": 16,
    "desc": "Reduce la apariencia de ojeras e hinchazón. Aplicar con toques suaves por la mañana.",
    "categoria": "Cuidado facial",
    "imageUrl": "/imagenes/mock/gu-eye-caffeine.jpg",
    "orden": 4,
    "updatedAt": 1
  },
  {
    "id": "gu-spf50",
    "name": "Protector solar facial SPF 50",
    "price": 12.5,
    "stock": 22,
    "desc": "Protección diaria de amplio espectro. El paso que más cambia la piel a mediano plazo.",
    "categoria": "Cuidado facial",
    "imageUrl": "/imagenes/mock/gu-spf50.jpg",
    "orden": 5,
    "updatedAt": 1
  },
  {
    "id": "gu-enzyme-peel",
    "name": "Exfoliante enzimático",
    "price": 10.0,
    "stock": 14,
    "desc": "Exfoliación suave 2–3 veces por semana para textura más lisa y mejor absorción del resto de la rutina.",
    "categoria": "Cuidado facial",
    "imageUrl": "/imagenes/mock/gu-enzyme-peel.jpg",
    "orden": 6,
    "updatedAt": 1
  },
  {
    "id": "gu-density-shampoo",
    "name": "Shampoo densificante",
    "price": 9.5,
    "stock": 19,
    "desc": "Limpieza diaria que deja el cabello con más cuerpo. Sin siliconas pesadas.",
    "categoria": "Cabello",
    "imageUrl": "/imagenes/mock/gu-density-shampoo.jpg",
    "orden": 7,
    "updatedAt": 1
  },
  {
    "id": "gu-light-cond",
    "name": "Acondicionador ligero",
    "price": 8.9,
    "stock": 17,
    "desc": "Desenreda y suaviza sin aplastar el volumen. Ideal después del shampoo densificante.",
    "categoria": "Cabello",
    "imageUrl": "/imagenes/mock/gu-light-cond.jpg",
    "orden": 8,
    "updatedAt": 1
  },
  {
    "id": "gu-hair-oil",
    "name": "Aceite capilar nutritivo",
    "price": 7.5,
    "stock": 15,
    "desc": "Unas gotas en puntas para controlar frizz y dar brillo natural, sin aspecto mojado.",
    "categoria": "Cabello",
    "imageUrl": "/imagenes/mock/gu-hair-oil.jpg",
    "orden": 9,
    "updatedAt": 1
  },
  {
    "id": "gu-matte-clay",
    "name": "Cera mate de textura",
    "price": 6.9,
    "stock": 21,
    "desc": "Fijación media con acabado mate. Para peinados con movimiento, no efecto casco.",
    "categoria": "Cabello",
    "imageUrl": "/imagenes/mock/gu-matte-clay.jpg",
    "orden": 10,
    "updatedAt": 1
  },
  {
    "id": "gu-volume-powder",
    "name": "Polvo de volumen",
    "price": 7.9,
    "stock": 13,
    "desc": "Aporta volumen en la raíz en segundos. Perfecto para cabello fino o lacio.",
    "categoria": "Cabello",
    "imageUrl": "/imagenes/mock/gu-volume-powder.jpg",
    "orden": 11,
    "updatedAt": 1
  },
  {
    "id": "gu-beard-oil",
    "name": "Aceite de barba",
    "price": 8.5,
    "stock": 20,
    "desc": "Suaviza el vello y hidrata la piel debajo de la barba. Aroma amaderado discreto.",
    "categoria": "Barba",
    "imageUrl": "/imagenes/mock/gu-beard-oil.jpg",
    "orden": 12,
    "updatedAt": 1
  },
  {
    "id": "gu-beard-balm",
    "name": "Bálsamo de barba",
    "price": 7.9,
    "stock": 16,
    "desc": "Define y controla la barba durante el día. Acabado natural, sin brillo excesivo.",
    "categoria": "Barba",
    "imageUrl": "/imagenes/mock/gu-beard-balm.jpg",
    "orden": 13,
    "updatedAt": 1
  },
  {
    "id": "gu-beard-wash",
    "name": "Shampoo de barba",
    "price": 6.5,
    "stock": 18,
    "desc": "Limpia la barba sin resecar. Úsalo en lugar del jabón corporal.",
    "categoria": "Barba",
    "imageUrl": "/imagenes/mock/gu-beard-wash.jpg",
    "orden": 14,
    "updatedAt": 1
  },
  {
    "id": "gu-beard-brush",
    "name": "Cepillo de cerdas para barba",
    "price": 5.5,
    "stock": 25,
    "desc": "Distribuye el aceite y ordena el vello. Cerdas firmes de uso diario.",
    "categoria": "Barba",
    "imageUrl": "/imagenes/mock/gu-beard-brush.jpg",
    "orden": 15,
    "updatedAt": 1
  },
  {
    "id": "gu-shave-foam",
    "name": "Espuma de afeitar",
    "price": 5.9,
    "stock": 23,
    "desc": "Deslizamiento cómodo para un afeitado al ras con menos irritación.",
    "categoria": "Afeitado",
    "imageUrl": "/imagenes/mock/gu-shave-foam.jpg",
    "orden": 16,
    "updatedAt": 1
  },
  {
    "id": "gu-aftershave",
    "name": "Bálsamo after shave",
    "price": 7.5,
    "stock": 17,
    "desc": "Calma la piel después del afeitado. Sin alcohol que arda.",
    "categoria": "Afeitado",
    "imageUrl": "/imagenes/mock/gu-aftershave.jpg",
    "orden": 17,
    "updatedAt": 1
  },
  {
    "id": "gu-safety-razor",
    "name": "Rastrillo de seguridad",
    "price": 16.9,
    "stock": 12,
    "desc": "Afeitado preciso y reutilizable. Incluye 5 hojas de recambio.",
    "categoria": "Afeitado",
    "imageUrl": "/imagenes/mock/gu-safety-razor.jpg",
    "orden": 18,
    "updatedAt": 1
  },
  {
    "id": "gu-edp-woods",
    "name": "Eau de parfum maderas",
    "price": 24.9,
    "stock": 10,
    "desc": "Fragancia masculina de cedro, vetiver y ámbar. Duración media-alta para el día o la noche.",
    "categoria": "Fragancia",
    "imageUrl": "/imagenes/mock/gu-edp-woods.jpg",
    "orden": 19,
    "updatedAt": 1
  },
  {
    "id": "gu-mineral-deo",
    "name": "Desodorante mineral",
    "price": 6.5,
    "stock": 26,
    "desc": "Protección diaria sin alcohol. Compatible con la rutina de cuidado corporal.",
    "categoria": "Fragancia",
    "imageUrl": "/imagenes/mock/gu-mineral-deo.jpg",
    "orden": 20,
    "updatedAt": 1
  },
  {
    "id": "gu-body-wash",
    "name": "Gel de ducha energizante",
    "price": 7.2,
    "stock": 22,
    "desc": "Limpieza corporal con aroma fresco. No sustituye el limpiador facial.",
    "categoria": "Cuerpo",
    "imageUrl": "/imagenes/mock/gu-body-wash.jpg",
    "orden": 21,
    "updatedAt": 1
  },
  {
    "id": "gu-body-lotion",
    "name": "Crema corporal ligera",
    "price": 8.9,
    "stock": 15,
    "desc": "Hidrata brazos, pecho y piernas después de la ducha. Absorción rápida.",
    "categoria": "Cuerpo",
    "imageUrl": "/imagenes/mock/gu-body-lotion.jpg",
    "orden": 22,
    "updatedAt": 1
  },
  {
    "id": "gu-starter-kit",
    "name": "Kit glow-up esencial",
    "price": 29.9,
    "stock": 8,
    "desc": "Limpiador, hidratante, protector solar y aceite de barba. La rutina mínima para empezar.",
    "categoria": "Estilo",
    "imageUrl": "/imagenes/mock/gu-starter-kit.jpg",
    "orden": 23,
    "updatedAt": 1
  },
  {
    "id": "gu-face-towel",
    "name": "Toalla facial de microfibra",
    "price": 4.9,
    "stock": 30,
    "desc": "Secado suave para no irritar la piel. Un básico del baño.",
    "categoria": "Estilo",
    "imageUrl": "/imagenes/mock/gu-face-towel.jpg",
    "orden": 24,
    "updatedAt": 1
  }
];
const USE_MOCK_CATALOG = false;
