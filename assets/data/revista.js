// Índex de la revista de Revolucions.
// Per afegir una setmana nova: crea assets/data/revista/<id>.js (mira n06-peugeot-404.js),
// afegeix-hi una entrada en aquest array (la més nova, a dalt) i les fotos a images/revista/<id>/.
window.revistaIndex = [
  {
    id: 'n12-seat-600',
    num: 12,
    title: "SEAT 600: la pilota de Barcelona que va posar un país sencer en moviment",
    standfirst: "El maig del 1957 va sortir de la Zona Franca el primer 600. Mesurava poc més de tres metres, costava 65.000 pessetes sense impostos i en setze anys en van sortir gairebé 800.000 unitats.",
    date: '2026-12-28',
    dateLabel: 'Setmana del 28 de desembre de 2026',
    car: 'SEAT 600',
    carId: 39,
    carFile: 'assets/data/cars/seat/600.js',
    hero: 'images/revista/n12-seat-600/hero.jpg',
    dataFile: 'assets/data/revista/n12-seat-600.js'
  },
  {
    id: 'n11-vw-golf-mk2',
    num: 11,
    title: "Volkswagen Golf Mk2: el compacte que es va fer gran sense perdre la gràcia",
    standfirst: "El setembre del 1983, a Frankfurt, Volkswagen va presentar la segona generació del Golf: més llarga, més ample i més seriosa. En va fabricar uns 6,3 milions i, pel camí, el va convertir en un GTI de setze vàlvules i fins i tot en un 4x4 amb compressor.",
    date: '2026-12-21',
    dateLabel: 'Setmana del 21 de desembre de 2026',
    car: 'Volkswagen Golf Mk2',
    carId: 123,
    carFile: 'assets/data/cars/volkswagen/golf-mk2.js',
    hero: 'images/revista/n11-vw-golf-mk2/hero.jpg',
    dataFile: 'assets/data/revista/n11-vw-golf-mk2.js'
  },
  {
    id: 'n10-mercedes-ponton',
    num: 10,
    title: 'Mercedes-Benz Ponton: la berlina que va jubilar les aletes',
    standfirst: 'El setembre del 1953, Mercedes va guardar els guardafangs dels anys trenta i va estrenar la seva primera carrosseria autoportant. En va sortir una família de berlines que va fer de taxi, de cotxe de luxe i fins i tot de regal d’Elvis.',
    date: '2026-12-14',
    dateLabel: 'Setmana del 14 de desembre de 2026',
    car: 'Mercedes-Benz Ponton',
    carId: 80,
    carFile: 'assets/data/cars/mercedes/ponton.js',
    hero: 'images/revista/n10-mercedes-ponton/hero.jpg',
    dataFile: 'assets/data/revista/n10-mercedes-ponton.js'
  },
  {
    id: 'n09-innocenti-mini',
    num: 9,
    title: 'Innocenti Mini: l’anglès que va aprendre a parlar milanès',
    standfirst: 'Va néixer a Lambrate el 1965 per esquivar els aranzels italians i va acabar fent quedar malament l’original: més ben acabat, més ben equipat i, amb el Cooper 1300, l’últim Cooper que es podia comprar nou.',
    date: '2026-12-07',
    dateLabel: 'Setmana del 7 de desembre de 2026',
    car: 'Innocenti Mini',
    carId: 167,
    carFile: 'assets/data/cars/innocenti/mini.js',
    hero: 'images/revista/n09-innocenti-mini/hero.jpg',
    dataFile: 'assets/data/revista/n09-innocenti-mini.js'
  },
  {
    id: 'n08-opel-kadett-b',
    num: 8,
    title: 'Opel Kadett B: el petit de Bochum que va posar mig món sobre rodes',
    standfirst: 'Es va presentar a Frankfurt el 1965, el van vendre els concessionaris Buick als Estats Units i, quan es va jubilar el 1973, ja n’havien sortit 2.691.300.',
    date: '2026-11-30',
    dateLabel: 'Setmana del 30 de novembre de 2026',
    car: 'Opel Kadett B',
    carId: 160,
    carFile: 'assets/data/cars/opel/kadett-b.js',
    hero: 'images/revista/n08-opel-kadett-b/hero.jpg',
    dataFile: 'assets/data/revista/n08-opel-kadett-b.js'
  },
  {
    id: 'n07-renault-18',
    num: 7,
    title: 'Renault 18: la berlina de Flins que va voler ser de tot el món',
    standfirst: 'Es va dissenyar en divuit mesos, es va presentar a Ginebra el 1978 i es va fabricar de Flins a Valladolid i a l’Argentina.',
    date: '2026-11-23',
    dateLabel: 'Setmana del 23 de novembre de 2026',
    car: 'Renault 18',
    carId: 15,
    carFile: 'assets/data/cars/renault/R18.js',
    hero: 'images/revista/n07-renault-18/hero.jpg',
    dataFile: 'assets/data/revista/n07-renault-18.js'
  },
  {
    id: 'n06-peugeot-404',
    num: 6,
    title: 'Peugeot 404: el lleó de Pininfarina que no es va jubilar mai',
    standfirst: 'Va néixer el 1960 com una berlina de família, va guanyar quatre vegades el Ral·li Safari i a Kenya es va muntar fins al 1991.',
    date: '2026-11-16',
    dateLabel: 'Setmana del 16 de novembre de 2026',
    car: 'Peugeot 404',
    carId: 49,
    carFile: 'assets/data/cars/peugeot/404.js',
    hero: 'images/revista/n06/hero.jpg',
    dataFile: 'assets/data/revista/n06-peugeot-404.js'
  }
];

window.revistaForCar = function (car) {
  if (!car || !window.revistaIndex) return null;
  const id = Number(car.id);
  return window.revistaIndex.find(a => a.carId === id) || null;
};
