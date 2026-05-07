import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, User, Calendar, ArrowRight, MessageSquare, Twitter, Instagram, Linkedin, Facebook } from 'lucide-react';

// Add Calendly type definition
declare global {
  interface Window {
    Calendly: any;
  }
}

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    // Initialize Calendly badge widget
    if (window.Calendly) {
      window.Calendly.initBadgeWidget({ 
        url: 'https://calendly.com/srivastavakali8/new-meeting', 
        text: 'Schedule time with me', 
        color: '#d9e0ea', 
        textColor: '#f17676', 
        branding: true 
      });
    }
  }, []);

  const handleScheduleCall = (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.Calendly) {
      window.Calendly.showPopupWidget('https://calendly.com/srivastavakali8/new-meeting');
    } else {
      window.open('https://calendly.com/srivastavakali8/new-meeting', '_blank');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { fullName, email, phone, message } = formData;
    
    // Construct WhatsApp message
    const whatsappMessage = `*New Inquiry from Agekasri*%0A%0A` +
      `*Name:* ${fullName}%0A` +
      `*Email:* ${email}%0A` +
      `*Phone:* ${phone || 'N/A'}%0A` +
      `*Message:* ${message}`;
    
    const whatsappUrl = `https://wa.me/919696747606?text=${whatsappMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 bg-[#111827] border border-white/5 p-8 md:p-12 rounded-3xl"
          >
            <h2 className="text-3xl font-display font-bold mb-4 text-white">Send us a message</h2>
            <p className="text-zinc-400 mb-10">
              Fill out the form and our team will reach out to discuss your project in detail.
            </p>

            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label htmlFor="fullName" className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                    Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input 
                      type="text" 
                      id="fullName" 
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full bg-white border border-white/10 rounded-xl pl-12 pr-4 py-4 text-black focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                      placeholder="Your full name"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label htmlFor="email" className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input 
                      type="email" 
                      id="email" 
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-white border border-white/10 rounded-xl pl-12 pr-4 py-4 text-black focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="phone" className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                  Phone (optional)
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input 
                    type="tel" 
                    id="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white border border-white/10 rounded-xl pl-12 pr-4 py-4 text-black focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="message" className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                  Message *
                </label>
                <div className="relative">
                  <Send className="absolute left-4 top-6 w-4 h-4 text-zinc-500" />
                  <textarea 
                    id="message" 
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-white border border-white/10 rounded-xl pl-12 pr-4 py-4 text-black focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#f97316] text-white font-bold py-5 rounded-xl hover:bg-orange-600 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 shadow-xl shadow-orange-500/20 uppercase tracking-wider"
              >
                Send via WhatsApp <Send className="w-4 h-4" />
              </button>
              <p className="text-xs text-zinc-500 text-center mt-4">
                Clicking send will open WhatsApp with your message pre-filled.
              </p>
            </form>
          </motion.div>

          {/* Right Column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 space-y-12"
          >
            <div>
              <h2 className="text-3xl font-display font-bold mb-4 text-white">Get in touch</h2>
              <p className="text-zinc-400 mb-10">
                Prefer to reach out directly? Use any of the contact methods below.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-400 border border-white/5">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">Email</div>
                    <a href="mailto:the.agekasri@gmail.com" className="text-lg font-medium text-white hover:text-orange-500 transition-colors">the.agekasri@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-400 border border-white/5">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">Phone</div>
                    <a href="tel:+919696747606" className="text-lg font-medium text-white hover:text-orange-500 transition-colors">+91 9696747606</a>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-400 border border-white/5">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">WhatsApp</div>
                    <a href="https://wa.me/919696747606" target="_blank" rel="noreferrer" className="text-lg font-medium text-white hover:text-orange-500 transition-colors">+91 9696747606</a>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-400 border border-white/5">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">Location</div>
                    <div className="text-lg font-medium text-white">Uttar Pradesh, Mirzapur</div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-white/5">
                <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6">Follow us</div>
                <div className="flex gap-4">
                  <a href="https://x.com/Agekasri" target="_blank" rel="noreferrer" className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-zinc-400 hover:text-orange-500 hover:border-orange-500/50 hover:scale-110 active:scale-90 border border-white/5 transition-all duration-200">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="https://www.instagram.com/agekasri?igsh=dzZxZHF4MG5jeHE=" target="_blank" rel="noreferrer" className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-zinc-400 hover:text-orange-500 hover:border-orange-500/50 hover:scale-110 active:scale-90 border border-white/5 transition-all duration-200">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="https://www.linkedin.com/in/kali-srivastav-b40759295/" target="_blank" rel="noreferrer" className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-zinc-400 hover:text-orange-500 hover:border-orange-500/50 hover:scale-110 active:scale-90 border border-white/5 transition-all duration-200">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="https://www.facebook.com/share/14ahzrfuzf9/" target="_blank" rel="noreferrer" className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-zinc-400 hover:text-orange-500 hover:border-orange-500/50 hover:scale-110 active:scale-90 border border-white/5 transition-all duration-200">
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Book Call Box */}
            <div className="p-8 rounded-3xl bg-zinc-900/40 border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-orange-500/10 transition-colors" />
              
              <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-emerald-500 mb-6 border border-white/5">
                <Calendar className="w-6 h-6" />
              </div>
              
              <h3 className="text-2xl font-display font-bold mb-3 text-white">Book a discovery call</h3>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                Schedule a 30-minute call to discuss your project goals and see if we're a good fit.
              </p>
              
              <button
                onClick={handleScheduleCall}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#f97316] text-white font-bold rounded-xl hover:bg-orange-600 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-orange-500/20"
              >
                Schedule Call <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
