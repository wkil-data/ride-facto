import { loadFont as loadCondensed } from '@remotion/google-fonts/BarlowCondensed';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';

const condensed = loadCondensed('normal', { weights: ['600', '800'], subsets: ['latin'] });
const inter = loadInter('normal', { weights: ['400', '500', '600'], subsets: ['latin'] });

export const C = {
  black: '#0B0B0B',
  anthracite: '#2A2A2A',
  grey: '#8A8782',
  offwhite: '#F4F2EE',
  orange: '#FF5A00',
};

export const F = {
  display: condensed.fontFamily,
  body: inter.fontFamily,
};
