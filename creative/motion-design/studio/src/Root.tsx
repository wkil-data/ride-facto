import React from 'react';
import { Composition, Still } from 'remotion';
import { BrandReveal, Precision, WordSequence } from './Videos';
import { TypoStill, BeforeAfter } from './Stills';

const still = { kicker: 'RIDE FACTORY', titre: 'Toutes motos. ADN tout-terrain.', sousTitre: 'Garage moto multimarque à Mons.' };

export const Root: React.FC = () => (
  <>
    <Composition id="BrandReveal" component={BrandReveal} durationInFrames={240} fps={30} width={1080} height={1920} defaultProps={{ tagline: 'Toutes motos. ADN tout-terrain.' }} />
    <Composition
      id="WordSequence"
      component={WordSequence}
      durationInFrames={450}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ beatFrames: 90, tagline: 'Built to ride.', beats: [{ text: 'Entretien.' }], clips: [] as string[], contours: false }}
    />
    <Composition id="Precision" component={Precision} durationInFrames={300} fps={30} width={1080} height={1920} defaultProps={{ tagline: "La mécanique n'est pas une approximation." }} />
    <Still id="PostCarre" component={TypoStill} width={1080} height={1080} defaultProps={still} />
    <Still id="PostPortrait" component={TypoStill} width={1080} height={1350} defaultProps={still} />
    <Still id="Story" component={TypoStill} width={1080} height={1920} defaultProps={still} />
    <Still id="CouvertureFacebook" component={TypoStill} width={1640} height={856} defaultProps={{ ...still, footer: 'PETITE RUE DES PRÉS 1 — 7000 MONS' }} />
    <Still id="Banniere" component={TypoStill} width={1200} height={628} defaultProps={still} />
    <Still id="AvantApres" component={BeforeAfter} width={1080} height={1350} defaultProps={{ titre: 'Back to life.' }} />
  </>
);
