import React, { useEffect, useRef } from 'react';

/**
 * ParticleFlow - Interactive animated particle background
 * 
 * Creates a dynamic, animated particle system that responds to mouse movement
 * 
 * @param {Object} props
 * @param {number} props.particleCount - Number of particles to render
 * @param {string} props.particleColor - Base color of particles
 * @param {number} props.particleSize - Size of particles (px)
 * @param {number} props.particleSpeed - Speed of particle movement
 * @param {boolean} props.interactive - Whether particles respond to mouse
 * @param {number} props.connectionRadius - Radius for connecting particles
 * @param {string} props.connectionColor - Color of connections between particles
 */
const ParticleFlow = ({
  particleCount = 80,
  particleColor = '#1ee8a1',
  particleSize = 3,
  particleSpeed = 1,
  interactive = true,
  connectionRadius = 150,
  connectionColor = '#1ee8a1'
}) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: null, y: null });
  const animationRef = useRef(null);
  
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width, height;
    
    // Initialize canvas size
    const resizeCanvas = () => {
      width = canvas.width = canvas.clientWidth;
      height = canvas.height = canvas.clientHeight;
      
      // Reinitialize particles on resize
      if (particlesRef.current.length === 0) {
        initParticles();
      }
    };
    
    const initParticles = () => {
      // Clear existing particles
      particlesRef.current = [];
      
      // Create particles
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * particleSpeed,
          vy: (Math.random() - 0.5) * particleSpeed,
          radius: Math.random() * particleSize + 1,
          color: particleColor,
          alpha: Math.random() * 0.5 + 0.5
        });
      }
    };
    
    // Handle mouse movement
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };
    
    // Handle mouse leave
    const handleMouseLeave = () => {
      mouseRef.current = { x: null, y: null };
    };
    
    // Function to animate particles
    const animate = () => {
      // Clear canvas
      ctx.clearRect(0, 0, width, height);
      
      // Update and draw particles
      particlesRef.current.forEach((particle, index) => {
        // Update particle position
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Bounce off edges
        if (particle.x < 0 || particle.x > width) {
          particle.vx = -particle.vx;
        }
        if (particle.y < 0 || particle.y > height) {
          particle.vy = -particle.vy;
        }
        
        // Mouse interaction
        if (interactive && mouseRef.current.x !== null && mouseRef.current.y !== null) {
          const dx = mouseRef.current.x - particle.x;
          const dy = mouseRef.current.y - particle.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 100) {
            const forceFactor = 0.2;
            const force = forceFactor * (1 - dist / 100);
            
            particle.vx -= force * dx / dist;
            particle.vy -= force * dy / dist;
            
            // Limit velocity
            const maxVel = 3;
            const vel = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
            if (vel > maxVel) {
              particle.vx = (particle.vx / vel) * maxVel;
              particle.vy = (particle.vy / vel) * maxVel;
            }
          }
        }
        
        // Draw connections between nearby particles
        for (let j = index + 1; j < particlesRef.current.length; j++) {
          const p2 = particlesRef.current[j];
          const dx = particle.x - p2.x;
          const dy = particle.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < connectionRadius) {
            ctx.beginPath();
            ctx.strokeStyle = connectionColor;
            ctx.globalAlpha = 1 - (dist / connectionRadius);
            ctx.lineWidth = 0.5;
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
        
        // Draw particle
        ctx.beginPath();
        ctx.globalAlpha = particle.alpha;
        ctx.fillStyle = particle.color;
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
      
      // Continue animation loop
      animationFrameId = requestAnimationFrame(animate);
    };
    
    // Set up event listeners
    if (interactive) {
      canvas.addEventListener('mousemove', handleMouseMove);
      canvas.addEventListener('mouseleave', handleMouseLeave);
    }
    
    // Initial setup
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Start animation
    animate();
    animationRef.current = animationFrameId;
    
    // Clean up
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (interactive) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleCount, particleColor, particleSize, particleSpeed, interactive, connectionRadius, connectionColor]);
  
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ 
        opacity: 0.6,
        pointerEvents: interactive ? 'auto' : 'none'
      }}
    />
  );
};

export default ParticleFlow;