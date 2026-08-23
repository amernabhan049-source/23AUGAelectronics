import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Mail, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  Building2, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { STORE_LOCATIONS } from '../data/mockData';

export const ContactSection: React.FC = () => {
  const [selectedStore, setSelectedStore] = useState(STORE_LOCATIONS[0]);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Dubai Showroom Stock Check',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsApp = (phone: string, storeName: string) => {
    const text = encodeURIComponent(`Hi A Electronics Dubai (${storeName}), I have an inquiry about stock availability.`);
    window.open(`https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-blue-600" />
            <span>DUBAI SHOWROOMS & SUPPORT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-['Outfit',sans-serif]">
            Visit Us in Dubai or Get in Touch
          </h2>
          <p className="text-sm text-slate-600">
            Find an A Electronics showroom near you in Dubai, or contact our bilingual tech advisors.
          </p>
        </div>

        {/* 4 Dubai Showroom Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {STORE_LOCATIONS.map((loc) => {
            const isSelected = selectedStore.id === loc.id;
            return (
              <div
                key={loc.id}
                onClick={() => setSelectedStore(loc)}
                className={`p-5 rounded-3xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0a192f] text-white border-[#00d4ff] shadow-lg'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                      isSelected ? 'bg-[#00d4ff]/20 text-[#00d4ff] border border-[#00d4ff]/30' : 'bg-slate-100 text-[#0a192f]'
                    }`}>
                      {loc.area}
                    </span>
                    {loc.isFlagship && (
                      <span className={`text-[10px] font-bold ${isSelected ? 'text-[#00d4ff]' : 'text-amber-600'}`}>
                        ★ Flagship
                      </span>
                    )}
                  </div>

                  <h3 className={`text-sm font-bold leading-snug ${isSelected ? 'text-white' : 'text-[#0a192f]'}`}>
                    {loc.name}
                  </h3>

                  <div className="space-y-1.5 text-xs">
                    <p className={`flex items-start space-x-2 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      <MapPin className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${isSelected ? 'text-[#00d4ff]' : 'text-[#0a192f]'}`} />
                      <span className="line-clamp-2">{loc.address}</span>
                    </p>
                    <p className={`flex items-center space-x-2 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      <Clock className={`w-3.5 h-3.5 flex-shrink-0 ${isSelected ? 'text-[#00d4ff]' : 'text-[#0a192f]'}`} />
                      <span>{loc.hours}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100/20 flex items-center justify-between gap-2">
                  <a
                    href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`}
                    onClick={(e) => e.stopPropagation()}
                    className={`text-xs font-bold flex items-center space-x-1 ${
                      isSelected ? 'text-[#00d4ff] hover:underline' : 'text-[#0a192f] hover:underline'
                    }`}
                  >
                    <Phone className="w-3 h-3" />
                    <span>Call Store</span>
                  </a>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleWhatsApp(loc.phone, loc.name);
                    }}
                    className="p-1.5 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 text-[11px] font-bold flex items-center space-x-1 shadow-sm cursor-pointer"
                    title="WhatsApp Store"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Form & Support Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
          
          {/* Left Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">DIRECT DUBAI INQUIRIES</span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-['Outfit',sans-serif] mt-1">
                Have a Question About Tech or Orders?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Our Dubai central team assists with product availability, bulk corporate orders, warranty registrations, and same-day express shipments.
              </p>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start space-x-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Dubai Central Hotline</div>
                  <div className="text-slate-600">+971 4 398 8800</div>
                  <span className="text-[11px] text-slate-400">Open 7 days: 10:00 AM – Midnight</span>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">WhatsApp Instant Chat</div>
                  <div className="text-emerald-700 font-semibold">+971 50 889 2200</div>
                  <span className="text-[11px] text-slate-400">Average response time: 2 minutes</span>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Email Support</div>
                  <div className="text-slate-600">dubai.orders@aelectronics.ae</div>
                  <span className="text-[11px] text-slate-400">Response within 2-4 business hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-7 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                    Message Sent to A Electronics Dubai!
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Thank you, {formData.name || 'valued customer'}. Our Dubai support specialist will respond via WhatsApp / Email shortly.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', subject: 'Dubai Showroom Stock Check', message: '' });
                  }}
                  className="px-5 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Send an Inquiry
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tariq Mansoor"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">UAE Phone / WhatsApp</label>
                    <input
                      type="tel"
                      required
                      placeholder="+971 50 ..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="name@domain.ae"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Inquiry Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    >
                      <option value="Dubai Showroom Stock Check">Dubai Showroom Stock Check</option>
                      <option value="Same-Day Delivery Inquiry">Same-Day Delivery Inquiry</option>
                      <option value="Corporate / Bulk Tech Order">Corporate / Bulk Tech Order</option>
                      <option value="Warranty & Technical Support">Warranty & Technical Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Your Message</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us what product or device you are looking for..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-2 shadow-md shadow-blue-600/20 transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Message to Dubai Team</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
