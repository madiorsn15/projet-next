'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simule l'envoi du formulaire
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      // Cache le message de succès après 5 secondes
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section className="relative bg-gradient-to-br from-black via-slate-900 to-black text-white py-20 px-6 md:px-12 lg:px-24 min-h-screen overflow-hidden">
      {/* Animated background decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gradient-to-tl from-pink-600/20 to-rose-600/20 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header section */}
        <div className="text-center mb-20 space-y-4">
          <div className="inline-block text-sm font-semibold text-purple-400 bg-purple-400/10 px-4 py-2 rounded-full">
            📬 Restons connectés
          </div>
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mb-4">
            Collaborons
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Vous avez un projet ? Une question ? Contactez-moi et commençons à créer quelque chose d'extraordinaire.
          </p>
        </div>

        {/* Contact Info Cards with new design */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {/* Email Card */}
          <div className="group relative bg-gradient-to-br from-indigo-900/30 to-purple-900/30 backdrop-blur-xl p-8 rounded-3xl border border-indigo-400/20 hover:border-indigo-400/60 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/10 group-hover:to-purple-500/10 rounded-3xl transition-all duration-300"></div>
            <Mail className="w-12 h-12 text-indigo-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-lg font-semibold text-white mb-3">Email</h3>
            <a href="mailto:madiorsn15@gmail.com" className="text-gray-300 hover:text-indigo-300 transition-colors text-sm break-all">
              madiorsn15@gmail.com
            </a>
          </div>

          {/* Phone Card */}
          <div className="group relative bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-xl p-8 rounded-3xl border border-purple-400/20 hover:border-purple-400/60 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 rounded-3xl transition-all duration-300"></div>
            <Phone className="w-12 h-12 text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-lg font-semibold text-white mb-3">Téléphone</h3>
            <a href="tel:+221773088470" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
              +221 77 30 88 470
            </a>
          </div>

          {/* Location Card */}
          <div className="group relative bg-gradient-to-br from-rose-900/30 to-pink-900/30 backdrop-blur-xl p-8 rounded-3xl border border-rose-400/20 hover:border-rose-400/60 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/0 to-pink-500/0 group-hover:from-rose-500/10 group-hover:to-pink-500/10 rounded-3xl transition-all duration-300"></div>
            <MapPin className="w-12 h-12 text-rose-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-lg font-semibold text-white mb-3">Localisation</h3>
            <p className="text-gray-300 text-sm">
              Sénégal, Dakar
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl p-12 rounded-3xl border border-slate-700/50 shadow-2xl">
            {submitted && (
              <div className="mb-8 p-6 bg-gradient-to-r from-green-900/40 to-emerald-900/40 border border-green-500/60 rounded-2xl animate-pulse">
                <p className="text-green-300 text-center font-semibold flex items-center justify-center gap-3">
                  <span className="text-2xl">✓</span>
                  Merci ! Votre message a été envoyé avec succès. Je vous recontacterai bientôt.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-3">
                  Votre nom
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Entrez votre nom complet"
                  className="w-full px-5 py-3 bg-slate-700/30 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 transition-all duration-300"
                />
              </div>

              {/* Email and Phone grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-3">
                    Votre email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full px-5 py-3 bg-slate-700/30 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/30 transition-all duration-300"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-300 mb-3">
                    Votre téléphone (optionnel)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+221 77 30 88 470"
                    className="w-full px-5 py-3 bg-slate-700/30 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/30 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-300 mb-3">
                  Sujet
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Sujet de votre message"
                  className="w-full px-5 py-3 bg-slate-700/30 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 transition-all duration-300"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-3">
                  Votre message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Décrivez votre projet ou votre demande..."
                  className="w-full px-5 py-3 bg-slate-700/30 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 transition-all duration-300 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:shadow-indigo-500/30 transform hover:scale-105"
              >
                <Send className="w-5 h-5" />
                {loading ? 'Envoi en cours...' : 'Envoyer le message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
