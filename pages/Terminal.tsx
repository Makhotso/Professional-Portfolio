import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal as TerminalIcon, ArrowLeft, Power, ChevronDown } from 'lucide-react';

const Terminal: React.FC = () => {
  const navigate = useNavigate();
  const [lines, setLines] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bootSequence = [
      "Initializing Java Virtual Machine (JVM)...",
      "Loading Portfolio.jar...",
      "[INFO] Connection established: 127.0.0.1",
      "[INFO] User detected.",
      "> javac ThatoPortfolio.java",
      "> java ThatoPortfolio",
      " ",
      "CLASS_LOADER: Loading 'Skills.class'...",
      "CLASS_LOADER: Loading 'Projects.class'...",
      "CLASS_LOADER: Loading 'Career.class'...",
      " ",
      "Execution started successfully.",
      "System ready.",
      "Choose a command below to proceed."
    ];

    let delay = 0;
    bootSequence.forEach((line) => {
      delay += Math.random() * 200 + 50;
      setTimeout(() => {
        setLines(prev => [...prev, line]);
      }, delay);
    });
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleCommand = (cmd: string) => {
    if (cmd === 'about') {
      const responses = [
        "> cd personal/portfolio",
        "Targeting: /home/thato/portfolio/about_me",
        "Resolving directory...",
        "[SUCCESS] Entered directory.",
        " ",
        "THATO_PROFILE_V2.0:",
        "- Role: Digital Associate @ CAPACITI",
        "- Focus: AI/ML Engineering & Java Development",
        "- Motto: Building the future, one line at a time.",
        " ",
        "Command execution complete."
      ];
      
      let delay = 0;
      responses.forEach((resp) => {
        delay += 100;
        setTimeout(() => {
          setLines(prev => [...prev, resp]);
        }, delay);
      });
    }
  };

  return (
    <div className="min-h-screen bg-black text-purple-400 font-mono p-4 md:p-8 overflow-y-auto overflow-x-hidden relative flex flex-col selection:bg-purple-900 selection:text-white">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-purple-900 pb-4 mb-4 z-10 shrink-0">
          <h1 className="text-xl md:text-2xl font-bold flex items-center text-purple-500">
            <span className="mr-2">&gt;_</span>
            DEV_CONSOLE
          </h1>
          <button 
              onClick={() => navigate('/')} 
              className="text-sm text-purple-400 hover:text-white hover:bg-purple-900/50 px-3 py-1 rounded transition-colors flex items-center border border-purple-900"
          >
              <Power className="h-4 w-4 mr-2" /> SHUTDOWN
          </button>
      </div>

      {/* Terminal Output */}
      <div className="flex-1 overflow-y-auto space-y-2 mb-8 p-4 bg-gray-900/30 rounded-lg border border-purple-900/30 shadow-inner min-h-[300px]" ref={scrollRef}>
        {lines.map((line, i) => (
          <div key={i} className="break-words">
             <span className="opacity-40 mr-3 select-none text-purple-300">[{new Date().toLocaleTimeString()}]</span>
             <span className={line.startsWith(">") ? "text-white font-bold" : "text-purple-400"}>{line}</span>
          </div>
        ))}
        
        <div className="mt-4 flex flex-col items-start">
           {/* The Cursor Line */}
           <div className="animate-pulse text-purple-500 mb-6 font-bold text-xl leading-none">_</div>
           
           {/* Scroll Indicator Arrow - Moved here per request to follow cursor line */}
           <div className="w-full flex justify-center py-6">
              <ChevronDown className="h-8 w-8 text-purple-500/30 animate-bounce" />
           </div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 z-10 shrink-0 mb-4">
           <button 
              onClick={() => window.open('https://personal-portfolio-weld-eight.vercel.app/', '_blank')} 
              className="group text-left border border-purple-800 p-4 hover:bg-purple-900/20 active:bg-purple-900/40 transition-all rounded"
           >
              <h3 className="font-bold mb-1 group-hover:text-white text-purple-300">./cd personal/portfolio</h3>
              <p className="text-xs text-purple-600 group-hover:text-purple-400">Get to know more about me.</p>
           </button>

           <button onClick={() => navigate('/')} className="group text-left border border-purple-800 p-4 hover:bg-purple-900/20 active:bg-purple-900/40 transition-all rounded">
              <h3 className="font-bold mb-1 group-hover:text-white text-purple-300">./exit</h3>
              <p className="text-xs text-purple-600 group-hover:text-purple-400">Return to Professional Portfolio GUI mode.</p>
           </button>
      </div>
      
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, #7c3aed 1px, transparent 1px)',
          backgroundSize: '24px 24px'
      }}></div>
    </div>
  );
};

export default Terminal;