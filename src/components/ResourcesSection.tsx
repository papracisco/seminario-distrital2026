import React from 'react';
import { Compass, Lock, Backpack, Download, Eye, FileText, MapPin, ShieldCheck } from 'lucide-react';

export const ResourcesSection: React.FC = () => {
  return (
    <section id="recursos" className="py-20 sm:py-28 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0284C7]/10 text-[#0284C7] font-bold text-xs uppercase tracking-wider mb-4">
            <Compass className="w-3.5 h-3.5" />
            <span>GUÍA DEL PARTICIPANTE</span>
          </div>
          <h2 className="font-['Open_Sans'] font-extrabold text-3xl sm:text-4xl text-[#1B365D] tracking-tight mb-4">
            Recursos y Consejos de Viaje
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Todo lo que necesitas tener en cuenta para disfrutar al máximo tu estadía en la Colonia Tovar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Tarjeta 1: Guía de Equipaje (HABILITADA) */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#0284C7] via-[#D91B5C] to-[#F5A623]" />
            
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center">
                  <Backpack className="w-6 h-6" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-bold text-xs">
                  <FileText className="w-3.5 h-3.5" />
                  PDF Disponible
                </span>
              </div>

              <h3 className="font-['Open_Sans'] font-extrabold text-xl text-[#1B365D] mb-2.5">
                Guía de Equipaje Oficial
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                El checklist definitivo para el clima de montaña: ropa de abrigo, documentos, electrónicos, cuidado personal y artículos esenciales para el Seminario.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-4 border-t border-slate-200/70">
              <a
                href="/guia-equipaje.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#1B365D] border border-slate-200 font-bold text-xs sm:text-sm transition-colors"
              >
                <Eye className="w-4 h-4 text-[#0284C7]" />
                <span>Ver Guía</span>
              </a>
              <a
                href="/guia-equipaje.pdf"
                download="Guia-Equipaje-Seminario-Distrital-2026.pdf"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B365D] hover:bg-[#1B365D]/90 text-white font-bold text-xs sm:text-sm transition-colors shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>Descargar</span>
              </a>
            </div>
          </div>

          {/* Tarjeta 2: Traslados y Rutas (PRÓXIMAMENTE) */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between relative overflow-hidden">
            <div className="opacity-55 select-none">
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-slate-200/70 text-slate-500 flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/70 text-slate-600 font-bold text-xs">
                  <Lock className="w-3 h-3" />
                  Próximamente
                </span>
              </div>
              <h3 className="font-['Open_Sans'] font-extrabold text-xl text-[#1B365D] mb-2.5">
                Rutas, Accesos y Traslados
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Indicaciones de llegada desde Maracay y Caracas, puntos de encuentro distritales y logística de transporte para delegaciones.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200/70">
              <div className="w-full py-2.5 px-4 rounded-xl bg-slate-100 text-slate-400 font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-2 select-none">
                <Lock className="w-3.5 h-3.5" />
                <span>Disponible muy pronto</span>
              </div>
            </div>
          </div>

          {/* Tarjeta 3: Normativas Distritales (PRÓXIMAMENTE) */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between relative overflow-hidden">
            <div className="opacity-55 select-none">
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-slate-200/70 text-slate-500 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/70 text-slate-600 font-bold text-xs">
                  <Lock className="w-3 h-3" />
                  Próximamente
                </span>
              </div>
              <h3 className="font-['Open_Sans'] font-extrabold text-xl text-[#1B365D] mb-2.5">
                Normativas y Convivencia
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Reglamento interno del evento, horarios de actividades, protocolos de seguridad y pautas de participación en la sede.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200/70">
              <div className="w-full py-2.5 px-4 rounded-xl bg-slate-100 text-slate-400 font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-2 select-none">
                <Lock className="w-3.5 h-3.5" />
                <span>Disponible muy pronto</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ResourcesSection;
