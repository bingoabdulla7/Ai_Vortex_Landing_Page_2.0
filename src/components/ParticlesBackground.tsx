import { useCallback } from 'react';
import { Particles } from 'react-tsparticles';
import type { Engine } from 'tsparticles-engine';
import { loadSlim } from 'tsparticles-slim';
import { useTheme } from '../theme/ThemeProvider';

export default function ParticlesBackground() {
  const { theme } = useTheme();

  const initParticles = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  // Disable particles for professional theme for a cleaner look
  if (theme.id === 'professional') {
    return null;
  }

  return (
    <Particles
      id="tsparticles"
      init={initParticles}
      className="absolute inset-0 -z-10"
      options={{
        fullScreen: { enable: false },
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        detectRetina: true,
        particles: {
          number: {
            density: { enable: true, area: 800 },
            value: 50,
          },
          color: { value: theme.particles.colors },
          opacity: {
            value: 0.3,
            random: true,
          },
          size: {
            value: { min: 1, max: 3 },
          },
          links: {
            enable: true,
            distance: 130,
            color: theme.particles.colors[0],
            opacity: 0.3,
            width: 1,
          },
          move: {
            enable: true,
            speed: 1.2,
            direction: 'none',
            outModes: { default: 'out' },
          },
        },
        interactivity: {
          events: {
            onHover: {
              enable: false,
            },
            onClick: {
              enable: false,
            },
          },
        },
      }}
    />
  );
}
