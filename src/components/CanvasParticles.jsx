import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

export const CanvasParticles = () => {
  const canvasRef = useRef(null);
  const { activeMood, weatherTheme, dayNightMode } = useApp();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = [];
    const maxParticles = 60;

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * width;
        this.y = init ? Math.random() * height : -20;
        this.size = Math.random() * 8 + 4;
        this.speedX = Math.random() * 1.5 - 0.75;
        this.speedY = Math.random() * 1 + 0.5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = Math.random() * 0.02 - 0.01;
        this.type = Math.random() > 0.4 ? 'leaf' : 'glow'; // Leaf or floating gold glow

        // Theme-based leaf colors (Sage, Gold, Forest, Walnut)
        const leafColors = ['#A3B18A', '#D4B483', '#5C4033', '#2C5142'];
        this.color = leafColors[Math.floor(Math.random() * leafColors.length)];
        this.opacity = Math.random() * 0.5 + 0.1;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y / 30) * 0.3; // Gentle wind swing
        this.rotation += this.rotationSpeed;

        if (weatherTheme === 'rainy') {
          this.speedY = Math.random() * 2 + 3; // Fall faster in rain
        } else {
          this.speedY = Math.random() * 0.8 + 0.4;
        }

        if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;

        if (this.type === 'leaf') {
          // Draw standard leaf path
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.moveTo(0, -this.size);
          ctx.quadraticCurveTo(this.size, 0, 0, this.size);
          ctx.quadraticCurveTo(-this.size, 0, 0, -this.size);
          ctx.closePath();
          ctx.fill();
        } else {
          // Draw glowing firefly/light particle
          const glowColor = dayNightMode === 'night' ? '#D4B483' : '#E8DFC8';
          ctx.fillStyle = glowColor;
          ctx.shadowBlur = 10;
          ctx.shadowColor = glowColor;
          ctx.beginPath();
          ctx.arc(0, 0, this.size / 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    // Rain lines system
    const rainDrops = [];
    const maxRain = 40;
    for (let i = 0; i < maxRain; i++) {
      rainDrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 20 + 15,
        speed: Math.random() * 6 + 8,
        opacity: Math.random() * 0.15 + 0.05
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw background fog if misty
      if (weatherTheme === 'misty') {
        const grad = ctx.createRadialGradient(width / 2, height / 2, 10, width / 2, height / 2, width);
        grad.addColorStop(0, 'rgba(232, 223, 200, 0.02)');
        grad.addColorStop(1, 'rgba(30, 58, 47, 0.1)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw Rain if rainy
      if (weatherTheme === 'rainy') {
        ctx.strokeStyle = 'rgba(232, 223, 200, 0.3)';
        ctx.lineWidth = 1.2;
        rainDrops.forEach((d) => {
          ctx.beginPath();
          ctx.globalAlpha = d.opacity;
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - 2, d.y + d.length);
          ctx.stroke();

          d.y += d.speed;
          d.x -= 0.5;
          if (d.y > height) {
            d.y = -20;
            d.x = Math.random() * width;
          }
        });
      }

      // Update and draw particles (leaves and fireflies)
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Special night firefly swarm
      if (dayNightMode === 'night') {
        ctx.save();
        for (let i = 0; i < 15; i++) {
          const fx = Math.sin(Date.now() * 0.001 + i) * (width * 0.4) + width * 0.5;
          const fy = Math.cos(Date.now() * 0.0005 + i * 2) * (height * 0.4) + height * 0.5;
          ctx.fillStyle = '#D4B483';
          ctx.globalAlpha = Math.abs(Math.sin(Date.now() * 0.002 + i)) * 0.6;
          ctx.beginPath();
          ctx.arc(fx, fy, Math.random() * 2 + 1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeMood, weatherTheme, dayNightMode]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-20" />;
};
