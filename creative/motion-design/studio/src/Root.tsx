import React from 'react';
import { Composition, Still } from 'remotion';
import { BrandReveal, Precision, WordSequence } from './Videos';
import { TypoStill, BeforeAfter } from './Stills';
import { TechReel, TechStill } from './Technical';
import { SitePost, SiteQuestion } from './SitePosts';
import { PubPhoto } from './PubPhoto';
import { Moteur4T, MOTEUR4T_DUREE } from './Moteur4T';
import { ReelPiston, TIMELINE_EXEMPLE } from './SeriePiston';

const tech = { numero: '01', rubrique: 'Entretien', titre: 'Chaque détail compte.', sousTitre: 'Garage moto multimarque à Mons.', piece: 'pignon' as const };
const reel = {
  rubrique: 'Hivernage',
  sceneFrames: 84,
  scenes: [
    { titre: 'Nettoyer.', texte: 'Boue et sel gardent l’humidité.', piece: 'pneu' as const },
    { titre: 'Protéger.', texte: 'Chaîne graissée, métal protégé.', piece: 'chaine' as const },
    { titre: 'Charger.', texte: 'Mainteneur adapté à ta batterie.', piece: 'batterie' as const },
    { titre: 'Décider.', texte: 'Le carburant, selon ta moto.', piece: 'goutte' as const },
  ],
  tagline: 'Hivernage à l’atelier, à Mons.',
  cta: 'Réserve ton créneau',
};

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
    <Composition id="TechReel" component={TechReel} durationInFrames={reel.scenes.length * reel.sceneFrames + 105} fps={30} width={1080} height={1920} defaultProps={reel} />
    <Composition
      id="ReelPiston"
      component={ReelPiston}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={TIMELINE_EXEMPLE.duree + 1}
      defaultProps={{ tl: TIMELINE_EXEMPLE }}
      calculateMetadata={({ props }) => ({ durationInFrames: props.tl.duree + 1 })}
    />
    <Composition id="Moteur4T" component={Moteur4T} width={1080} height={1920} fps={30} durationInFrames={MOTEUR4T_DUREE} />
    <Still id="SitePost" component={SitePost} width={1080} height={1350} defaultProps={{ numero: '01', rubrique: 'Ride Factory', titre: 'Toutes motos. *ADN tout-terrain.*', sousTitre: 'Garage moto multimarque à Mons.', piece: 'pignon' as const, theme: 'clair' as const }} />
    <Still id="SiteQuestion" component={SiteQuestion} width={1080} height={1350} defaultProps={{ rubrique: 'Débat', question: 'En enduro, tu roules|*2 temps* ou *4 temps* ?', options: [{ grand: '2T', petit: '2 temps' }, { grand: '4T', petit: '4 temps' }], appel: 'Réponds en commentaire, avec ton argument.', theme: 'clair' as const }} />
    <Still id="PubPhoto" component={PubPhoto} width={1080} height={1350} defaultProps={{ photo: 'photos/unsplash-1531650954154.jpg', badge: 'Nouveau à Mons', titre: 'Nouveau garage moto|*spécialisé off-road.*', sousTitre: 'Toutes motos. ADN tout-terrain.' }} />
    <Still id="TechCarre" component={TechStill} width={1080} height={1080} defaultProps={tech} />
    <Still id="TechPortrait" component={TechStill} width={1080} height={1350} defaultProps={tech} />
    <Still id="TechStory" component={TechStill} width={1080} height={1920} defaultProps={tech} />
    <Still id="PostCarre" component={TypoStill} width={1080} height={1080} defaultProps={still} />
    <Still id="PostPortrait" component={TypoStill} width={1080} height={1350} defaultProps={still} />
    <Still id="Story" component={TypoStill} width={1080} height={1920} defaultProps={still} />
    <Still id="CouvertureFacebook" component={TypoStill} width={1640} height={856} defaultProps={{ ...still, footer: 'PETITE RUE DES PRÉS 1 — 7000 MONS' }} />
    <Still id="Banniere" component={TypoStill} width={1200} height={628} defaultProps={still} />
    <Still id="AvantApres" component={BeforeAfter} width={1080} height={1350} defaultProps={{ titre: 'Back to life.' }} />
  </>
);
