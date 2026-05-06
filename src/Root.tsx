import React, { useEffect } from 'react';
import { Composition } from 'remotion';
import { BetSpecialistLaunch } from './Composition';
import { DURATION, FPS, W, H } from './constants';
import { loadFonts } from './fonts';

export const Root: React.FC = () => {
  useEffect(() => {
    loadFonts();
  }, []);

  return (
    <Composition
      id="BetSpecialistLaunch"
      component={BetSpecialistLaunch}
      durationInFrames={DURATION}
      fps={FPS}
      width={W}
      height={H}
    />
  );
};
