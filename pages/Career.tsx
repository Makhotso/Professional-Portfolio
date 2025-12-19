import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { TECHNICAL_SKILLS, ABOUT_CONTENT, CERTIFICATES, PERSONAL_DETAILS, EXPERIENCE, PROJECTS, CAPACITI_DETAILS } from '../data/portfolioData';

const Career: React.FC = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  // Filter out the hobbies sentence for the professional PDF version
  const pdfSummary = ABOUT_CONTENT.replace(
    "When I'm not on the computer, I enjoy playing tennis, baking, gardening, listening to podcasts and a whole lot of music.",
    ""
  ).trim();

  const handleDownload = async () => {
    const element = document.getElementById('resume-pdf-content');
    if (!element) {
      console.error("Resume content not found");
      return;
    }

    setIsDownloading(true);
    const scrollPos = window.scrollY;

    try {
      // 1. Scroll to top
      window.scrollTo(0, 0);

      // 2. Define A4 dimensions in pixels (96 DPI)
      const A4_WIDTH = 794;  // 210mm
      const A4_HEIGHT = 1123; // 297mm

      // 3. Create a temporary container for capturing
      // We place it off-screen but visible to the renderer
      const wrapper = document.createElement('div');
      wrapper.style.position = 'absolute';
      wrapper.style.top = '0';
      wrapper.style.left = '-9999px';
      wrapper.style.width = `${A4_WIDTH}px`;
      // Ensure background is bright white for the capture
      wrapper.style.backgroundColor = '#ffffff';
      document.body.appendChild(wrapper);

      // 4. Clone the element
      const clone = element.cloneNode(true) as HTMLElement;
      
      // Reset styles for the clone to match A4 page exactly
      clone.style.position = 'static';
      clone.style.display = 'block';
      clone.style.width = '100%';
      clone.style.height = 'auto'; // Allow it to grow
      clone.style.margin = '0';
      clone.style.boxSizing = 'border-box';
      clone.style.backgroundColor = '#ffffff';
      
      // Add standard print padding/margins directly to the content div
      // 40px ~= 10mm top/bottom, 60px ~= 15mm left/right
      clone.style.padding = '40px 60px'; 
      
      wrapper.appendChild(clone);

      // 5. Wait for DOM to settle (load images/fonts)
      await new Promise(resolve => setTimeout(resolve, 500));

      // 6. Generate PDF
      const opt = {
        margin: 0, // We handle margins via padding in the HTML
        filename: `${PERSONAL_DETAILS.name.replace(/\s+/g, '_')}_CV.pdf`,
        image: { type: 'jpeg', quality: 1 }, // Max quality
        html2canvas: { 
          scale: 2, // 2x scale for crisp text
          useCORS: true, 
          logging: false,
          width: A4_WIDTH,
          windowWidth: A4_WIDTH, // Force window width to match A4
          backgroundColor: '#ffffff', // Force white background
          x: 0,
          y: 0
        },
        jsPDF: { 
          unit: 'px', 
          format: [A4_WIDTH, A4_HEIGHT], 
          orientation: 'portrait' 
        },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
      };

      // @ts-ignore
      if (window.html2pdf) {
        // @ts-ignore
        await window.html2pdf().set(opt).from(clone).save();
      } else {
        alert("PDF generator library not loaded. Please check your internet connection.");
      }

      // Cleanup
      document.body.removeChild(wrapper);

    } catch (err) {
      console.error("Download failed", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      window.scrollTo(0, scrollPos);
      setIsDownloading(false);
    }
  };

  // Professional Blue Color Constant
  const BLUE_COLOR = '#2563eb'; // Bright Professional Blue (Tailwind Blue 600)

  return (
    <div className="w-full flex flex-col">
      
      {/* Banner Section */}
      <div className="w-full relative overflow-hidden">
        <div className="relative w-full py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center border-y border-slate-200">
          <div 
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-white/80 z-[1] backdrop-blur-[1px]"></div>
          <div className="relative z-10 flex flex-col items-center justify-center space-y-8 max-w-4xl mx-auto text-center">
            <div className="flex flex-col items-center">
              <h1 
                className="text-2xl md:text-3xl font-normal text-slate-900 tracking-tight leading-tight mb-4"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Grab a Copy
              </h1>
              <div className="h-1 w-20 bg-brand-primary rounded"></div>
            </div>
            <div className="flex justify-center">
              <button 
                onClick={handleDownload}
                disabled={isDownloading}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="group relative inline-flex items-center justify-center px-6 py-2.5 text-base font-medium text-white transition-all duration-200 bg-brand-primary rounded-full hover:bg-violet-600 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-brand-primary/50 shadow-lg shadow-brand-primary/30 hover:shadow-xl hover:shadow-brand-primary/40 hover:-translate-y-1 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                    Download CV
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 
        PDF TEMPLATE SOURCE
        - This div is rendered off-screen via CSS during normal browsing
        - It is cloned and styled specifically for the PDF generation
      */}
      <div 
        id="resume-pdf-content" 
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          width: '794px', // Standard A4 width at 96dpi
          backgroundColor: '#ffffff',
          color: '#1e293b',
          fontFamily: "'Montserrat', sans-serif",
          // The padding here is for the source view, but we override it in the clone for PDF
          padding: '40px 60px', 
          boxSizing: 'border-box',
          fontSize: '9pt', // Optimal reading size
          lineHeight: '1.4'
        }}
      >
        <style>{`
          /* PDF Specific Styles */
          .pdf-header { 
            text-align: center; 
            margin-bottom: 16pt; 
            border-bottom: none; 
          }
          .pdf-name { 
            font-size: 20pt; 
            font-weight: 700; 
            color: #020617; 
            text-transform: uppercase; 
            letter-spacing: 1.2px; 
            margin-bottom: 4pt;
          }
          .pdf-title { 
            font-size: 11pt; 
            font-weight: 600; 
            color: ${BLUE_COLOR}; 
            letter-spacing: 0.5px;
            margin-bottom: 8pt;
          }
          .pdf-contact-row {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-wrap: wrap;
            gap: 12pt;
            font-size: 8pt;
            color: #334155;
          }
          .pdf-separator { color: #cbd5e1; }

          /* Section Styles */
          .pdf-section { margin-bottom: 14pt; page-break-inside: avoid; }
          
          .pdf-section-title { 
            font-size: 10pt; 
            font-weight: 700; 
            color: ${BLUE_COLOR}; 
            text-transform: uppercase; 
            border-bottom: 1px solid #cbd5e1; 
            margin-bottom: 6pt; 
            padding-bottom: 2pt; 
            letter-spacing: 0.5px;
          }

          /* Content Styles */
          .pdf-item-row { 
            display: flex; 
            justify-content: space-between; 
            align-items: baseline; 
            margin-bottom: 1pt;
          }
          .pdf-item-title { 
            font-size: 9.5pt; 
            font-weight: 700; 
            color: #0f172a; 
          }
          .pdf-item-subtitle { 
            font-size: 9pt; 
            font-weight: 500; 
            color: #334155; 
          }
          .pdf-item-meta { 
            font-size: 8pt; 
            font-style: italic; 
            color: #475569; 
            margin-bottom: 2pt;
          }
          .pdf-text { 
            font-size: 9pt; 
            color: #1e293b; 
            text-align: justify; 
            margin-top: 1pt; 
            line-height: 1.4;
          }
          
          /* Skills Grid */
          .pdf-skills-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            column-gap: 20pt;
            row-gap: 3pt;
          }
          .pdf-skills-row { font-size: 9pt; }
          .pdf-skills-cat { font-weight: 700; color: #0f172a; margin-right: 4pt; }

          /* Education & Certs */
          .education-section {
            page-break-before: always;
            padding-top: 50pt;
          }
          
          .cert-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            column-gap: 20pt;
            row-gap: 12pt;
            margin-top: 8pt;
          }
        `}</style>

        {/* Header */}
        <div className="pdf-header">
          <div className="pdf-name">{PERSONAL_DETAILS.name}</div>
          <div className="pdf-title">{PERSONAL_DETAILS.title}</div>
          <div className="pdf-contact-row">
             <span>{PERSONAL_DETAILS.email}</span>
             <span className="pdf-separator">|</span>
             <span>{PERSONAL_DETAILS.phone}</span>
             <span className="pdf-separator">|</span>
             <span>{PERSONAL_DETAILS.location}</span>
          </div>
          <div className="pdf-contact-row" style={{ marginTop: '3pt' }}>
             <span>{PERSONAL_DETAILS.linkedin.replace(/^https?:\/\//, '')}</span>
             <span className="pdf-separator">|</span>
             <span>{PERSONAL_DETAILS.github.replace(/^https?:\/\//, '')}</span>
          </div>
        </div>

        {/* CONTENT */}
        <div className="space-y-3">
          
          {/* Summary */}
          <div className="pdf-section">
             <div className="pdf-section-title">Professional Summary</div>
             <p className="pdf-text">{pdfSummary}</p>
          </div>

          {/* Technical & Professional Skills */}
          <div className="pdf-section">
            <div className="pdf-section-title">Technical & Professional Skills</div>
            <div className="pdf-skills-grid">
               {TECHNICAL_SKILLS.map((cat, i) => (
                 <div key={i} className="pdf-skills-row" style={{ pageBreakInside: 'avoid' }}>
                   <span className="pdf-skills-cat">{cat.category}:</span>
                   <span>{cat.skills.join(', ')}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div className="pdf-section">
            <div className="pdf-section-title">Professional Experience</div>
            <div>
              {EXPERIENCE.map((job, index) => (
                <div key={index} style={{ marginBottom: '10pt', pageBreakInside: 'avoid' }}>
                  <div className="pdf-item-row">
                    <span className="pdf-item-title">{job.role}</span>
                    <span className="pdf-item-subtitle">{job.period}</span>
                  </div>
                  <div className="pdf-item-meta">{job.company}</div>
                  <p className="pdf-text">{job.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects - Top 3 */}
          <div className="pdf-section">
            <div className="pdf-section-title">Key Projects</div>
            <div>
               {PROJECTS.slice(0, 3).map((proj, idx) => (
                 <div key={idx} style={{ marginBottom: '10pt', pageBreakInside: 'avoid' }}>
                    <div className="pdf-item-row">
                       <span className="pdf-item-title">{proj.title}</span>
                    </div>
                    <div className="pdf-item-meta">Stack: {proj.tags.join(', ')}</div>
                    <p className="pdf-text">{proj.shortDescription}</p>
                 </div>
               ))}
            </div>
          </div>

          {/* Education & Training */}
          <div className="education-section">
            <div className="pdf-section-title">Education & Training</div>
            
            <div style={{ marginBottom: '16pt', pageBreakInside: 'avoid' }}>
               <div className="pdf-item-row">
                  <span className="pdf-item-title">{CAPACITI_DETAILS.name}</span>
                  <span className="pdf-item-subtitle">2025</span>
               </div>
               <div className="pdf-item-meta">Tech Career Accelerator (Software Development & AI)</div>
               <p className="pdf-text">Intensive, industry-aligned training focused on full-stack development, machine learning pipelines, and professional soft skills.</p>
            </div>

            {/* Certifications */}
            <div className="pdf-section-title" style={{ marginTop: '0', borderBottom: 'none', fontSize: '10pt', color: BLUE_COLOR }}>Professional Certifications</div>
            
            <div className="cert-grid">
             {CERTIFICATES.map((cert, index) => (
              <div key={index} style={{ pageBreakInside: 'avoid' }}>
                <div className="pdf-item-row" style={{ marginBottom: '0' }}>
                  <span className="pdf-item-title" style={{ fontSize: '9pt' }}>{cert.name}</span>
                </div>
                <div className="pdf-item-meta" style={{ fontSize: '8pt', marginTop: '1pt' }}>
                   {cert.issuer} • <span style={{color: '#475569'}}>{cert.date}</span>
                </div>
                <div style={{ fontSize: '7.5pt', color: '#64748b', marginTop: '2pt', lineHeight: '1.2' }}>
                  {cert.description}
                </div>
              </div>
             ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;