import React, { useState } from 'react';
import { Calendar, Clock, Download, Eye, MapPin, Sparkles, Utensils, Users, BookOpen } from 'lucide-react';

interface Activity {
  time: string;
  title: string;
  subtitle?: string;
  category: 'traslado' | 'formacion' | 'comida' | 'social' | 'turismo';
}

interface DaySchedule {
  id: string;
  dayName: string;
  date: string;
  badge: string;
  summary: string;
  activities: Activity[];
}

const SCHEDULE_DATA: DaySchedule[] = [
  {
    id: 'viernes',
    dayName: 'Viernes',
    date: '27 de Noviembre',
    badge: 'Llegada & Bienvenida',
    summary: 'Traslado desde Maracay y Caracas, recorrido inicial y noche de compañerismo.',
    activities: [
      {
        time: '12:00 PM',
        title: 'Salida desde Maracay y Caracas',
        subtitle: 'Puntos de encuentro distritales hacia la Colonia Tovar',
        category: 'traslado',
      },
      {
        time: '3:30 PM',
        title: 'Llegada al Casco Central',
        subtitle: 'Turismo + Actividad de integración',
        category: 'turismo',
      },
      {
        time: '6:00 PM',
        title: 'Llegada al Hotel Klein Dorf',
        subtitle: 'Check-in y asignación de habitaciones',
        category: 'traslado',
      },
      {
        time: '8:00 PM',
        title: 'Cena',
        subtitle: 'Comedor del Hotel Klein Dorf',
        category: 'comida',
      },
      {
        time: '9:00 PM',
        title: 'Compañerismo',
        subtitle: 'Integración nocturna entre clubes del Distrito 4370',
        category: 'social',
      },
    ],
  },
  {
    id: 'sabado',
    dayName: 'Sábado',
    date: '28 de Noviembre',
    badge: 'Jornada Central & Gala',
    summary: 'Bloques formativos e informativos, esparcimiento y Winter Glam Party.',
    activities: [
      {
        time: '7:00 AM',
        title: 'Desayuno',
        subtitle: 'Inicio de la jornada académica',
        category: 'comida',
      },
      {
        time: '8:30 AM – 12:00 PM',
        title: 'Conferencias – Espacio Formativo',
        subtitle: 'Ponencias magistrales y desarrollo de liderazgo',
        category: 'formacion',
      },
      {
        time: '12:30 PM',
        title: 'Almuerzo',
        subtitle: 'Receso de mediodía',
        category: 'comida',
      },
      {
        time: '1:30 PM – 4:30 PM',
        title: 'Conferencias – Espacio Informativo',
        subtitle: 'Actualización distrital, talleres y gestión de clubes',
        category: 'formacion',
      },
      {
        time: '4:30 PM',
        title: 'Esparcimiento',
        subtitle: 'Tiempo de compañerismo rotaractiano',
        category: 'social',
      },
      {
        time: '7:00 PM',
        title: 'Cena',
        subtitle: 'Preparación para la noche temática',
        category: 'comida',
      },
      {
        time: '9:00 PM',
        title: 'Winter Glam Party',
        subtitle: 'Compartir rotaractiano · ¡Prepara tu mejor outfit!',
        category: 'social',
      },
    ],
  },
  {
    id: 'domingo',
    dayName: 'Domingo',
    date: '29 de Noviembre',
    badge: 'Turismo & Cierre',
    summary: 'Día de relajación, paseo turístico por la Colonia Tovar y retorno.',
    activities: [
      {
        time: '7:00 AM',
        title: 'Desayuno',
        subtitle: 'Último día en la montaña',
        category: 'comida',
      },
      {
        time: '8:30 AM',
        title: 'Paseo Turístico',
        subtitle: 'Recorrido de relajación y fotos grupales',
        category: 'turismo',
      },
      {
        time: '12:00 PM',
        title: 'Almuerzo de Despedida',
        subtitle: 'Cierre oficial del Seminario Distrital 2026',
        category: 'comida',
      },
      {
        time: '2:00 PM',
        title: 'Salida hacia Maracay y Caracas',
        subtitle: 'Retorno de las delegaciones a casa',
        category: 'traslado',
      },
    ],
  },
];

const getCategoryBadge = (category: Activity['category']) => {
  switch (category) {
    case 'formacion':
      return {
        label: 'Académico',
        classes: 'bg-[#0284C7]/10 text-[#0284C7] border-[#0284C7]/20',
        icon: BookOpen,
      };
    case 'social':
      return {
        label: 'Compañerismo',
        classes: 'bg-[#D91B5C]/10 text-[#D91B5C] border-[#D91B5C]/20',
        icon: Sparkles,
      };
    case 'turismo':
      return {
        label: 'Turismo',
        classes: 'bg-[#00875A]/10 text-[#00875A] border-[#00875A]/20',
        icon: MapPin,
      };
    case 'comida':
      return {
        label: 'Alimentación',
        classes: 'bg-[#F5A623]/15 text-[#B45309] border-[#F5A623]/30',
        icon: Utensils,
      };
    case 'traslado':
    default:
      return {
        label: 'Logística',
        classes: 'bg-[#1B365D]/10 text-[#1B365D] border-[#1B365D]/20',
        icon: Users,
      };
  }
};

export const ScheduleSection: React.FC = () => {
  const [selectedDayId, setSelectedDayId] = useState<string>('viernes');

  const activeDay = SCHEDULE_DATA.find((d) => d.id === selectedDayId) || SCHEDULE_DATA[0];

  return (
    <section id="cronograma" className="py-20 sm:py-28 bg-[#F8FAFC] border-t border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1B365D]/8 text-[#1B365D] font-bold text-xs uppercase tracking-wider mb-4">
            <Calendar className="w-3.5 h-3.5 text-[#00875A]" />
            <span>AGENDA ACADÉMICA & PROTOCOLAR</span>
          </div>
          <h2 className="font-['Open_Sans'] font-extrabold text-3xl sm:text-4xl text-[#1B365D] tracking-tight mb-4">
            Cronograma del Seminario 2026
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mb-6">
            Tres días estructurados para maximizar el aprendizaje, el intercambio de experiencias y el networking rotario.
          </p>

          {/* Botones de descarga y vista previa del PDF */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="/cronograma.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#1B365D] border border-slate-200 font-bold text-xs sm:text-sm transition-colors shadow-xs"
            >
              <Eye className="w-4 h-4 text-[#0284C7]" />
              <span>Ver Cronograma PDF</span>
            </a>
            <a
              href="/cronograma.pdf"
              download="Cronograma-Seminario-Distrital-2026.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B365D] hover:bg-[#1B365D]/90 text-white font-bold text-xs sm:text-sm transition-colors shadow-xs"
            >
              <Download className="w-4 h-4" />
              <span>Descargar Agenda</span>
            </a>
          </div>
        </div>

        {/* Selector de días */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mb-8">
          {SCHEDULE_DATA.map((day) => {
            const isSelected = day.id === selectedDayId;
            return (
              <button
                key={day.id}
                onClick={() => setSelectedDayId(day.id)}
                className={`px-5 py-3.5 rounded-2xl text-left transition-all border cursor-pointer min-w-[140px] sm:min-w-[180px] ${
                  isSelected
                    ? 'bg-[#1B365D] text-white border-[#1B365D] shadow-lg shadow-[#1B365D]/15 scale-[1.02]'
                    : 'bg-white text-[#1B365D] border-slate-200/90 hover:border-[#0284C7]/40 hover:bg-slate-50'
                }`}
              >
                <div className="font-['Open_Sans'] font-extrabold text-base sm:text-lg leading-tight">
                  {day.dayName}
                </div>
                <div
                  className={`text-xs font-medium mt-0.5 ${
                    isSelected ? 'text-sky-200' : 'text-slate-500'
                  }`}
                >
                  {day.date}
                </div>
              </button>
            );
          })}
        </div>

        {/* Tarjeta principal de actividades del día seleccionado */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-100 gap-3">
            <div>
              <h3 className="font-['Open_Sans'] font-extrabold text-xl sm:text-2xl text-[#1B365D]">
                {activeDay.dayName} · {activeDay.date}
              </h3>
              <p className="text-slate-500 text-sm mt-1">{activeDay.summary}</p>
            </div>
            <span className="inline-flex items-center self-start sm:self-center px-3.5 py-1.5 rounded-full bg-[#00875A]/10 text-[#00875A] font-bold text-xs uppercase tracking-wider shrink-0">
              {activeDay.badge}
            </span>
          </div>

          {/* Lista de bloques horarios */}
          <div className="space-y-3.5">
            {activeDay.activities.map((item, idx) => {
              const badge = getCategoryBadge(item.category);
              const IconComponent = badge.icon;

              return (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#F8FAFC] hover:bg-slate-100/70 border border-slate-200/70 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                    <div className="inline-flex items-center gap-2 text-[#1B365D] font-bold text-xs sm:text-sm bg-white px-3 py-1.5 rounded-xl border border-slate-200/80 shrink-0 w-fit">
                      <Clock className="w-3.5 h-3.5 text-[#0284C7]" />
                      <span>{item.time}</span>
                    </div>

                    <div>
                      <h4 className="font-['Open_Sans'] font-bold text-base text-[#1B365D]">
                        {item.title}
                      </h4>
                      {item.subtitle && (
                        <p className="text-slate-600 text-xs sm:text-sm mt-0.5">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-bold text-xs w-fit shrink-0 ${badge.classes}`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{badge.label}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ScheduleSection;
