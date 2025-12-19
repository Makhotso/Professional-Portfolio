import React, { useState, useRef, useEffect } from 'react';
import { Code, Brain, Database, ChevronDown, ShieldCheck, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { PERSONAL_DETAILS, ABOUT_CONTENT, PASSION_CONTENT } from '../data/portfolioData';
import Projects from './Projects';
import Career from './Career';
import Contact from './Contact';
import CodeRainEffect from '../components/CodeRainEffect';

const AI_CODE_BACKGROUND = `import torch
import torch.nn as nn
from transformers import AutoModel, AutoTokenizer

class TransformerBlock(nn.Module):
    def __init__(self, embed_dim, num_heads):
        super().__init__()
        self.attention = nn.MultiheadAttention(embed_dim, num_heads)
        self.norm1 = nn.LayerNorm(embed_dim)
        self.norm2 = nn.LayerNorm(embed_dim)
        self.feed_forward = nn.Sequential(
            nn.Linear(embed_dim, 4 * embed_dim),
            nn.ReLU(),
            nn.Linear(4 * embed_dim, embed_dim)
        )

    def forward(self, x):
        attn_output, _ = self.attention(x, x, x)
        x = self.norm1(x + attn_output)
        ff_output = self.feed_forward(x)
        return self.norm2(x + ff_output)

def train_large_language_model(data):
    # Deep Learning Optimization
    optimizer = torch.optim.AdamW(model.parameters(), lr=5e-5)
    for epoch in range(epochs):
        loss = model(data)
        loss.backward()
        # Gradient Descent & Backpropagation
        optimizer.step()

# Natural Language Processing (NLP)
# Reinforcement Learning from Human Feedback (RLHF)
# Generative Adversarial Networks (GANs)
# Attention Mechanism & Self-Attention
# Convolutional Neural Networks (CNN)
`;

const AI_SNIPPETS = [
  "model.eval()",
  "loss.backward()",
  "torch.sigmoid(x)",
  "optimizer.step()",
  "nn.MultiheadAttention",
  "plt.plot(history)",
  "prediction = model(x)",
  "import tensorflow as tf",
  "def forward(self, x):",
  "kernel_size=(3,3)",
  "learning_rate=0.001",
  "accuracy: 98.5%",
  "Epoch 10/100",
  "tensors.to(device)",
  "transformer.encode()",
  "F.softmax(logits)",
  "cuda:0",
  "requires_grad=True",
  "wandb.log(metrics)"
];

interface Particle {
  id: number;
  text: string;
  x: number;
  y: number;
  rotation: number;
}

const TypewriterText = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const fullText = "Switch to Dev Mode";

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (isDeleting) {
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(fullText.substring(0, text.length - 1));
        }, 50);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(false);
        }, 500);
      }
    } else {
      if (text.length < fullText.length) {
        timeout = setTimeout(() => {
          setText(fullText.substring(0, text.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting]);

  return (
    <span className="mr-4 mb-3 font-mono text-sm font-bold text-purple-500 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)] tracking-widest flex items-center h-6">
      {text}
      <span className="animate-pulse ml-1 w-2 h-4 bg-purple-500 block"></span>
    </span>
  );
};

const Home: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const spawnParticle = (x: number, y: number, text?: string) => {
    const newParticle = {
      id: Date.now() + Math.random(),
      text: text || AI_SNIPPETS[Math.floor(Math.random() * AI_SNIPPETS.length)],
      x,
      y,
      rotation: Math.random() * 20 - 10 
    };

    setParticles(prev => [...prev, newParticle]);

    setTimeout(() => {
      setParticles(prev => prev.filter(p => p.id !== newParticle.id));
    }, 1500);
  };

  const handleHeroClick = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const sectionRect = sectionRef.current.getBoundingClientRect();
    
    const clickX = e.clientX - sectionRect.left;
    const clickY = e.clientY - sectionRect.top;
    spawnParticle(clickX, clickY);

    if (terminalRef.current) {
       const termRect = terminalRef.current.getBoundingClientRect();
       const termX = (termRect.left - sectionRect.left) + termRect.width / 2;
       const termY = (termRect.top - sectionRect.top) + termRect.height / 2;
       
       setTimeout(() => spawnParticle(termX, termY - 20), 100); 
    }
  };

  const handleTerminalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!sectionRef.current || !terminalRef.current) return;

    const sectionRect = sectionRef.current.getBoundingClientRect();
    const termRect = terminalRef.current.getBoundingClientRect();
    const termX = (termRect.left - sectionRect.left) + termRect.width / 2;
    const termY = (termRect.top - sectionRect.top) + termRect.height / 2;

    spawnParticle(termX, termY - 20, "java -jar portfolio.jar");

    setTimeout(() => {
        navigate('/terminal');
    }, 400);
  };
  
  const codeLines = Array(4).fill(AI_CODE_BACKGROUND).join('\n\n').split('\n');

  return (
    <div className="min-h-screen">
      <style>{`
        @keyframes floatUpFade {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-120px) scale(1.1); }
        }
        .animate-code-particle {
          animation: floatUpFade 1.5s ease-out forwards;
        }
        
        @keyframes scanLight {
          0% { background-position: 150% 0; }
          100% { background-position: -50% 0; }
        }

        .neon-code-line {
          background: linear-gradient(90deg, 
            rgba(139, 92, 246, 0.1) 0%, 
            rgba(139, 92, 246, 0.1) 45%, 
            #d8b4fe 50%, 
            rgba(139, 92, 246, 0.1) 55%, 
            rgba(139, 92, 246, 0.1) 100%
          );
          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          animation: scanLight 10s linear infinite;
          filter: drop-shadow(0 0 2px rgba(168, 85, 247, 0.6));
          will-change: background-position;
        }
      `}</style>

      {/* Hero Section */}
      <section 
        id="home" 
        ref={sectionRef}
        onClick={handleHeroClick}
        className="relative h-screen flex flex-col items-center justify-center bg-[#262c34] overflow-hidden cursor-pointer selection:bg-purple-500 selection:text-white"
      >
        <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-[#262c34] via-[#20252c] to-[#1a1e24] opacity-90"></div>
          <div className="absolute top-[-10%] left-[15%] w-[130%] h-[130%] flex flex-col transform -rotate-6 scale-110">
             <div className="font-mono text-xs md:text-sm leading-relaxed p-10 font-medium tracking-wide">
               {codeLines.map((line, i) => (
                 <div 
                   key={i} 
                   className="neon-code-line whitespace-pre" 
                   style={{ animationDelay: `${i * 2.0}s` }}
                 >
                   {line || ' '}
                 </div>
               ))}
             </div>
          </div>
        </div>

        {particles.map(p => (
          <div 
            key={p.id}
            className="absolute pointer-events-none z-50 animate-code-particle font-mono text-sm font-bold text-brand-primary"
            style={{ 
              left: p.x, 
              top: p.y,
            }}
          >
            <span 
              className="block bg-white/10 backdrop-blur-sm px-2 py-0.5 rounded border border-brand-primary/50 shadow-sm whitespace-nowrap text-purple-300" 
              style={{ transform: `rotate(${p.rotation}deg)` }}
            >
              {p.text}
            </span>
          </div>
        ))}
        
        <div className="absolute top-[10%] left-0 w-[25%] md:w-[35%] h-[1px] bg-slate-500 shadow-[0_0_8px_rgba(148,163,184,0.4)]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center pointer-events-none">
          <h1 className="text-5xl md:text-7xl font-normal text-white tracking-widest uppercase mb-6 leading-tight drop-shadow-sm pointer-events-auto">
            Hi, I'm Thato
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-light tracking-[0.3em] uppercase pointer-events-auto">
            {PERSONAL_DETAILS.title}
          </p>
        </div>

        <div className="absolute bottom-[8%] right-0 w-[25%] md:w-[35%] h-[1px] bg-slate-500 shadow-[0_0_8px_rgba(148,163,184,0.4)]"></div>

        <div 
          ref={terminalRef}
          onClick={handleTerminalClick}
          className="absolute bottom-12 left-8 md:left-16 z-50 transition-transform active:scale-95 cursor-pointer hover:scale-105 pointer-events-auto flex items-end group"
          title="Open Developer Console"
        >
           <TypewriterText />
           <span className="font-mono text-5xl md:text-6xl font-bold text-purple-500 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)] animate-pulse group-hover:animate-none">&gt;_</span>
        </div>

        <Link 
          to="/#about" 
          onClick={(e) => e.stopPropagation()} 
          className="absolute bottom-3 left-1/2 transform -translate-x-1/2 animate-bounce z-20 cursor-pointer p-2"
        >
          <ChevronDown className="h-10 w-10 text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)] hover:text-purple-300 transition-colors" />
        </Link>
      </section>

      {/* Main Content Wrapper for Matrix Rain Effect */}
      <div className="relative">
        <CodeRainEffect />

        {/* About Section */}
        <section id="about" className="py-24 bg-white/50 backdrop-blur-sm scroll-mt-20 relative z-10 overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-normal text-brand-text mb-4">About Me</h2>
              <div className="h-1 w-24 bg-brand-primary mx-auto rounded"></div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center md:items-start gap-12 lg:gap-16">
              {/* Profile Image - Increased size for better visual impact */}
              <div className="flex-shrink-0 relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary rounded-2xl blur-md opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                  <img 
                    src="https://github.com/Makhotso/Qualification-/blob/main/portfolio%20picture.png?raw=true" 
                    alt="Thato Mphahlele" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-1">
                <div className="prose prose-lg text-slate-600 max-w-none">
                  <p className="whitespace-pre-line leading-relaxed text-lg text-center md:text-left">
                    {ABOUT_CONTENT}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Passion Section */}
        <section id="passion" className="pt-20 pb-10 scroll-mt-20 relative z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-normal text-brand-text mb-4">My Passion</h2>
              <div className="h-1 w-20 bg-brand-primary mx-auto rounded"></div>
            </div>
            
            <div className="prose prose-lg mx-auto text-slate-600">
              <p className="whitespace-pre-line text-center leading-relaxed">
                {PASSION_CONTENT}
              </p>
            </div>
          </div>
        </section>

        {/* Skills Grid */}
        <section className="pb-20 pt-2 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex flex-wrap justify-center gap-8 text-center">
                <div className="w-full md:w-80 lg:w-96 p-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-brand-rose/50 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-16 h-16 mx-auto bg-rose-50 rounded-full flex items-center justify-center mb-6">
                     <Brain className="h-8 w-8 text-brand-rose" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-text mb-3">AI & Machine Learning</h3>
                  <p className="text-slate-500">Machine Learning / Deep Learning, Natural Language Processing (NLP), Computer Vision / Image Processing, Generative AI, AI Tools & Platforms, Google AI Studio, Figma</p>
                </div>
                
                <div className="w-full md:w-80 lg:w-96 p-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-brand-accent/50 transition-all duration-300 hover:-translate-y-1">
                   <div className="w-16 h-16 mx-auto bg-teal-50 rounded-full flex items-center justify-center mb-6">
                      <Database className="h-8 w-8 text-brand-accent" />
                   </div>
                  <h3 className="text-xl font-bold text-brand-text mb-3">Data Science & Engineering</h3>
                  <p className="text-slate-500">Data Handling & Processing, Data Analysis / Business Intelligence, Scripting & Automation, Tools : JupyterNotebook</p>
                </div>
                
                <div className="w-full md:w-80 lg:w-96 p-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-brand-primary/50 transition-all duration-300 hover:-translate-y-1">
                   <div className="w-16 h-16 mx-auto bg-violet-50 rounded-full flex items-center justify-center mb-6">
                      <Code className="h-8 w-8 text-brand-primary" />
                   </div>
                  <h3 className="text-xl font-bold text-brand-text mb-3">Development & Programming</h3>
                  <p className="text-slate-500">Python, OOP (Object-Oriented Programming), REST APIs, Automation / Scripting, Git (version control), Docker, Web/Frontend (React, TypeScript), JSON (data exchange format)</p>
                </div>

                <div className="w-full md:w-80 lg:w-96 p-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-sky-500/50 transition-all duration-300 hover:-translate-y-1">
                   <div className="w-16 h-16 mx-auto bg-sky-50 rounded-full flex items-center justify-center mb-6">
                      <ShieldCheck className="h-8 w-8 text-sky-500" />
                   </div>
                  <h3 className="text-xl font-bold text-brand-text mb-3">AI Product Strategy & Responsible AI</h3>
                  <p className="text-slate-500">Responsible AI / Ethical AI, AI Product Strategy, Risk Mitigation, Data Ethics, Law/Regulation/Compliance, Legal Risk, Strategic Thinking, Organizational Structure, Decision Support Systems, Trustworthy AI</p>
                </div>

                <div className="w-full md:w-80 lg:w-96 p-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1">
                   <div className="w-16 h-16 mx-auto bg-amber-50 rounded-full flex items-center justify-center mb-6">
                      <Zap className="h-8 w-8 text-amber-500" />
                   </div>
                  <h3 className="text-xl font-bold text-brand-text mb-3">No-code / Applied AI</h3>
                  <p className="text-slate-500">Prompt Engineering, Generative AI Tools, Chatbot Integration, Workflow Automation</p>
                </div>
             </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-20 relative z-10">
          <Projects />
        </section>

        {/* Resume Section */}
        <section id="resume" className="scroll-mt-20 relative z-10">
          <Career />
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-20 relative z-10">
          <Contact />
        </section>
      </div>

    </div>
  );
};

export default Home;