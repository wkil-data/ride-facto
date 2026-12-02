/** Suggestions pour le formulaire (saisie libre toujours possible). Liste indicative, non exhaustive. */
export const BIKE_CATALOG: Record<string, string[]> = {
  KTM: ['EXC 125', 'EXC 250', 'EXC 300', 'EXC-F 250', 'EXC-F 350', 'EXC-F 450', 'EXC-F 500', 'SX 125', 'SX-F 250', 'SX-F 450', '690 Enduro R', '790 Adventure', '890 Adventure', '1290 Super Adventure'],
  Husqvarna: ['TE 150', 'TE 250', 'TE 300', 'FE 250', 'FE 350', 'FE 450', 'FE 501', 'TC 125', 'FC 250', 'FC 450', '701 Enduro', 'Norden 901'],
  GASGAS: ['EC 250', 'EC 300', 'EC 250F', 'EC 350F', 'MC 125', 'MC 250F', 'MC 450F', 'ES 700'],
  Beta: ['RR 125', 'RR 200', 'RR 250', 'RR 300', 'RR 350', 'RR 390', 'RR 430', 'RR 480', 'Xtrainer 250', 'Xtrainer 300', 'Alp 4.0'],
  Sherco: ['SE 125', 'SE 250', 'SE 300', 'SEF 250', 'SEF 300', 'SEF 450', 'SEF 500'],
  Yamaha: ['YZ125', 'YZ250', 'YZ250F', 'YZ450F', 'WR250F', 'WR450F', 'Ténéré 700', 'XT 600', 'XT 660', 'XTZ 750 Super Ténéré'],
  Honda: ['CRF250R', 'CRF450R', 'CRF250RX', 'CRF450RX', 'CRF300L', 'XR 250', 'XR 400', 'XR 600', 'XL 750 Transalp', 'CRF1100L Africa Twin'],
  Kawasaki: ['KX125', 'KX250', 'KX450', 'KLX 300', 'KLR 650'],
  Suzuki: ['RM-Z250', 'RM-Z450', 'DR 350', 'DR 650', 'DR-Z 400', 'V-Strom 800DE'],
  BMW: ['G 310 GS', 'F 800 GS', 'F 900 GS', 'R 1250 GS', 'R 1300 GS', 'R 80 G/S'],
  Triumph: ['Tiger 900', 'Scrambler 1200', 'TF 250-X'],
  Ducati: ['DesertX', 'Multistrada', 'Scrambler'],
  Fantic: ['XE 125', 'XEF 250', 'XEF 450', 'Caballero'],
  'TM Racing': ['EN 125', 'EN 300', 'EN 250 Fi', 'EN 450 Fi'],
  Rieju: ['MR 250', 'MR 300', 'Aventura 500'],
};
export const BIKE_BRANDS = Object.keys(BIKE_CATALOG);
