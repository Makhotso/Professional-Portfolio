import React, { useEffect, useRef } from 'react';

interface CircuitParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  life: number;
  color: string;
  width: number;
  history: {x: number, y: number}[];
}

interface ActiveBurst {
  target: HTMLElement;
  rect: DOMRect; // Cached rect for the frame
  borderRadius: number;
  relX: number; // Click position relative to target
  relY: number;
  life: number;
  particles: CircuitParticle[];
}

const ClickSparkEffect: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstsRef = useRef<ActiveBurst[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Portfolio colors: Brand Primary (Violet), Brand Accent (Teal), Brand Rose
    // We avoid pure white for the main lines so they show up on white buttons
    const PALETTE = ['#7c3aed', '#0d9488', '#f43f5e'];

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener('resize', setSize);

    let animationId: number;

    const getBorderRadius = (el: HTMLElement) => {
      const style = window.getComputedStyle(el);
      return parseFloat(style.borderRadius) || 0;
    };

    const createRoundedRectPath = (ctx: CanvasRenderingContext2D, rect: DOMRect, r: number) => {
      const { left: x, top: y, width: w, height: h } = rect;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Filter out dead bursts
      burstsRef.current = burstsRef.current.filter(b => b.life > 0);

      burstsRef.current.forEach(burst => {
        // Update physics
        burst.life -= 0.02; // Fade slightly faster for sharp burst feel

        // Update rect position in case of scroll/animation
        // If element is removed from DOM, this might return 0s, effectively hiding it
        const currentRect = burst.target.getBoundingClientRect();
        
        // Skip drawing if off screen or invisible
        if (
          currentRect.bottom < 0 || 
          currentRect.top > window.innerHeight || 
          currentRect.width === 0 ||
          currentRect.height === 0
        ) return;

        ctx.save();
        
        // 1. Clip to the button's shape
        createRoundedRectPath(
          ctx, 
          currentRect,
          burst.borderRadius
        );
        ctx.clip();

        // 2. Determine Origin
        const absoluteClickX = currentRect.left + burst.relX;
        const absoluteClickY = currentRect.top + burst.relY;

        burst.particles.forEach(p => {
          // Move particle
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.015; 
          
          // Random Turn Logic (90 degrees) to create "Circuit" feel
          // Lower probability for straighter "fibre" lines
          if (Math.random() < 0.04) {
            if (p.vx !== 0) {
              // Moving Horizontally -> Switch to Vertical
              p.vx = 0;
              p.vy = (Math.random() > 0.5 ? 1 : -1) * p.speed;
            } else {
              // Moving Vertically -> Switch to Horizontal
              p.vy = 0;
              p.vx = (Math.random() > 0.5 ? 1 : -1) * p.speed;
            }
          }
          
          // Add to history for "tail" effect
          p.history.push({x: p.x, y: p.y});
          // Longer history for fibre look
          if (p.history.length > 15) p.history.shift();

          // Calculate absolute positions
          const drawX = absoluteClickX + p.x;
          const drawY = absoluteClickY + p.y;

          if (p.life > 0) {
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            
            // Build the path once
            ctx.beginPath();
            if (p.history.length > 0) {
                const start = p.history[0];
                ctx.moveTo(absoluteClickX + start.x, absoluteClickY + start.y);
                for (let i = 1; i < p.history.length; i++) {
                    const point = p.history[i];
                    ctx.lineTo(absoluteClickX + point.x, absoluteClickY + point.y);
                }
            }
            ctx.lineTo(drawX, drawY);

            // Pass 1: Outer Color Glow (The "Electric" Aura)
            // We draw this slightly wider and with strong shadow/blur to create the colored light
            ctx.shadowBlur = 12; // Bright bloom
            ctx.shadowColor = p.color;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = p.width + 1.5; // Wider than the core
            ctx.globalAlpha = Math.min(1, p.life * 0.7); 
            ctx.stroke();
            
            // Pass 2: Inner White Core (The "Fibre" Sharpness)
            // This is drawn on top, thinner, and white/bright to look like the hot core of electricity
            ctx.shadowBlur = 0; // Clean sharp line
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = Math.max(0.8, p.width * 0.8); // Ensure it's visible but fine
            ctx.globalAlpha = Math.min(1, p.life);
            ctx.stroke();

            // Draw Head (Sharp bright spark tip)
            ctx.beginPath();
            ctx.arc(drawX, drawY, 1.8, 0, Math.PI * 2); 
            ctx.fillStyle = '#ffffff'; 
            ctx.shadowBlur = 15; // Bright flash at the tip
            ctx.shadowColor = p.color;
            ctx.fill();
            
            // Reset shadow for next operations to avoid bleeding state
            ctx.shadowBlur = 0;
          }
        });

        // 3. Digital Pulse Ring - Thinner, Sharper, Brighter
        const maxRadius = Math.max(currentRect.width, currentRect.height) * 0.8;
        const progress = 1 - burst.life;
        const radius = progress * maxRadius;
        
        ctx.beginPath();
        ctx.arc(absoluteClickX, absoluteClickY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = '#ffffff'; 
        ctx.shadowColor = PALETTE[0]; // Violet glow
        ctx.shadowBlur = 12;
        ctx.lineWidth = 1.0;
        ctx.globalAlpha = Math.max(0, (burst.life - 0.6) * 0.8); 
        ctx.stroke();

        ctx.restore();
      });

      animationId = requestAnimationFrame(loop);
    };
    loop();

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Identify button-like elements
      const btn = target.closest('button, a, [role="button"], input[type="submit"], .clickable') as HTMLElement;

      if (btn) {
        const rect = btn.getBoundingClientRect();
        const borderRadius = getBorderRadius(btn);
        
        // Relative click position
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;

        // Generate Circuit Particles
        const particles: CircuitParticle[] = [];
        const count = 20; // Increased count for fibre bundle look
        
        for (let i = 0; i < count; i++) {
          // Start direction: Up, Down, Left, or Right (Orthogonal)
          const angle = (Math.floor(Math.random() * 4) * 90) * (Math.PI / 180);
          const speed = 4 + Math.random() * 4; // Faster
          
          particles.push({
            x: 0, 
            y: 0,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            speed: speed,
            life: 1.0,
            color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
            width: 0.8 + Math.random() * 1.0, // Slightly more substance for the glow calculation
            history: []
          });
        }

        burstsRef.current.push({
          target: btn,
          rect,
          borderRadius,
          relX,
          relY,
          life: 1.0,
          particles
        });
      }
    };

    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('resize', setSize);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      aria-hidden="true"
    />
  );
};

export default ClickSparkEffect;