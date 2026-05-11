import React, { useState, useMemo } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ptBR } from "date-fns/locale";
import { DateRange, DayProps, useDayRender } from "react-day-picker";
import { 
  format, 
  parseISO, 
  isSameDay, 
  startOfDay, 
  addDays, 
  isAfter, 
  isBefore,
} from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MessageSquare, 
  MapPin,
  Search
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import gallerySaoJoao from "@/assets/gallery-sao-joao.jpg";
import galleryGaranhuns from "@/assets/gallery-garanhuns.jpg";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Itinerary {
  id: number;
  titulo: string;
  inicio: string;
  fim: string;
  duracao: number;
  slug: string;
  imagem?: string;
  local?: string;
}

const itineraries: Itinerary[] = [
  {
    "id": 1,
    "titulo": "São João na Paraíba Ano VII",
    "inicio": "2026-06-20",
    "fim": "2026-06-24",
    "duracao": 5,
    "slug": "sao-joao-paraiba",
    "imagem": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800",
    "local": "Campina Grande, PB"
  },
  {
    "id": 2,
    "titulo": "Festival de Inverno de Garanhuns + Castelos de Pesqueira",
    "inicio": "2026-07-18",
    "fim": "2026-07-19",
    "duracao": 2,
    "slug": "festival-garanhuns",
    "imagem": "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&q=80&w=800",
    "local": "Garanhuns, PE"
  },
  {
    "id": 3,
    "titulo": "Triunfo",
    "inicio": "2026-08-28",
    "fim": "2026-08-30",
    "duracao": 3,
    "slug": "triunfo",
    "imagem": "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800",
    "local": "Triunfo, PE"
  },
  {
    "id": 4,
    "titulo": "Areia, Campina Grande, Cabaceiras e Boqueirão",
    "inicio": "2026-09-05",
    "fim": "2026-09-07",
    "duracao": 3,
    "slug": "areia-campina",
    "imagem": "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=800",
    "local": "Paraíba"
  },
  {
    "id": 5,
    "titulo": "Bate e volta: Sairé + Camocim de São Félix",
    "inicio": "2026-09-19",
    "fim": "2026-09-19",
    "duracao": 1,
    "slug": "saire-camocim",
    "imagem": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
    "local": "Sairé, PE"
  },
  {
    "id": 6,
    "titulo": "Taquaritinga do Norte",
    "inicio": "2026-10-16",
    "fim": "2026-10-18",
    "duracao": 3,
    "slug": "taquaritinga",
    "imagem": "https://images.unsplash.com/photo-1516528387618-afa90b13e000?auto=format&fit=crop&q=80&w=800",
    "local": "Taquaritinga, PE"
  },
  {
    "id": 7,
    "titulo": "Foz do Iguaçu (Aéreo)",
    "inicio": "2026-11-03",
    "fim": "2026-11-07",
    "duracao": 5,
    "slug": "foz-do-iguacu",
    "imagem": "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800",
    "local": "Foz do Iguaçu, PR"
  },
  {
    "id": 8,
    "titulo": "São Miguel do Gostoso + Litoral",
    "inicio": "2026-11-13",
    "fim": "2026-11-15",
    "duracao": 3,
    "slug": "sao-miguel",
    "imagem": "https://images.unsplash.com/photo-1605722243979-fe0be8158232?auto=format&fit=crop&q=80&w=800",
    "local": "São Miguel do Gostoso, RN"
  },
  {
    "id": 9,
    "titulo": "Encantos do Natal de Garanhuns",
    "inicio": "2026-12-12",
    "fim": "2026-12-13",
    "duracao": 2,
    "slug": "natal-garanhuns",
    "imagem": "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&q=80&w=800",
    "local": "Garanhuns, PE"
  },
  {
    "id": 10,
    "titulo": "Natal Serrano em Taquaritinga",
    "inicio": "2026-12-25",
    "fim": "2026-12-27",
    "duracao": 3,
    "slug": "natal-serrano",
    "imagem": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    "local": "Taquaritinga, PE"
  },
  {
    "id": 11,
    "titulo": "Réveillon Paradise (RN)",
    "inicio": "2026-12-31",
    "fim": "2027-01-03",
    "duracao": 4,
    "slug": "reveillon-paradise",
    "imagem": "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
    "local": "Rio Grande do Norte"
  },
  {
    "id": 12,
    "titulo": "Férias de Janeiro (PI + Petrolina)",
    "inicio": "2027-01-08",
    "fim": "2027-01-14",
    "duracao": 7,
    "slug": "ferias-janeiro",
    "imagem": "https://images.unsplash.com/photo-1598439210625-5067c578f3f6?auto=format&fit=crop&q=80&w=800",
    "local": "Piauí e Petrolina"
  },
  {
    "id": 13,
    "titulo": "Carnaval 2027 – Litoral de Alagoas",
    "inicio": "2027-02-06",
    "fim": "2027-02-09",
    "duracao": 4,
    "slug": "carnaval-alagoas",
    "imagem": "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80&w=800",
    "local": "Alagoas"
  },
  {
    "id": 14,
    "titulo": "Semana Santa 2027 – Xingó e região",
    "inicio": "2027-03-26",
    "fim": "2027-03-28",
    "duracao": 3,
    "slug": "semana-santa-xingo",
    "imagem": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
    "local": "Xingó, AL/SE"
  }
];

interface ItineraryCalendarProps {
  limit?: number;
  showAllByDefault?: boolean;
}

export const ItineraryCalendar = ({ limit, showAllByDefault = false }: ItineraryCalendarProps) => {
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [durationFilter, setDurationFilter] = useState<string>("all");
  const [month, setMonth] = useState<Date>(new Date(2026, 5)); // Inicia em Junho de 2026

  // Datas que possuem eventos para destaque no calendário
  const eventDays = useMemo(() => {
    const days: Date[] = [];
    itineraries.forEach(item => {
      const start = parseISO(item.inicio);
      const end = parseISO(item.fim);
      let current = start;
      while (isBefore(current, end) || isSameDay(current, end)) {
        days.push(new Date(current));
        current = addDays(current, 1);
      }
    });
    return days;
  }, []);

  const filteredItineraries = useMemo(() => {
    return itineraries.filter(item => {
      const start = parseISO(item.inicio);
      const end = parseISO(item.fim);
      
      // Filtro por data/período
      if (dateRange?.from) {
        const rangeFrom = startOfDay(dateRange.from);
        const rangeTo = dateRange.to ? startOfDay(dateRange.to) : rangeFrom;
        
        const overlaps = (
          (isAfter(start, rangeFrom) || isSameDay(start, rangeFrom)) && 
          (isBefore(start, rangeTo) || isSameDay(start, rangeTo))
        ) || (
          (isAfter(end, rangeFrom) || isSameDay(end, rangeFrom)) && 
          (isBefore(end, rangeTo) || isSameDay(end, rangeTo))
        ) || (
          isBefore(start, rangeFrom) && isAfter(end, rangeTo)
        );
        if (!overlaps) return false;
      }

      // Filtro por duração
      if (durationFilter !== "all") {
        const days = parseInt(durationFilter);
        if (days === 5) {
          if (item.duracao < 4) return false;
        } else if (days === 3) {
          if (item.duracao < 2 || item.duracao > 3) return false;
        } else if (item.duracao !== days) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => parseISO(a.inicio).getTime() - parseISO(b.inicio).getTime());
  }, [dateRange, durationFilter]);

  const displayedItineraries = useMemo(() => {
    if (limit && !dateRange?.from && durationFilter === "all") {
      return filteredItineraries.slice(0, limit);
    }
    return filteredItineraries;
  }, [filteredItineraries, limit, dateRange, durationFilter]);

  const handleResetFilters = () => {
    setDateRange(undefined);
    setDurationFilter("all");
  };

  const CustomDay = (props: any) => {
    const { date, displayMonth } = props;
    const dayRender = useDayRender(date, displayMonth, props);
    
    if (dayRender.isHidden) return null;

    const itineraryOnDay = itineraries.find(item => {
      const start = parseISO(item.inicio);
      const end = parseISO(item.fim);
      return (isAfter(date, start) || isSameDay(date, start)) && 
             (isBefore(date, end) || isSameDay(date, end));
    });

    const dayElement = (
      <button
        {...dayRender.buttonProps}
        className={cn(
          dayRender.buttonProps.className,
          itineraryOnDay && "relative font-bold text-paradise-blue"
        )}
      >
        {date.getDate()}
      </button>
    );

    if (itineraryOnDay) {
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center justify-center w-full h-full relative">
                {/* Visual indicator of itinerary */}
                <div className="absolute inset-1 bg-paradise-orange/10 rounded-full" />
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-paradise-orange rounded-full" />
                {dayElement}
              </div>
            </TooltipTrigger>
            <TooltipContent className="bg-white border-slate-100 text-slate-900 font-medium z-[100]">
              <p>{itineraryOnDay.titulo}</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Disponível para reserva</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }

    return dayElement;
  };

  return (
    <section id="calendar" className="py-24 bg-paradise-blue relative overflow-hidden text-white">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-paradise-blue rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-paradise-orange rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-4 py-1.5 bg-white/10 text-white border border-white/20 text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
            Planeje sua Viagem
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-6 tracking-tight leading-tight">
            Calendário de <span className="text-paradise-orange-light">Roteiros 2026/27</span>
          </h2>
          <p className="text-blue-50 max-w-2xl mx-auto text-lg">
            Descubra as melhores experiências em cada temporada. Selecione uma data e embarque no paraíso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Calendar & Filters */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-none shadow-2xl bg-white/95 backdrop-blur-sm overflow-hidden rounded-[2rem] text-slate-900">
              <CardContent className="p-6">
                <div className="flex flex-col space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                      <CalendarIcon className="w-5 h-5 text-paradise-blue" />
                      Selecione uma Data
                    </h3>
                    {(dateRange?.from || durationFilter !== "all") && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleResetFilters}
                        className="text-xs text-slate-400 hover:text-paradise-blue transition-colors"
                      >
                        Limpar Filtros
                      </Button>
                    )}
                  </div>

                  <div className="flex justify-center bg-slate-50/50 rounded-2xl p-2 border border-slate-100">
                    <Calendar
                      mode="range"
                      selected={dateRange}
                      onSelect={setDateRange}
                      month={month}
                      onMonthChange={setMonth}
                      locale={ptBR}
                      className="rounded-xl"
                      disabled={{ before: new Date() }}
                      modifiers={{
                        event: eventDays,
                      }}
                      modifiersClassNames={{
                        event: "relative before:absolute before:inset-1 before:bg-paradise-orange/10 before:rounded-full after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-paradise-orange after:rounded-full font-bold text-paradise-blue"
                      }}
                      classNames={{
                        day_selected: "bg-paradise-blue text-white hover:bg-paradise-blue hover:text-white focus:bg-paradise-blue focus:text-white !rounded-full transition-all duration-300 transform scale-110 shadow-lg shadow-paradise-blue/30",
                        day_range_middle: "bg-paradise-blue/10 text-paradise-blue !rounded-none",
                        day_today: "border-2 border-paradise-blue/30 text-paradise-blue font-black",
                        day_disabled: "text-slate-300 opacity-40 cursor-not-allowed",
                        day_range_start: "rounded-l-full",
                        day_range_end: "rounded-r-full",
                      }}
                      components={{
                        Day: CustomDay
                      }}
                    />
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        Duração da Viagem
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { label: "Todas", value: "all" },
                          { label: "1 dia", value: "1" },
                          { label: "2-3 dias", value: "3" },
                          { label: "4+ dias", value: "5" },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => setDurationFilter(opt.value)}
                            className={cn(
                              "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border",
                              durationFilter === opt.value
                                ? "bg-paradise-blue text-white border-paradise-blue shadow-md shadow-paradise-blue/20"
                                : "bg-white text-slate-600 border-slate-200 hover:border-paradise-blue/30"
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-gradient-to-br from-paradise-orange to-paradise-orange-light p-8 rounded-[2rem] text-white shadow-2xl shadow-black/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-2 text-white">Não encontrou sua data?</h4>
                <p className="text-white/90 text-sm mb-6 leading-relaxed">
                  Podemos criar um roteiro personalizado para você ou seu grupo na data que desejar.
                </p>
                <Button className="w-full bg-white text-paradise-orange hover:bg-orange-50 font-bold rounded-xl py-6 border-none transition-all hover:translate-y-[-2px]">
                  Falar com Especialista
                </Button>
              </div>
            </div>
          </div>

          {/* Right Side: Itinerary List */}
          <div className="lg:col-span-7 space-y-6 min-h-[600px]">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-xl text-white">
                {dateRange?.from && dateRange?.to
                    ? `Roteiros entre ${format(dateRange.from, "dd/MM")} e ${format(dateRange.to, "dd/MM")}`
                    : dateRange?.from
                      ? `Roteiros para ${format(dateRange.from, "dd 'de' MMMM", { locale: ptBR })}`
                      : "Próximos Roteiros"
                }
                <span className="ml-3 text-sm font-normal text-blue-100">
                  ({filteredItineraries.length} {filteredItineraries.length === 1 ? 'encontrado' : 'encontrados'})
                </span>
              </h3>
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {displayedItineraries.length > 0 ? (
                  displayedItineraries.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                    >
                      <Card className="group border-none shadow-2xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)] transition-all duration-500 overflow-hidden bg-white rounded-[2.5rem] flex flex-col md:flex-row h-full md:h-48 border border-white/10">
                        <div className="md:w-48 h-40 md:h-full relative overflow-hidden">
                          <img 
                            src={item.imagem} 
                            alt={item.titulo}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-white/90 text-paradise-blue backdrop-blur-sm border-none font-bold">
                              {item.duracao} {item.duracao === 1 ? 'Dia' : 'Dias'}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="flex-1 p-5 md:p-6 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-1.5 text-paradise-blue font-bold text-xs uppercase tracking-wider mb-2">
                              <MapPin className="w-3.5 h-3.5" />
                              {item.local}
                            </div>
                            <h4 className="text-xl font-bold text-slate-800 group-hover:text-paradise-blue transition-colors line-clamp-2 leading-tight">
                              {item.titulo}
                            </h4>
                            <div className="flex items-center gap-4 mt-3 text-slate-500 text-sm">
                              <span className="flex items-center gap-1.5">
                                <CalendarIcon className="w-4 h-4 text-slate-400" />
                                {format(parseISO(item.inicio), "dd/MM")} a {format(parseISO(item.fim), "dd/MM/yy")}
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 mt-4">
                            <Button asChild className="flex-1 bg-slate-900 hover:bg-paradise-blue text-white rounded-xl h-10 transition-all font-bold text-sm">
                               <Link to={`/expedicao/${item.slug}`}>
                                 Ver Detalhes
                               </Link>
                            </Button>
                            <Button variant="outline" className="flex-1 border-slate-200 text-slate-600 hover:border-paradise-green hover:text-paradise-green hover:bg-paradise-green/5 rounded-xl h-10 transition-all font-bold text-sm">
                              <MessageSquare className="w-4 h-4 mr-2" />
                              WhatsApp
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-20 text-center flex flex-col items-center justify-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200"
                  >
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                      <Search className="w-8 h-8 text-slate-300" />
                    </div>
                    <h5 className="text-lg font-bold text-slate-700 mb-2">Nenhum roteiro encontrado</h5>
                    <p className="text-slate-500 max-w-xs mx-auto text-sm">
                      Tente ajustar os filtros ou selecionar outra data no calendário.
                    </p>
                    <Button 
                      variant="link" 
                      onClick={handleResetFilters}
                      className="mt-4 text-paradise-blue font-bold"
                    >
                      Ver todos os roteiros
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              {limit && filteredItineraries.length > limit && !dateRange?.from && durationFilter === "all" && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="pt-8 flex justify-center"
                >
                  <Button asChild size="lg" className="bg-white text-paradise-blue hover:bg-blue-50 rounded-2xl px-10 py-7 text-base font-bold shadow-2xl shadow-black/20 transition-all hover:scale-105 active:scale-95 border-none">
                    <Link to="/roteiros">
                      Clique aqui para ver mais
                    </Link>
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
