
import React, { useState } from 'react';
import { PACKAGES, TESTIMONIALS, PROCESS_STEPS } from './constants';
import { SectionTitle } from './components/SectionTitle';
import { MagicMoodboard } from './components/MagicMoodboard';

const App: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    whatsapp: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMsg = `Hola Jhon, me gustaría cotizar para mi boda el ${formData.date}. Mi nombre es ${formData.name}. ${formData.message}`;
    window.open(`https://wa.me/51900000000?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center bg-transparent mix-blend-difference">
        <div className="text-white text-xl font-serif tracking-[0.2em] font-bold">JAT</div>
        <div className="hidden md:flex space-x-8 text-white text-[10px] uppercase tracking-[0.2em] font-medium">
          <a href="#about" className="hover:text-stone-400 transition-colors">Historia</a>
          <a href="#packages" className="hover:text-stone-400 transition-colors">Colecciones</a>
          <a href="#process" className="hover:text-stone-400 transition-colors">Proceso</a>
          <a href="#contact" className="hover:text-stone-400 transition-colors">Contacto</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <img 
          src="https://picsum.photos/seed/weddinghero/1920/1080" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow" 
          alt="Wedding cinematic background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <span className="text-white/80 text-xs md:text-sm uppercase tracking-[0.4em] mb-6 block animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Wedding Filmmaker en el Corazón de los Andes
          </span>
          <h1 className="text-5xl md:text-8xl text-white font-serif italic mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Tu amor merece ser <br /> <span className="gold-gradient">Cine Eterno</span>
          </h1>
          <p className="text-white/70 text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed font-light tracking-wide delay-500 animate-in fade-in duration-1000">
            Capturando la esencia de Cusco y la magia de su unión con una visión artística, técnica y profundamente humana.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 delay-700 animate-in fade-in duration-1000">
            <a href="#contact" className="px-10 py-4 bg-white text-black text-xs uppercase tracking-widest font-semibold hover:bg-stone-200 transition-all rounded-sm w-full md:w-auto">
              Reserva tu fecha
            </a>
            <a href="#packages" className="px-10 py-4 border border-white/40 text-white text-xs uppercase tracking-widest font-semibold hover:bg-white/10 transition-all rounded-sm w-full md:w-auto">
              Ver Colecciones
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* Value Prop & Storytelling */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/jhon/600/800" 
                className="w-full aspect-[3/4] object-cover rounded-sm shadow-2xl" 
                alt="Jhon Angelo Ticuña"
              />
              <div className="absolute -bottom-10 -right-10 hidden lg:block w-48 h-48 border border-stone-200 -z-10"></div>
            </div>
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-stone-400 mb-4 block">El autor detrás del lente</span>
              <h2 className="text-4xl md:text-5xl font-serif italic mb-8 text-stone-900 leading-tight">
                Jhon Angelo Ticuña: <br /> Narrador de Historias en Cusco
              </h2>
              <div className="space-y-6 text-stone-600 leading-relaxed font-light">
                <p>
                  Con más de 3 años recorriendo los escenarios más majestuosos del Cusco, entiendo que una boda no es solo un evento; es la culminación de un viaje y el inicio de un legado.
                </p>
                <p>
                  Mi enfoque combina la perfección técnica del cine con la sensibilidad de quien ha crecido entre montañas sagradas. No solo busco capturar lo que sucede, sino cómo se siente.
                </p>
                <p className="italic font-serif text-xl text-stone-800 border-l-2 border-stone-200 pl-6 my-8">
                  "Mi meta es que, en 20 años, al darle play a su video, vuelvan a sentir el aroma de las flores y el latido acelerado de su corazón."
                </p>
                <div className="flex items-center space-x-4 pt-4">
                  <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center">
                    <svg className="w-6 h-6 text-stone-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 00-2 2z"></path></svg>
                  </div>
                  <span className="text-xs uppercase tracking-widest text-stone-500">Equipo profesional de última generación</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle subtitle="Por qué elegirnos" title="El Valor de su Tranquilidad" />
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: 'Presencia Invisible', desc: 'Capturamos los momentos más íntimos sin interrumpir la fluidez de su día. Ustedes disfrutan, yo documento.' },
              { title: 'Estética Cusqueña', desc: 'Expertos en aprovechar la luz única de los Andes para lograr tonos cálidos y texturas cinematográficas.' },
              { title: 'Seguridad Total', desc: 'Respaldo instantáneo de sus archivos. Sus recuerdos están protegidos bajo estrictos protocolos de seguridad.' }
            ].map((benefit, i) => (
              <div key={i} className="bg-white p-10 rounded-sm shadow-sm hover:shadow-md transition-shadow border border-stone-100">
                <h3 className="text-xl font-serif italic mb-4 text-stone-900">{benefit.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed font-light">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Magic Moodboard (AI Integration) */}
      <MagicMoodboard />

      {/* Packages */}
      <section id="packages" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle subtitle="Nuestras Colecciones" title="Paquetes Diseñados a Medida" />
          <div className="grid md:grid-cols-3 gap-8">
            {PACKAGES.map((pkg) => (
              <div key={pkg.id} className="group relative border border-stone-100 p-12 hover:bg-stone-900 transition-all duration-500 rounded-sm">
                <div className="mb-8">
                  <h3 className="text-3xl font-serif italic group-hover:text-white transition-colors">{pkg.name}</h3>
                  <div className="h-[1px] w-12 bg-stone-200 group-hover:bg-white/20 mt-4 transition-colors"></div>
                </div>
                <p className="text-sm text-stone-500 group-hover:text-stone-400 mb-8 leading-relaxed font-light transition-colors">
                  {pkg.description}
                </p>
                <ul className="space-y-4 mb-12">
                  {pkg.features.map((f, i) => (
                    <li key={i} className="text-xs text-stone-600 group-hover:text-stone-300 flex items-center transition-colors">
                      <span className="w-1.5 h-1.5 bg-stone-300 group-hover:bg-white/40 rounded-full mr-3"></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full py-4 bg-stone-900 text-white text-[10px] uppercase tracking-[0.2em] font-bold group-hover:bg-white group-hover:text-black transition-all"
                >
                  {pkg.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle subtitle="Testimonios" title="Lo que dicen nuestros novios" />
          <div className="grid md:grid-cols-2 gap-12">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="flex flex-col md:flex-row bg-white overflow-hidden rounded-sm shadow-sm">
                <img src={t.image} className="w-full md:w-48 object-cover aspect-square" alt={t.name} />
                <div className="p-8">
                  <p className="text-stone-600 font-light italic text-sm mb-6 leading-relaxed">"{t.text}"</p>
                  <div>
                    <h4 className="text-stone-900 font-serif italic text-lg">{t.name}</h4>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400">{t.location} — {t.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle subtitle="Cómo trabajamos" title="El Camino hacia el Estreno" />
          <div className="space-y-12">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="flex gap-8 items-start group">
                <span className="text-5xl font-serif italic text-stone-100 group-hover:text-stone-800 transition-colors duration-500">{step.number}</span>
                <div>
                  <h3 className="text-xl font-serif italic mb-2">{step.title}</h3>
                  <p className="text-stone-500 font-light text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech & Guarantees (Minimal) */}
      <section className="py-20 bg-stone-900 text-white border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-around gap-12 text-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-stone-500 mb-2">Resolución</p>
              <p className="text-2xl font-serif">4K Cinematic</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-stone-500 mb-2">Equipamiento</p>
              <p className="text-2xl font-serif">Sony & DJI Pro</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-stone-500 mb-2">Garantía</p>
              <p className="text-2xl font-serif">Puntualidad 100%</p>
            </div>
        </div>
      </section>

      {/* Final CTA & Form */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl md:text-6xl font-serif italic mb-8">Asegura tu fecha</h2>
              <p className="text-stone-500 font-light mb-12 leading-relaxed">
                Tengo cupos limitados para el 2025 y 2026 para garantizar la máxima calidad en cada entrega. Cuéntenme su historia y hagamos algo increíble juntos.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                   <div className="w-10 h-10 bg-stone-50 rounded-full flex items-center justify-center text-stone-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                   </div>
                   <span className="text-stone-600 text-sm">jhonangelofilms@gmail.com</span>
                </div>
                <div className="flex items-center space-x-4">
                   <div className="w-10 h-10 bg-stone-50 rounded-full flex items-center justify-center text-stone-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                   </div>
                   <span className="text-stone-600 text-sm">+51 900 000 000</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-stone-50 p-10 rounded-sm">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-stone-400">Nombre completo</label>
                  <input 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    type="text" className="w-full bg-white border border-stone-200 p-4 text-sm focus:outline-none focus:border-stone-800 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-stone-400">Fecha del evento</label>
                  <input 
                    required
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    type="date" className="w-full bg-white border border-stone-200 p-4 text-sm focus:outline-none focus:border-stone-800 transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400">WhatsApp</label>
                <input 
                  required
                  value={formData.whatsapp}
                  onChange={e => setFormData({...formData, whatsapp: e.target.value})}
                  type="tel" className="w-full bg-white border border-stone-200 p-4 text-sm focus:outline-none focus:border-stone-800 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400">Cuéntame sobre su boda</label>
                <textarea 
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white border border-stone-200 p-4 text-sm focus:outline-none focus:border-stone-800 transition-colors min-h-[120px]"></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-stone-900 text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-black transition-all">
                Solicitar Cotización Ahora
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-stone-50 border-t border-stone-200 text-center">
        <div className="max-w-6xl mx-auto px-6">
           <div className="text-stone-900 text-3xl font-serif tracking-[0.2em] mb-4">JAT</div>
           <p className="text-[10px] uppercase tracking-[0.2em] text-stone-400">
             © 2024 Jhon Angelo Ticuña | Wedding Filmmaking de Autor en Cusco, Perú.
           </p>
           <div className="flex justify-center space-x-6 mt-8">
              <a href="#" className="text-stone-400 hover:text-stone-900 transition-colors">Instagram</a>
              <a href="#" className="text-stone-400 hover:text-stone-900 transition-colors">TikTok</a>
              <a href="#" className="text-stone-400 hover:text-stone-900 transition-colors">Vimeo</a>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
