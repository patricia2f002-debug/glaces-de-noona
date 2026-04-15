import React, { useEffect, useRef } from 'react';

const AnimatedBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const createParticle = () => {
      if (!containerRef.current) return;

      const emojis = ['🍦', '🍨', '🍧', '🍡', '🧁', '🥧', '🍰', '🎂', '🍮', '🍭', '🍬', '🍫', '🍩', '🍪', '🥛', '🥄'];
      const particle = document.createElement('div');
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];
      
      particle.textContent = emoji;
      particle.className = 'ice-cream-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 5 + 's';
      particle.style.fontSize = (Math.random() * 4 + 3) + 'rem';
      particle.style.opacity = Math.random() * 0.3 + 0.2;
      
      containerRef.current.appendChild(particle);
      
      setTimeout(() => {
        if (particle.parentNode) {
          particle.remove();
        }
      }, 15000);
    };

    const createMeltingIceCream = () => {
      if (!containerRef.current) return;

      const meltingEmojis = ['🍦', '🍨', '🍧', '🧁', '🍰'];
      const particle = document.createElement('div');
      const emoji = meltingEmojis[Math.floor(Math.random() * meltingEmojis.length)];
      
      particle.textContent = emoji;
      particle.className = 'ice-cream-melting';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 10 + 's';
      
      containerRef.current.appendChild(particle);
      
      setTimeout(() => {
        if (particle.parentNode) {
          particle.remove();
        }
      }, 20000);
    };

    const createDroplet = () => {
      if (!containerRef.current) return;

      const droplet = document.createElement('div');
      droplet.className = 'droplet';
      droplet.style.left = Math.random() * 100 + '%';
      droplet.style.top = Math.random() * 100 + '%';
      droplet.style.animationDelay = Math.random() * 2 + 's';
      
      containerRef.current.appendChild(droplet);
      
      setTimeout(() => {
        if (droplet.parentNode) {
          droplet.remove();
        }
      }, 3000);
    };

    const particleInterval = setInterval(createParticle, 800);
    const meltingInterval = setInterval(createMeltingIceCream, 3000);
    const dropletInterval = setInterval(createDroplet, 500);

    for (let i = 0; i < 8; i++) {
      setTimeout(() => createParticle(), i * 200);
    }
    for (let i = 0; i < 5; i++) {
      setTimeout(() => createMeltingIceCream(), i * 500);
    }

    return () => {
      clearInterval(particleInterval);
      clearInterval(meltingInterval);
      clearInterval(dropletInterval);
    };
  }, []);

  return (
    <>
      <div ref={containerRef} className="fixed inset-0 overflow-hidden" style={{ zIndex: 0 }} />
      <div className="fixed inset-0 bg-animated-gradient opacity-30" style={{ zIndex: -1 }} />
    </>
  );
};

export default AnimatedBackground;
