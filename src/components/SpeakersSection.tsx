import React, { useState } from 'react';
import { 
  Mic, 
  Bookmark, 
  Sparkles, 
  X, 
  Linkedin, 
  Instagram, 
  Mail, 
  User, 
  CalendarCheck,
  ArrowUpRight
} from 'lucide-react';
import { Speaker } from '../types';

const REAL_SPEAKERS_DATA: Speaker[] = [
  {
    id: 'johnatan-teran',
    name: 'Johnatan Terán',
    role: 'Facilitador de Aprendizaje & Especialista en Formación de Equipos',
    organization: 'Rotary Caracas · LinkPeople',
    tag: 'Liderazgo & Equipos',
    color: '#0284C7',
    topic: 'Formación de Equipos de Alto Impacto y Liderazgo Aplicado',
    bio: 'Economista, socio activo de Rotary Caracas, Founder de LinkPeople y Co-founder de Intervend. Especialista en facilitación de aprendizaje experiencial y desarrollo estratégico de equipos.',
    photoUrl: '/ponente-johnatan.jpg',
    socials: {
      instagram: 'https://www.instagram.com/johnatanteran/',
    },
  },
  {
    id: 'katty-kanzler',
    name: 'Katty Kanzler Tehn',
    role: 'Creadora Digital & Embajadora Cultural',
    organization: 'Colonia Tovar · @kattykanzler',
    tag: 'Cultura & Identidad',
    color: '#D91B5C',
    topic: 'Identidad, Tradiciones de la Colonia Tovar y Comunicación Creativa',
    bio: 'Creadora de contenido digital dedicada a difundir la historia, cultura y tradiciones de la Colonia Tovar, celebrando la identidad venezolana a través de la música, el humor y la cercanía comunitaria.',
    photoUrl: '/ponente-katty.jpg',
    socials: {
      instagram: 'https://www.instagram.com/kattykanzler/',
    },
  },
  {
    id: 'norys-celis',
    name: 'Norys Celis',
    role: 'Lic. en Terapia Física · Técnico en Rescate y Emergencias',
    organization: 'Instructora de Primeros Auxilios y Atención Prehospitalaria',
    tag: 'Salud & Prevención',
    color: '#00875A',
    topic: 'Primeros Auxilios, Gestión de Riesgos y Respuesta ante Emergencias',
    bio: 'Norys Josefina Celis González es Licenciada en Terapia Física y Técnico en Rescate y Emergencias Prehospitalarias. Cuenta con 30 años de trayectoria en voluntariado prehospitalario y 25 años de experiencia docente desde el ámbito comunitario hasta la educación superior.',
    photoUrl: '/ponente-noris.jpg',
  },
];

interface SpeakersSectionProps {
  speakers?: Speaker[];
}

export const SpeakersSection: React.FC<SpeakersSectionProps> = ({ speakers = REAL_SPEAKERS_DATA }) => {
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);

  const closeModal = () => setSelectedSpeaker(null);

  return (
    <section id="ponentes" className="py-20 sm:py-28 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado oficial con badge */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00875A]/10 text-[#00875A] font-bold text-xs uppercase tracking-wider mb-4">
            <Mic className="w-3.5 h-3.5" />
            <span>EXPOSITORES & FACILITADORES</span>
          </div>
          <h2 className="font-['Open_Sans'] font-extrabold text-3xl sm:text-4xl text-[#1B365D] tracking-tight mb-4">
            Aprende de Líderes Inspiradores
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Paneles de alto impacto y talleres prácticos dirigidos por ponentes con trayectoria en el servicio y desarrollo profesional.
          </p>
        </div>

        {/* Grid de tarjetas interactivas de ponentes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {speakers.map((sp) => (
            <div
              key={sp.id}
              onClick={() => setSelectedSpeaker(sp)}
              className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs hover:shadow-lg hover:border-slate-300/90 transition-all flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Cabecera de la tarjeta: Badge temático + Icono */}
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="text-[11px] font-bold px-3 py-1 rounded-full text-white uppercase tracking-wider shadow-xs"
                    style={{ backgroundColor: sp.color }}
                  >
                    {sp.tag}
                  </span>
                  <Bookmark className="w-5 h-5 text-slate-400 group-hover:text-[#1B365D] transition-colors" />
                </div>

                {/* Avatar + Nombre y Organización */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-white shadow-sm shrink-0 bg-slate-200">
                    {sp.photoUrl ? (
                      <img
                        src={sp.photoUrl}
                        alt={sp.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-500">
                        <User className="w-8 h-8" />
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="font-['Open_Sans'] font-extrabold text-xl text-[#1B365D] leading-tight group-hover:text-[#0284C7] transition-colors">
                      {sp.name}
                    </h3>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1 leading-snug">
                      {sp.organization || sp.role}
                    </p>
                  </div>
                </div>

                {/* Contenedor Eje Temático */}
                <div className="p-4 rounded-xl bg-white border border-slate-200/70 mb-4">
                  <span className="text-[11px] font-bold text-[#1B365D] block mb-1">
                    Eje Temático:
                  </span>
                  <p className="text-sm text-slate-700 font-medium leading-relaxed">
                    {sp.topic}
                  </p>
                </div>
              </div>

              {/* Pie de la tarjeta */}
              <div>
                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-2 truncate">
                    <Sparkles className="w-4 h-4 text-[#F5A623] shrink-0" />
                    <span className="truncate">Ver perfil y trayectoria</span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-bold text-[#1B365D] group-hover:translate-x-0.5 transition-transform shrink-0">
                    Detalles
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* MODAL EMERGENTE CENTRAL AL HACER CLIC EN UN PONENTE */}
      {selectedSpeaker && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón de Cierre Claro */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100 transition-colors focus:outline-none cursor-pointer"
              aria-label="Cerrar modal de ponente"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start pt-2">
              
              {/* LADO IZQUIERDO: FOTO GRANDE DEL PONENTE */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center shadow-sm overflow-hidden">
                  {selectedSpeaker.photoUrl ? (
                    <img 
                      src={selectedSpeaker.photoUrl} 
                      alt={selectedSpeaker.name} 
                      width={208}
                      height={208}
                      className="w-full h-full object-cover object-top aspect-square"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-4 text-center">
                      <div className="w-20 h-20 rounded-full bg-slate-300/80 flex items-center justify-center text-slate-500 mb-2 shadow-xs">
                        <User className="w-10 h-10 text-slate-600" />
                      </div>
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Foto del Ponente
                      </span>
                    </div>
                  )}

                  {/* Badge de color temático en la esquina de la foto */}
                  <div 
                    className="absolute top-2.5 right-2.5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-xs"
                    style={{ backgroundColor: selectedSpeaker.color }}
                  />
                </div>

                {/* Redes Sociales en el lado izquierdo */}
                {selectedSpeaker.socials && (
                  <div className="flex items-center gap-3 mt-4">
                    {selectedSpeaker.socials.linkedin && (
                      <a
                        href={selectedSpeaker.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-full bg-slate-100 hover:bg-[#0077B5] hover:text-white text-slate-600 transition-colors shadow-xs"
                        title="LinkedIn del Ponente"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {selectedSpeaker.socials.instagram && (
                      <a
                        href={selectedSpeaker.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-[#E1306C] hover:text-white text-slate-700 font-bold text-xs transition-colors shadow-xs"
                        title="Instagram del Ponente"
                        aria-label="Instagram"
                      >
                        <Instagram className="w-4 h-4" />
                        <span>Instagram</span>
                      </a>
                    )}
                    {selectedSpeaker.socials.email && (
                      <a
                        href={`mailto:${selectedSpeaker.socials.email}`}
                        className="p-2.5 rounded-full bg-slate-100 hover:bg-[#1B365D] hover:text-white text-slate-600 transition-colors shadow-xs"
                        title="Correo institucional"
                        aria-label="Correo"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* LADO DERECHO: DATOS, TEMA, BIOGRAFÍA Y DETALLES */}
              <div className="md:col-span-7 flex flex-col">
                
                {/* Badge de Categoría */}
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="text-[11px] font-bold px-3 py-1 rounded-full text-white uppercase tracking-wider"
                    style={{ backgroundColor: selectedSpeaker.color }}
                  >
                    {selectedSpeaker.tag}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Seminario Distrital 2026
                  </span>
                </div>

                {/* Nombre del Ponente */}
                <h3 className="font-['Open_Sans'] font-extrabold text-2xl sm:text-3xl text-[#1B365D] leading-tight mb-1">
                  {selectedSpeaker.name}
                </h3>

                {/* Rol / Organización */}
                <p className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
                  {selectedSpeaker.organization} • {selectedSpeaker.role}
                </p>

                {/* Caja de Conferencia / Tema */}
                <div 
                  className="p-4 rounded-xl mb-4 border"
                  style={{ 
                    backgroundColor: `${selectedSpeaker.color}10`,
                    borderColor: `${selectedSpeaker.color}35`
                  }}
                >
                  <span className="text-xs font-bold uppercase tracking-wider block mb-1" style={{ color: selectedSpeaker.color }}>
                    Tema de su Conferencia / Taller:
                  </span>
                  <h4 className="font-bold text-sm sm:text-base text-[#1B365D]">
                    {selectedSpeaker.topic}
                  </h4>
                </div>

                {/* Biografía y Trayectoria Profesional */}
                <div className="mb-6">
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1.5">
                    Biografía & Trayectoria:
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
                    {selectedSpeaker.bio}
                  </p>
                </div>

                {/* Botón de acción inferior */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#cronograma"
                    onClick={closeModal}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1B365D] hover:bg-[#0B2545] text-white font-bold text-xs sm:text-sm transition-colors shadow-sm"
                  >
                    <CalendarCheck className="w-4 h-4 text-[#F5A623]" />
                    <span>Ver Horario en Cronograma</span>
                  </a>

                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    Cerrar
                  </button>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SpeakersSection;
