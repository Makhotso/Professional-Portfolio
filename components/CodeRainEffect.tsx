import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const CodeRainEffect: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const location = useLocation();
  const isTerminal = location.pathname === '/terminal';

  useEffect(() => {
    if (isTerminal) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = 0;
    let height = 0;

    const setCanvasSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      
      width = parent.clientWidth;
      height = parent.clientHeight;
      
      canvas.width = width;
      canvas.height = height;
    };

    // Use ResizeObserver to handle dynamic height changes (e.g., content loading)
    const resizeObserver = new ResizeObserver(() => {
      setCanvasSize();
      initStreams();
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Specific AI codes requested by the user
    const aiSnippets = ["AI", "ANI", "AGI", "AS", "ML", "DL", "RL", "NN", "CV", "NLP"];

    const fontSize = 14;
    const columnSpacing = 110; // Slightly wider horizontal spacing
    const verticalGapFactor = 2.4; // Increased space between the codes following each other
    
    interface MatrixStream {
      x: number;
      y: number; 
      speed: number;
      trail: { text: string }[];
      maxLength: number;
    }

    let streams: MatrixStream[] = [];

    const createStream = (index: number, startOffscreen = true): MatrixStream => {
      const x = index * columnSpacing + (Math.random() * 50 - 25);
      const y = startOffscreen ? Math.random() * -height : Math.random() * height;
      const maxLength = 6 + Math.floor(Math.random() * 10); // Slightly shorter trails for snappier look
      
      return {
        x,
        y,
        speed: 1.5 + Math.random() * 3.5, // Faster speed for "flashing down" feel
        trail: Array(maxLength).fill(null).map(() => ({
          text: aiSnippets[Math.floor(Math.random() * aiSnippets.length)],
        })),
        maxLength,
      };
    };

    const initStreams = () => {
      const columns = Math.ceil(width / columnSpacing) + 1;
      streams = [];
      for (let i = 0; i < columns; i++) {
        streams[i] = createStream(i, false);
      }
    };

    setCanvasSize();
    initStreams();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      ctx.font = `bold ${fontSize}px 'Inter', monospace`;
      ctx.textAlign = 'center';

      streams.forEach((stream, sIdx) => {
        stream.y += stream.speed;

        // Reset if the entire stream has passed the bottom
        if (stream.y - (stream.maxLength * fontSize * verticalGapFactor) > height) {
          streams[sIdx] = createStream(sIdx);
          streams[sIdx].y = -fontSize * 5;
        }

        for (let i = 0; i < stream.maxLength; i++) {
          const segmentY = stream.y - (i * fontSize * verticalGapFactor);
          
          if (segmentY < -50 || segmentY > height + 50) continue;

          let color = '#7c3aed'; // Brand Purple
          let opacity = 0;
          let isHead = i === 0;
          let isSubHead = i === 1; // Second segment also stays bright

          if (isHead) {
            color = '#ffffff'; // Sharp White
            opacity = 0.4;     // Higher base visibility
          } else if (isSubHead) {
            color = '#e0e7ff'; // Very light bluish white
            opacity = 0.25;
          } else {
            const fade = 1 - (i / stream.maxLength);
            opacity = fade * 0.12; 

            if (i < stream.maxLength * 0.4) {
              color = '#3b82f6'; // Striking Blue
            } else {
              color = '#7c3aed'; // Purple
            }
          }

          // --- ENHANCED SHARP WHITE FLASHING ---
          const flashChance = Math.random();
          
          // Intense flash for the head (more frequent now)
          if (isHead && flashChance > 0.88) {
            opacity = 1.0; 
            ctx.shadowBlur = 25; 
            ctx.shadowColor = '#ffffff';
          } 
          // Chance for the sub-head or random tail segment to glitch white
          else if ((isSubHead && flashChance > 0.94) || (flashChance > 0.992)) {
            color = '#ffffff';
            opacity = 0.6;
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#ffffff';
          }
          // Normal tail flickering
          else if (flashChance > 0.97) {
            opacity *= 2.2; 
          }

          ctx.globalAlpha = opacity;
          ctx.fillStyle = color;

          // Scramble text for that "calculating" AI feel
          if (Math.random() > 0.98) {
            stream.trail[i].text = aiSnippets[Math.floor(Math.random() * aiSnippets.length)];
          }

          const text = stream.trail[i].text;
          
          // Apply glow for head/subhead
          if (isHead || isSubHead || color === '#ffffff') {
            ctx.shadowBlur = ctx.shadowBlur || 15;
            ctx.shadowColor = color === '#ffffff' ? '#ffffff' : color;
          } else {
            ctx.shadowBlur = 0;
          }
          
          ctx.fillText(text, stream.x, segmentY);
          
          // Clear shadow for next segment
          ctx.shadowBlur = 0;
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationId);
    };
  }, [isTerminal]);

  if (isTerminal) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }} 
      aria-hidden="true"
    />
  );
};

export default CodeRainEffect;
