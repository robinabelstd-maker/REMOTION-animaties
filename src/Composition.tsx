import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from './constants';
import { Particles } from './components/Particles';
import { Scene1 } from './components/Scene1';
import { Scene2 } from './components/Scene2';
import { Scene3 } from './components/Scene3';
import { Scene4 } from './components/Scene4';
import { Scene5 } from './components/Scene5';
import { Scene6 } from './components/Scene6';

export const BetSpecialistLaunch: React.FC = () => {
  const frame = useCurrentFrame();

  // Final black fade (frame 1050-1080)
  const finalBlack = interpolate(frame, [1050, 1080], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bg, fontFamily: 'Inter, sans-serif' }}>
      {/* Always-on particles */}
      <Particles />

      {/* Scene 1: frames 0-144 */}
      {frame >= 0 && frame <= 162 && <Scene1 startFrame={0} />}

      {/* Scene 2: frames 144-324 */}
      {frame >= 126 && frame <= 342 && <Scene2 startFrame={144} />}

      {/* Scene 3: frames 324-576 */}
      {frame >= 306 && frame <= 594 && <Scene3 startFrame={324} />}

      {/* Scene 4: frames 576-792 */}
      {frame >= 558 && frame <= 810 && <Scene4 startFrame={576} />}

      {/* Scene 5: frames 792-972 */}
      {frame >= 774 && frame <= 990 && <Scene5 startFrame={792} />}

      {/* Scene 6: frames 972-1080 */}
      {frame >= 954 && <Scene6 startFrame={972} />}

      {/* Final black overlay */}
      {finalBlack > 0 && (
        <AbsoluteFill style={{ background: COLORS.black, opacity: finalBlack }} />
      )}
    </AbsoluteFill>
  );
};
