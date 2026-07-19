// Catálogo de relojes de Casa Volponi.
// Para agregar un reloj nuevo, simplemente añadí un objeto a este array.
// La grilla y las tarjetas se generan automáticamente.

export type Watch = {
  id: string
  brand: string
  model: string
  description: string
  price: string
  /** Primera imagen = portada. Agregá más para el carrusel. */
  images: string[]
  alt: string
}

export const brands = ['Seiko', 'Citizen', 'Tissot', 'Orient'] as const

export const watches: Watch[] = [
  {
    id: 'seiko-5-sports',
    brand: 'Seiko',
    model: 'Seiko 5 Sports SRPE55',
    description:
      'Reloj Seiko 5 Sports SRPE55 automático con movimiento a la vista',
    price: 'USD 450',
    images: ['/images/Seiko-5-Sports.jpeg',
      '/images/Seiko-5-Sports2.jpeg',
      '/images/Seiko-5-Sports3.jpeg',
    ],
    alt: 'Reloj Seiko 5 Sports SRPE55 automático con movimiento a la vista.',
  },
  {
    id: 'seiko-chronograph-quartz',
    brand: 'Seiko',
    model: 'Chronograph Quartz - 8T63',
    description:
      'Reloj Seiko Chronograph Quartz cronógrafo a cuarzo.',
    price: 'USD 685',
    images: ['/images/Seiko-Chronograph-Quartz.jpeg',
      '/images/Seiko-Chronograph-Quartz2.jpeg'
    ],
    alt: 'Reloj Seiko Chronograph Quartz cronógrafo a cuarzo. Caja y Papeles.',
  },
  {
    id: 'citizen-tsuyosa-blue-dial',
    brand: 'Citizen',
    model: 'Tsuyosa Automatic Blue Dial NJ0150-56L',
    description:
      'Reloj automático con movimiento a la vista',
    price: 'USD 635',
    images: ['/images/Citizen-Tsuyosa-Automatic-Blue-Dial.jpeg',
    '/images/Citizen-Tsuyosa-Automatic-Blue-Dial2.jpeg'
    ],
    alt: 'Reloj automático con movimiento a la vista Caja y Papeles',
  },
  {
    id: 'citizen-tsuyosa',
    brand: 'Citizen',
    model: 'Citizen Tsuyosa Automatic Black Dial - NK0020-55E',
    description:
      'Reloj Automático con movimiento a la vista.',
    price: 'USD 745',
    images: ['/images/Tsuyosa-Automatic-Black-Dial.jpeg',
    '/images/Tsuyosa-Automatic-Black-Dial2.jpeg'
    ],
    alt: 'Reloj Citizen Tsuyosa Automatic Black Dial - NK0020-55E',
  },
  {
    id: 'citizen-tsuyosa-tiffany-dial',
    brand: 'Citizen',
    model: 'Citizen Tsuyosa Automatic Tiffany Dial – NJ0151-53M',
    description:
      'Reloj Automático con movimiento a la vista.',
    price: 'USD 685',
    images: ['/images/Citizen-Tsuyosa-Automatic-Tiffany Dial.jpeg',
    '/images/Citizen-Tsuyosa-Automatic-Tiffany Dial2.jpeg'
    ],
    alt: 'Reloj Citizen Tsuyosa Automatic Tiffany Dial – NJ0151-53M',
  },
  {
    id: 'orient-bambino',
    brand: 'Orient',
    model: 'Bambino Version 7 RA-AC0M02',
    description: 'Reloj automático con movimiento a la vista',
    price: 'USD 550',
    images: [
      '/images/Orient-Bambino.jpeg',
      '/images/Orient-Bambino-2.jpeg',
      '/images/Orient-Bambino-3.jpeg',
    ],
    alt: 'Reloj Orient Bambino con caja y papeles',
  },
]

export function getWatchById(id: string): Watch | undefined {
  return watches.find((w) => w.id === id)
}
