"use client";

import React, { useEffect, useState, useRef } from 'react';
import { 
  Mail, Phone, MapPin, Car, Award, ChevronRight, Zap, 
  CheckCircle2, TrendingUp, ShieldCheck, Microscope, 
  PieChart, Download, MousePointer2, FlaskConical, Binary, Activity
} from 'lucide-react';

// Componente para las tarjetas de metodología con detección de scroll
const StepCard = ({ item }: { item: { step: string, title: string, desc: string } }) => {
  const [isActive, setIsActive] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting);
      },
      {
        threshold: 0.6,
        rootMargin: "-10% 0px -10% 0px" 
      }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`p-10 rounded-[2.5rem] shadow-sm border transition-all duration-700 group
        ${isActive 
          ? 'bg-slate-900 border-emerald-500 shadow-2xl scale-105 md:scale-100' 
          : 'bg-white border-slate-100 md:hover:shadow-2xl md:hover:-translate-y-2'
        }`}
    >
      <span className={`text-6xl font-black transition-colors duration-500 
        ${isActive ? 'text-emerald-500' : 'text-slate-100 group-hover:text-emerald-500'}
      `}>
        {item.step}
      </span>
      <h3 className={`text-xl font-black mt-6 mb-4 tracking-tight transition-colors 
        ${isActive ? 'text-white' : 'text-slate-900'}
      `}>
        {item.title}
      </h3>
      <p className={`text-sm leading-relaxed font-medium transition-colors 
        ${isActive ? 'text-emerald-100/70' : 'text-slate-500'}
      `}>
        {item.desc}
      </p>
    </div>
  );
};

export default function PortfolioDaniela() {
  const metodologias = [
    { step: "01", title: "AUDITORÍA", desc: "Evaluación exhaustiva de KPIs y detección de cuellos de botella en granjas de ciclo completo." },
    { step: "02", title: "SANIDAD", desc: "Blindaje de bioseguridad, planes preventivos y protocolos de inmunocastración." },
    { step: "03", title: "NUTRICIÓN", desc: "Planeación de alimentación por fases para maximizar la conversión cárnica." },
    { step: "04", title: "GENÉTICA", desc: "Extracción, análisis y procesamiento de semen de alta calidad." }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* HERO SECTION */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="/puercovideo.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/80 to-slate-900 z-10" />
        </div>

        <div className="relative z-20 px-6 max-w-5xl w-full text-center space-y-8">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-emerald-500 rounded-full blur-3xl opacity-30 animate-pulse" />
            <div className="relative rounded-[2.5rem] overflow-hidden border-2 border-white/20 shadow-2xl w-32 h-32 md:w-48 md:h-48 transform hover:rotate-3 transition-transform duration-500">
              <img src="/d.jpeg" alt="Daniela Florez" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter italic">
              DANIELA <span className="text-emerald-400">FLOREZ</span>
            </h1>
            <p className="text-xl md:text-3xl text-emerald-50/80 font-light tracking-[0.2em] uppercase">
              Zootecnista · Experta en Ciclo Completo
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <span className="flex items-center gap-3 bg-white/10 backdrop-blur-xl px-6 py-3 rounded-2xl text-white border border-white/10 text-sm font-bold">
              <Car size={18} className="text-emerald-400" /> MOVILIDAD NACIONAL
            </span>
            <span className="flex items-center gap-3 bg-white/10 backdrop-blur-xl px-6 py-3 rounded-2xl text-white border border-white/10 text-sm font-bold">
              <Microscope size={18} className="text-emerald-400" /> LABORATORIO SEMINAL
            </span>
          </div>
        </div>
      </header>

      {/* MÉTRICAS */}
      <section className="bg-slate-900 py-24 relative z-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { icon: <TrendingUp size={32} />, val: "+Eficiencia", lab: "Conversión Alimenticia" },
            { icon: <Binary size={32} />, val: "Análisis", lab: "Estadística de Parámetros" },
            { icon: <PieChart size={32} />, val: "-Costos", lab: "Optimización Operativa" },
            { icon: <Activity size={32} />, val: "Ciclo", lab: "Gestión Integral" }
          ].map((stat, i) => (
            <div key={i} className="group cursor-default text-center">
              <div className="mb-4 text-emerald-400 group-hover:scale-110 transition-transform flex justify-center italic">
                {stat.icon}
              </div>
              <h4 className="text-4xl font-black text-white mb-1 tracking-tighter">{stat.val}</h4>
              <p className="text-emerald-500/50 text-[10px] uppercase tracking-[0.3em] font-bold">{stat.lab}</p>
            </div>
          ))}
        </div>
      </section>

      <main className="max-w-6xl mx-auto py-32 px-6 space-y-40 bg-white relative z-30">
        
        {/* EXPERIENCIA PROFESIONAL */}
        <section className="relative">
          <div className="flex flex-col md:flex-row gap-16 lg:gap-24">
            <div className="md:w-1/3">
              <div className="md:sticky md:top-32 h-fit space-y-6">
                <h2 className="text-6xl font-black tracking-tighter leading-none italic text-center md:text-left">
                  EXPERIENCIA<br/>
                  <span className="text-emerald-500 underline decoration-4 underline-offset-8">PRO</span>
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed text-center md:text-left">
                  Especialista en granjas de **ciclo completo**, gestionando desde la genética seminal hasta el producto final.
                </p>
              </div>
            </div>
            
            <div className="md:w-2/3 space-y-24">
              <div className="group relative pl-12 border-l-4 border-emerald-500 py-2">
                <div className="absolute -left-[14px] top-4 w-6 h-6 bg-white border-4 border-emerald-500 rounded-full group-hover:bg-emerald-500 transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]" />
                <div className="space-y-4">
                  <h3 className="text-4xl font-black tracking-tight text-slate-900 group-hover:text-emerald-600 transition-colors">Administración Técnica</h3>
                  <p className="text-emerald-600 font-bold uppercase tracking-widest text-sm bg-emerald-50 w-fit px-3 py-1 rounded-md">Granja Santana (Ciclo Completo) | 2024 - Actual</p>
                  <ul className="text-slate-600 text-xl leading-relaxed font-light space-y-2">
                    <li>• Procesamiento y extracción de semen en laboratorio propio.</li>
                    <li>• Aplicación de protocolos de <strong>inmunocastración</strong> para calidad superior.</li>
                    <li>• Análisis estadístico avanzado de parámetros productivos.</li>
                    <li>• Planeación nutricional estratégica por fases.</li>
                  </ul>
                </div>
              </div>

              <div className="group relative pl-12 border-l-4 border-slate-100 hover:border-emerald-200 transition-all py-2">
                <div className="absolute -left-[10px] top-4 w-4 h-4 bg-white border-2 border-slate-300 rounded-full group-hover:border-emerald-400" />
                <h3 className="text-2xl font-bold text-slate-400 group-hover:text-slate-900 transition-colors italic">Práctica Asistencial Porcinos</h3>
                <p className="text-slate-400 font-bold mb-4 uppercase text-xs tracking-widest">Granja Botana</p>
                <p className="text-slate-400 italic font-light leading-relaxed">Asistencia técnica en reproducción y sanidad preventiva.</p>
              </div>
            </div>
          </div>
        </section>

        {/* METODOLOGÍA ACTUALIZADA */}
        <section className="py-24 bg-slate-50 -mx-6 px-6 rounded-[4rem] relative z-20 shadow-inner">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-black tracking-tighter mb-16 text-center italic uppercase">Gestión de Precisión</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {metodologias.map((item) => (
                <StepCard key={item.step} item={item} />
              ))}
            </div>
          </div>
        </section>

        {/* ... (Resto del componente: Descarga de CV, Contacto Final y Footer se mantienen igual) ... */}
        
        {/* DESCARGA DE CV */}
        <section className="flex flex-col items-center space-y-8 py-10">
          <div className="flex items-center gap-2 text-slate-400">
            <MousePointer2 size={16} className="animate-bounce" />
            <span className="text-xs font-black uppercase tracking-widest italic text-center">Expediente Profesional</span>
          </div>
          <a 
            href="/Daniela_Florez_Zootecnista.pdf" 
            download
            className="group flex flex-col md:flex-row items-center gap-6 bg-slate-900 text-white px-10 py-6 rounded-3xl hover:bg-emerald-600 transition-all shadow-2xl hover:scale-105"
          >
            <div className="bg-emerald-500 p-3 rounded-xl group-hover:bg-white group-hover:text-emerald-600 transition-colors">
              <Download size={28} />
            </div>
            <div className="text-center md:text-left">
              <p className="text-[10px] uppercase tracking-[0.3em] text-emerald-400 font-black">Full Curriculum</p>
              <p className="text-xl font-bold uppercase">Descargar Hoja de Vida (PDF)</p>
            </div>
          </a>
        </section>

        {/* CONTACTO FINAL */}
        <section className="relative rounded-[4rem] overflow-hidden bg-slate-900 p-16 md:p-32 text-center shadow-2xl z-40">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-lime-500/20 blur-[100px] rounded-full" />
          <h2 className="relative z-10 text-5xl md:text-7xl font-black text-white mb-12 tracking-tighter">
            ¿LISTOS PARA <br/><span className="text-emerald-400 italic uppercase">Crecer?</span>
          </h2>
          <div className="relative z-10 flex flex-col md:flex-row justify-center gap-6">
            <a href="https://wa.me/573005189068" className="bg-emerald-500 text-slate-900 px-12 py-5 rounded-2xl font-black text-lg hover:scale-110 transition-transform">WHATSAPP</a>
            <a href="mailto:danielaflorez159@gmail.com" className="bg-white text-slate-900 px-12 py-5 rounded-2xl font-black text-lg hover:scale-110 transition-transform">EMAIL</a>
          </div>
        </section>

      </main>

      <footer className="py-20 text-center border-t border-slate-50 relative z-30 bg-white">
        <p className="text-slate-400 font-bold text-[10px] tracking-[0.5em] uppercase italic">
          Daniela Florez · Zootecnia de Precisión · 2026
        </p>
      </footer>
    </div>
  );
}