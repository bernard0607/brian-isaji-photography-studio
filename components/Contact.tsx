
import React, { useState, FormEvent, ChangeEvent } from 'react';
import SectionHeading from './SectionHeading';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin, ArrowRight, ChevronDown, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setStatus('submitting');
    
    try {
      const response = await fetch('https://formsubmit.co/ajax/isajibrian@yahoo.com', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          _template: 'table',
          _subject: `New Contact: ${formData.subject || 'General Inquiry'}`,
          _captcha: 'false',
          _next: window.location.href
        })
      });
      
      const result = await response.json();
      
      if (result.success === 'true') {
        setStatus('success');
        // Reset form
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
        // Reset status after 5 seconds
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      // Reset error status after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-32 bg-primary relative overflow-hidden">
       {/* Background elements */}
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
       <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

       <div className="container mx-auto px-6 md:px-12 relative z-10">
          <SectionHeading 
             title="Let’s Create Something Beautiful" 
             subtitle="Ready to start your project? Fill out the form below and I'll get back to you within 24 hours."
          />

          <div className="mt-16 bg-[#0A0A0A]/80 backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-w-7xl mx-auto">
             
             {/* Left Column: Contact Info */}
             <div className="w-full lg:w-5/12 p-10 md:p-16 bg-white/5 relative flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/5">
                <div>
                   <h3 className="font-serif text-3xl text-white mb-2">Get in Touch</h3>
                   <p className="text-gray-400 font-light text-sm mb-12 leading-relaxed">I'd love to hear about your vision. Reach out via email, phone, or visit the studio.</p>
                   
                   <div className="space-y-8">
                      <div className="flex items-start gap-4 group">
                         <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(215,181,109,0.4)]">
                            <Mail size={20} />
                         </div>
                         <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1 group-hover:text-accent transition-colors">Email</p>
                            <a href="mailto:isajibrian@yahoo.com" className="text-white text-lg hover:text-accent transition-colors">isajibrian@yahoo.com</a>
                         </div>
                      </div>

                      <div className="flex items-start gap-4 group">
                         <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(215,181,109,0.4)]">
                            <Phone size={20} />
                         </div>
                         <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1 group-hover:text-accent transition-colors">Phone</p>
                            <a href="tel:+254792409104" className="text-white text-lg hover:text-accent transition-colors">+254 792 409 104</a>
                         </div>
                      </div>

                      <div className="flex items-start gap-4 group">
                         <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(215,181,109,0.4)]">
                            <MapPin size={20} />
                         </div>
                         <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1 group-hover:text-accent transition-colors">Studio</p>
                            <p className="text-white text-lg">Nairobi, Kenya</p>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="mt-12 lg:mt-0">
                   <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-4">Follow Us</p>
                   <div className="flex gap-4">
                      <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-accent hover:bg-white/5 hover:scale-110 transition-all duration-300">
                         <Instagram size={18} />
                      </a>
                      <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-accent hover:bg-white/5 hover:scale-110 transition-all duration-300">
                         <Facebook size={18} />
                      </a>
                      <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-accent hover:bg-white/5 hover:scale-110 transition-all duration-300">
                         <Twitter size={18} />
                      </a>
                      <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-accent hover:bg-white/5 hover:scale-110 transition-all duration-300">
                         <Linkedin size={18} />
                      </a>
                   </div>
                </div>
             </div>

             {/* Right Column: Form */}
             <div className="w-full lg:w-7/12 p-10 md:p-16 bg-[#050505]">
                {status === 'success' && (
                  <div className="p-4 mb-6 bg-green-900/30 border border-green-800 text-green-200 rounded-lg">
                    Thank you! Your message has been sent. I'll get back to you soon!
                  </div>
                )}

                {status === 'error' && (
                  <div className="p-4 mb-6 bg-red-900/30 border border-red-800 text-red-200 rounded-lg">
                    Something went wrong. Please try again or contact me directly at isajibrian@yahoo.com
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group space-y-2">
                        <label htmlFor="name" className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 group-focus-within:text-accent transition-colors">
                          Name {errors.name && <span className="text-red-400 text-[9px]">• {errors.name}</span>}
                        </label>
                        <input 
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full bg-white/5 border ${
                            errors.name ? 'border-red-500/50' : 'border-white/10'
                          } rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-accent focus:bg-white/10 focus:ring-1 focus:ring-accent/50 transition-all duration-300 hover:border-white/20`}
                          placeholder="Your Name" 
                        />
                      </div>
                      <div className="group space-y-2">
                        <label htmlFor="email" className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 group-focus-within:text-accent transition-colors">
                          Email {errors.email && <span className="text-red-400 text-[9px]">• {errors.email}</span>}
                        </label>
                        <input 
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full bg-white/5 border ${
                            errors.email ? 'border-red-500/50' : 'border-white/10'
                          } rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-accent focus:bg-white/10 focus:ring-1 focus:ring-accent/50 transition-all duration-300 hover:border-white/20`}
                          placeholder="email@example.com"
                        />
                      </div>
                   </div>

                   <div className="group space-y-2 relative">
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 group-focus-within:text-accent transition-colors">
                        Subject
                      </label>
                      <div className="relative">
                        <select 
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white appearance-none cursor-pointer focus:outline-none focus:border-accent focus:bg-white/10 focus:ring-1 focus:ring-accent/50 transition-all duration-300 hover:border-white/20"
                        >
                          <option value="" disabled className="bg-secondary text-gray-400">Select a subject</option>
                          <option value="Wedding" className="bg-secondary text-white">Wedding Photography</option>
                          <option value="Portrait" className="bg-secondary text-white">Portrait Session</option>
                          <option value="Event" className="bg-secondary text-white">Event Coverage</option>
                          <option value="Commercial" className="bg-secondary text-white">Commercial / Brand</option>
                          <option value="Real Estate" className="bg-secondary text-white">Real Estate</option>
                          <option value="Other" className="bg-secondary text-white">General Inquiry</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none w-4 h-4 group-hover:text-white transition-colors" />
                      </div>
                    </div>

                    <div className="group space-y-2">
                      <label htmlFor="message" className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 group-focus-within:text-accent transition-colors">
                        Message {errors.message && <span className="text-red-400 text-[9px]">• {errors.message}</span>}
                      </label>
                      <textarea 
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-accent focus:bg-white/10 focus:ring-1 focus:ring-accent/50 transition-all duration-300 hover:border-white/20"
                        placeholder="Tell me more about your project..."
                      ></textarea>
                    </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="w-full bg-accent text-primary font-bold uppercase tracking-[0.2em] py-5 px-8 rounded-xl hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-3 group shadow-[0_0_20px_rgba(215,181,109,0.3)] hover:shadow-[0_0_35px_rgba(215,181,109,0.5)] hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="animate-spin h-5 w-5" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
  );
}

export default Contact;
