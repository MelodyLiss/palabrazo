// Datos de ejemplo para arrancar el banco de tarjetas y la configuración.

export const PUNTAJES_POR_DEFECTO = { circulo: 1, estrella: 2, tresEnRaya: 3 };

export const MAZOS_INICIALES = [
  {
    nombre: 'Clásicos',
    descripcion: 'Consignas generales para cualquier grupo',
    color: 'amarillo',
    consignas: [
      'Animales domésticos',
      'Países a los que quisieras viajar',
      'Cosas que hay en una cocina',
      'Verbos que terminen en "ar"',
      'Cosas que puedes encontrar en el desierto',
      'Frutas de color rojo',
      'Deportes que se juegan con pelota',
      'Cosas que llevas a la playa',
      'Profesiones que usan uniforme',
      'Excusas para llegar tarde',
    ],
  },
  {
    nombre: 'Completa la frase',
    descripcion: 'Rellena el espacio en blanco',
    color: 'fucsia',
    consignas: [
      'Completa: "Ojalá tuviera más ____"',
      'Completa: "¿Por qué estoy tan ____?"',
      'Completa: "Mi superpoder sería ____"',
      'Completa: "Nunca salgo de casa sin ____"',
    ],
  },
  {
    nombre: 'One Piece',
    descripcion: 'Para fans del anime',
    color: 'celeste',
    consignas: [
      'Villanos de One Piece',
      'Frutas del diablo',
      'Miembros de la tripulación de Luffy',
      'Islas o lugares de One Piece',
    ],
  },
];
