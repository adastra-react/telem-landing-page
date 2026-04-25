import React from 'react';
import Particles from 'react-tsparticles';
import './MainParticles.css';

function MainParticles() {
  return (
    <div className='particles'>
         <Particles id="tsparticles"
        options={{
        fpsLimit: 120,
        interactivity: {
          events: {
            onHover: {
              enable: false,
              mode: "connect",
            },
            resize: true,
          },
          modes: {
            bubble: {
              distance: 420,
              duration: 10,
              opacity: 0.2,
              size: 5,
            },
            push: {
              quantity: 4,
            },
            repulse: {
              distance: 50,
              duration: 0.4,
            },
          },
        },
        particles: {
          color: {
            value: "#35add8",
          },
          links: {
            color: "#fff",
            distance: 100,
            enable: true,
            opacity: 0.04,
            width: 1,
          },
          collisions: {
            enable: true,
          },
          move: {
            direction: "none",
            enable: true,
            outMode: "bounce",
            random: false,
            speed: 0.5,
            straight: false,
          },
          number: {
            density: {
              enable: true,
              area: 800,
            },
            value: 80,
          },
          opacity: {
            value: 0.2,
          },
          shape: {
            type: "circle",
          },
          size: {
            random: true,
            value: 2,
          },
        },
        detectRetina: true,
      }}
    />
    </div>
  )
}

export default MainParticles
