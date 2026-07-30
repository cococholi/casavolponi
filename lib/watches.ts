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

export const brands = ['Seiko', 'Citizen', 'Tissot', 'Orient', 'Zeppelin'] as const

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
  {
    id: 'tissot-prx-powermatic',
    brand: 'Tissot',
    model: 'Prx Powermatic 80 Blue Dial',
    description: 'Reloj Automático, Reserva de marcha: Aproximadamente 80 horas, Diámetro: 40 mm',
    price: 'USD 1300',
    images: [
      '/images/Tissot-Prx-powermatic.jpeg',
      '/images/Tissot-Prx-powermatic2.jpeg',
      '/images/Tissot-Prx-powermatic3.jpeg',
    ],
    alt: 'Reloj Tissot Prx Powermatic con caja y papeles',
  },
  {
    id: 'seiko-presage-cocktail-time',
    brand: 'Seiko',
    model: 'Seiko Presage Cocktail Time SS Automatic Light Blue Dial SRPB43',
    description: 'Reloj Automático, Reserva de marcha: Aproximadamente 41 horas, Diámetro: 40,5 mm',
    price: 'USD 950',
    images: [
      '/images/Seiko-Presage-Cocktail-Time.jpeg',
      '/images/Seiko-Presage-Cocktail-Time2.jpeg',
      '/images/Seiko-Presage-Cocktail-Time3.jpeg',
      '/images/Seiko-Presage-Cocktail-Time4.jpeg',
    ],
    alt: 'Reloj Seiko Presage Cocktail',
  },
  {
    id: 'seiko-presage-cocktail-time-gmt',
    brand: 'Seiko',
    model: 'Seiko Presage SS Automatic GMT Silver Dial - SSK049',
    description: 'Reloj Automático, Reserva de marcha: Aproximadamente 41 horas, Diámetro: 40,5 mm,  Doble uso horario / función GMT',
    price: 'USD 1000',
    images: [
      '/images/Seiko-Presage-SS-Automatic-GMT.jpeg',
      '/images/Seiko-Presage-SS-Automatic-GMT2.jpeg',
      '/images/Seiko-Presage-SS-Automatic-GMT3.jpeg',
      '/images/Seiko-Presage-SS-Automatic-GMT4.jpeg',
    ],
    alt: 'Reloj Seiko Presage SS Automatic GMT Silver Dial - SSK049',
  },
  {
    id: 'seiko-presage-automatic-light-blue-dial',
    brand: 'Seiko',
    model: 'Seiko Presage Automatic light blue dial - SRPB77',
    description: 'Reloj Automático, Reserva de marcha: Aproximadamente 41 horas, Diámetro: 40,5 mm',
    price: 'USD 950',
    images: [
      '/images/Seiko-Presage-Automatic-light-blue-dial.jpeg',
      '/images/Seiko-Presage-Automatic-light-blue-dial-2.jpeg',
      '/images/Seiko-Presage-Automatic-light-blue-dial-3.jpeg'
    ],
    alt: 'Reloj Seiko Presage Automatic light blue dial - SRPB77',
  },
  {
    id: 'ahre-zeppelin-76743',
    brand: 'Zeppelin',
    model: '100 Jahre Zeppelin-76743',
    description: '100 Jahre Zeppelin-76743 Acero, Chrono Miyota, negro, correa marrón, 42mm, 5 atm',
    price: 'USD 572',
    images: [
      '/images/ahre-Zeppelin-76743.jpeg'
    ],
    alt: 'Reloj Seiko Presage Automatic light blue dial - SRPB77',
  },
  {
    id: 'graf-zeppelin-76445',
    brand: 'Zeppelin',
    model: 'LZ 127 Graf Zeppelin-76445',
    description: 'Acero, dual time Ronda, silver, correa negra 42mm, 5 atm',
    price: 'USD 540',
    images: [
      '/images/Graf-Zeppelin.jpeg'
    ],
    alt: 'Reloj Graf Zeppelin - LZ 127 Graf Zeppelin-76445',
  },
  {
    id: 'eurofighter-zeppelin-7298m3_set',
    brand: 'Zeppelin',
    model: 'Eurofighter Zeppelin-7298M3_set',
    description: 'Acero, Chrono ETA, azul, braz acero, 43mm, 10atm con correa adic',
    price: 'USD 880',
    images: [
      '/images/Eurofighter-Zeppelin.jpeg'
    ],
    alt: 'Reloj Graf Zeppelin - LZ 127 Graf Zeppelin-76445',
  },

]

export function getWatchById(id: string): Watch | undefined {
  return watches.find((w) => w.id === id)
}
