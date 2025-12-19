import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check, X, ExternalLink } from 'lucide-react';
import { CAPACITI_DETAILS, PERSONAL_DETAILS } from '../data/portfolioData';
import AIChat from '../components/AIChat';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Instead of sending immediately, show the platform selection modal
    setShowOptions(true);
  };

  const handleEmailAction = (platform: 'default' | 'gmail' | 'outlook' | 'yahoo') => {
    const recipient = "thato.mphahlele@capaciti.org.za";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);

    let url = "";

    switch (platform) {
      case 'gmail':
        url = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;
        window.open(url, '_blank');
        break;
      case 'outlook':
        url = `https://outlook.live.com/default.aspx?rru=compose&to=${recipient}&subject=${subject}&body=${body}`;
        window.open(url, '_blank');
        break;
      case 'yahoo':
        url = `https://compose.mail.yahoo.com/?to=${recipient}&subject=${subject}&body=${body}`;
        window.open(url, '_blank');
        break;
      case 'default':
        url = `mailto:${recipient}?subject=${subject}&body=${body}`;
        window.location.href = url;
        break;
    }

    // Close options and show success state
    setShowOptions(false);
    setSubmitted(true);
  };

  return (
    <div className="w-full py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-normal text-brand-text mb-4">Get In Touch</h1>
          <div className="h-1 w-20 bg-brand-primary mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
              <h3 className="text-xl font-bold text-brand-text mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start group">
                  <div className="p-3 bg-brand-primary/10 rounded-lg mr-4 group-hover:bg-brand-primary/20 transition-colors">
                     <Mail className="w-6 h-6 text-brand-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Email</p>
                    <p className="text-slate-800 font-medium">{PERSONAL_DETAILS.email}</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="p-3 bg-brand-primary/10 rounded-lg mr-4 group-hover:bg-brand-primary/20 transition-colors">
                     <Phone className="w-6 h-6 text-brand-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Phone</p>
                    <p className="text-slate-800 font-medium">{PERSONAL_DETAILS.phone}</p>
                  </div>
                </div>
                 <div className="flex items-start group">
                   <div className="p-3 bg-brand-primary/10 rounded-lg mr-4 group-hover:bg-brand-primary/20 transition-colors">
                     <MapPin className="w-6 h-6 text-brand-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Location</p>
                    <p className="text-slate-800 font-medium">{PERSONAL_DETAILS.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-wider">Trained At</h3>
              <div className="flex items-start mb-2">
                 <div className="w-1 bg-brand-primary self-stretch mr-4 rounded-full"></div>
                 <div>
                   <p className="text-slate-900 font-bold mb-1">{CAPACITI_DETAILS.name}</p>
                   <div className="text-slate-600 text-sm mb-3">
                     {CAPACITI_DETAILS.address.split(', ').map((line, index) => (
                       <span key={index} className="block">{line}</span>
                     ))}
                   </div>
                   <p className="text-slate-500 text-xs mb-0.5">{CAPACITI_DETAILS.email}</p>
                   <p className="text-slate-500 text-xs">{CAPACITI_DETAILS.phone}</p>
                 </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 relative">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input 
                    required 
                    type="text" 
                    id="name" 
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all" 
                    placeholder="Recruiter Name" 
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input 
                    required 
                    type="email" 
                    id="email" 
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all" 
                    placeholder="recruiter@company.com" 
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                  <textarea 
                    required 
                    id="message" 
                    rows={4} 
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all" 
                    placeholder="Hi Thato, I saw your portfolio..."
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-brand-primary hover:bg-violet-700 text-white font-bold py-3 rounded-lg transition-colors flex justify-center items-center shadow-lg shadow-brand-primary/20">
                  <Send className="w-4 h-4 mr-2" /> Send Email
                </button>
              </form>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Platform Opened!</h3>
                <p className="text-slate-500">I've opened your selected email client with the message drafted. Please hit send there to complete the process.</p>
                <button 
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }} 
                  className="mt-6 text-brand-primary hover:text-violet-700 font-medium hover:underline"
                >
                  Send another
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Embedded Chat Bot - Positioned at Bottom Right of Contact Section */}
        <AIChat className="absolute -bottom-6 right-0 md:-right-20 z-20" />
      </div>

      {/* Email Platform Selection Modal */}
      {showOptions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setShowOptions(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-xl font-bold text-slate-900 mb-2">Send Message via...</h3>
            <p className="text-slate-500 mb-6 text-sm">Choose your preferred email client to send this message.</p>
            
            <div className="space-y-3">
              <button
                onClick={() => handleEmailAction('default')}
                className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-brand-primary hover:bg-brand-primary/5 transition-all group"
              >
                <div className="flex items-center">
                  <div className="bg-slate-100 p-2 rounded-lg mr-3 group-hover:bg-white transition-colors">
                    <Mail className="w-5 h-5 text-slate-600 group-hover:text-brand-primary" />
                  </div>
                  <span className="font-semibold text-slate-700 group-hover:text-brand-primary">Default Email App</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-brand-primary" />
              </button>

              <button
                onClick={() => handleEmailAction('gmail')}
                className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-red-500 hover:bg-red-50 transition-all group"
              >
                <div className="flex items-center">
                  <div className="bg-red-100 p-2 rounded-lg mr-3 group-hover:bg-white transition-colors">
                    <span className="font-bold text-red-600 text-lg leading-none">M</span>
                  </div>
                  <span className="font-semibold text-slate-700 group-hover:text-red-600">Gmail</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-red-500" />
              </button>

               <button
                onClick={() => handleEmailAction('outlook')}
                className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all group"
              >
                <div className="flex items-center">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3 group-hover:bg-white transition-colors">
                    <span className="font-bold text-blue-600 text-lg leading-none">O</span>
                  </div>
                  <span className="font-semibold text-slate-700 group-hover:text-blue-600">Outlook / Hotmail</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
              </button>

               <button
                onClick={() => handleEmailAction('yahoo')}
                className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-purple-500 hover:bg-purple-50 transition-all group"
              >
                <div className="flex items-center">
                  <div className="bg-purple-100 p-2 rounded-lg mr-3 group-hover:bg-white transition-colors">
                     <span className="font-bold text-purple-600 text-lg leading-none">Y</span>
                  </div>
                  <span className="font-semibold text-slate-700 group-hover:text-purple-600">Yahoo Mail</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-purple-500" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;