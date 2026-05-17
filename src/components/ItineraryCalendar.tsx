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
  addMonths,
  subMonths
} from "date-fns";
import { motion, AnimatePresence, useDragControls } from "framer-motion";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MessageSquare,
  MapPin,
  Search,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Lock
} from "lucide-react";
import calendarBgParadise from "@/assets/calendar-bg-paradise.jpg";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import gallerySaoJoao from "@/assets/gallery-sao-joao.jpg";
import galleryGaranhuns from "@/assets/gallery-garanhuns.jpg";
import galleryTriunfo from "@/assets/gallery-triunfo.jpg";
import galleryBoqueirao from "@/assets/gallery-boqueirao.jpg";
import gallerySaire from "@/assets/gallery-saire.jpg";
import galleryTaquaritinga from "@/assets/gallery-taquaritinga.jpg";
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
    "titulo": "São João na Paraíba Ano VIII",
    "inicio": "2026-06-20",
    "fim": "2026-06-24",
    "duracao": 5,
    "slug": "sao-joao-paraiba",
    "imagem": gallerySaoJoao,
    "local": "Campina Grande, PB"
  },
  {
    "id": 2,
    "titulo": "Festival de Inverno de Garanhuns + Castelos de Pesqueira",
    "inicio": "2026-07-18",
    "fim": "2026-07-19",
    "duracao": 2,
    "slug": "festival-garanhuns",
    "imagem": galleryGaranhuns,
    "local": "Garanhuns, PE"
  },
  {
    "id": 3,
    "titulo": "Triunfo",
    "inicio": "2026-08-28",
    "fim": "2026-08-30",
    "duracao": 3,
    "slug": "triunfo",
    "imagem": galleryTriunfo,
    "local": "Triunfo, PE"
  },
  {
    "id": 4,
    "titulo": "Areia, Campina Grande, Cabaceiras e Boqueirão",
    "inicio": "2026-09-05",
    "fim": "2026-09-07",
    "duracao": 3,
    "slug": "areia-campina-cabaceiras-boqueirao",
    "imagem": galleryBoqueirao,
    "local": "Paraíba"
  },
  {
    "id": 5,
    "titulo": "Bate e volta: Sairé + Camocim de São Félix",
    "inicio": "2026-09-19",
    "fim": "2026-09-19",
    "duracao": 1,
    "slug": "saire-camocim",
    "imagem": gallerySaire,
    "local": "Sairé, PE"
  },
  {
    "id": 6,
    "titulo": "Taquaritinga do Norte",
    "inicio": "2026-10-16",
    "fim": "2026-10-18",
    "duracao": 3,
    "slug": "taquaritinga",
    "imagem": galleryTaquaritinga,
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

  // Itinerários filtrados apenas por duração (para mostrar os pontos no calendário)
  const filteredByType = useMemo(() => {
    return itineraries.filter(item => {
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
    });
  }, [durationFilter]);

  const filteredItineraries = useMemo(() => {
    return itineraries.filter(item => {
      const start = startOfDay(parseISO(item.inicio));
      const end = startOfDay(parseISO(item.fim));
      
      // Filtro por data/período
      if (dateRange?.from) {
        const rangeFrom = startOfDay(dateRange.from);
        const rangeTo = dateRange.to ? startOfDay(dateRange.to) : rangeFrom;
        
        // Verifica se o roteiro está ativo em QUALQUER dia do período selecionado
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

  const handleDragEnd = (event: any, info: any) => {
    const threshold = 50;
    if (info.offset.x > threshold) {
      setMonth(prev => subMonths(prev, 1));
    } else if (info.offset.x < -threshold) {
      setMonth(prev => addMonths(prev, 1));
    }
  };

  const CustomDay = (props: any) => {
    const { date, displayMonth } = props;
    const buttonRef = React.useRef<HTMLButtonElement>(null);
    const dayRender = useDayRender(date, displayMonth, buttonRef);
    
    if (dayRender.isHidden) return null;

    const isSelected = dayRender.activeModifiers.selected;
    const isToday = dayRender.activeModifiers.today;
    const isOutside = dayRender.activeModifiers.outside;
    
    const dateAtStartOfDay = startOfDay(date);
    const itineraryOnDay = filteredByType.find(item => {
      const start = startOfDay(parseISO(item.inicio));
      const end = startOfDay(parseISO(item.fim));
      return (isAfter(dateAtStartOfDay, start) || isSameDay(dateAtStartOfDay, start)) && 
             (isBefore(dateAtStartOfDay, end) || isSameDay(dateAtStartOfDay, end));
    });

    const { buttonProps } = dayRender;

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.button
              type="button"
              {...buttonProps}
              ref={buttonRef}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "relative h-9 w-9 p-0 font-normal transition-colors flex items-center justify-center rounded-full text-sm",
                isSelected ? "text-white font-bold scale-110" : "text-slate-800",
                !isSelected && !isOutside && "hover:bg-slate-100 hover:text-slate-900",
                isOutside && "text-slate-300 opacity-50",
                isToday && !isSelected && "border border-paradise-blue/30 text-paradise-blue font-bold",
                buttonProps.className
              )}
            >
              <span className="relative z-10">{date.getDate()}</span>
              {isSelected && (
                <motion.div
                  layoutId="selectedDay"
                  className="absolute inset-0 bg-gradient-to-br from-paradise-blue to-blue-600 rounded-full shadow-md"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {itineraryOnDay && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={cn(
                    "absolute bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full z-20 transition-all",
                    isSelected ? "bg-paradise-orange shadow-[0_0_12px_rgba(251,146,60,1)] scale-125" : "bg-paradise-orange shadow-[0_0_6px_rgba(251,146,60,0.5)]"
                  )}
                />
              )}
            </motion.button>
          </TooltipTrigger>
          {itineraryOnDay && (
            <TooltipContent className="bg-white/95 backdrop-blur-md border-slate-100 text-slate-900 font-medium z-[100] shadow-xl rounded-xl">
              <p>{itineraryOnDay.titulo}</p>
              <p className="text-[10px] text-paradise-blue uppercase tracking-widest mt-1 font-bold">Roteiro disponível</p>
            </TooltipContent>
          )}
        </Tooltip>
      </TooltipProvider>
    );
  };

  return (
    <section 
      id="calendar" 
      className="py-24 relative overflow-hidden text-white bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${calendarBgParadise})` }}
    >
      {/* Dark overlay for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-900/75 to-slate-950/90 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <Button 
            variant="outline" 
            className="mb-6 px-6 py-2 bg-transparent text-white border-white/30 text-xs font-bold uppercase tracking-[0.2em] hover:bg-white/10 hover:border-white/50 transition-all rounded-full h-auto pointer-events-none"
          >
            Planeje sua Viagem
          </Button>
          <h2 className="text-4xl lg:text-6xl font-sans font-medium text-white mb-6 tracking-tight leading-tight">
            Calendário de <span className="font-serif italic text-[#D4AF37] drop-shadow-sm">Roteiros</span> 2026/27
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Descubra as melhores experiências em cada temporada. Selecione uma data e embarque no paraíso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Calendar & Filters */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-none shadow-2xl bg-white/80 backdrop-blur-md overflow-hidden rounded-[2.5rem] text-slate-900 border border-white/20">
              <CardContent className="p-8">
                <div className="flex flex-col space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-xl text-slate-900 flex items-center gap-2">
                      <CalendarIcon className="w-5 h-5 text-paradise-blue opacity-70" />
                      Selecione uma Data
                    </h3>
                    {(dateRange?.from || durationFilter !== "all") && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleResetFilters}
                        className="text-xs text-slate-400 hover:text-paradise-blue transition-colors rounded-full"
                      >
                        Limpar Filtros
                      </Button>
                    )}
                  </div>

                  <div className="flex justify-center bg-white rounded-[2rem] p-4 border border-slate-200/60 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] overflow-hidden">
                    <motion.div
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.2}
                      onDragEnd={handleDragEnd}
                      className="cursor-grab active:cursor-grabbing"
                    >
                      <Calendar
                        mode="range"
                        selected={dateRange}
                        onSelect={setDateRange}
                        month={month}
                        onMonthChange={setMonth}
                        locale={ptBR}
                        className="rounded-xl p-0"
                        disabled={{ before: new Date() }}
                        classNames={{
                          month: "space-y-4",
                          caption: "flex justify-center items-center px-2 py-2 mb-2 relative",
                          caption_label: "text-base font-semibold text-slate-900",
                          nav: "flex items-center gap-1 absolute inset-x-0 justify-between px-2",
                          nav_button: "h-7 w-7 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-full transition-colors flex items-center justify-center border border-slate-200/50",
                          head_cell: "text-slate-600 font-bold text-[0.7rem] uppercase tracking-wider w-9 h-9 flex items-center justify-center",
                          cell: "h-9 w-9 text-center text-sm p-0 relative focus-within:relative focus-within:z-20",
                          day_range_middle: "bg-paradise-blue/5 text-paradise-blue !rounded-none",
                          day_range_start: "rounded-l-full",
                          day_range_end: "rounded-r-full",
                        }}
                        components={{
                          Day: CustomDay,
                          IconLeft: () => <ChevronLeft className="h-4 w-4" />,
                          IconRight: () => <ChevronRight className="h-4 w-4" />,
                        }}
                      />
                    </motion.div>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-slate-100/50">
                    <div className="space-y-3">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-paradise-blue opacity-60" />
                        Duração da Viagem
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { label: "Todas", value: "all" },
                          { label: "1 dia", value: "1" },
                          { label: "2-3 dias", value: "3" },
                          { label: "4+ dias", value: "5" },
                        ].map((opt) => (
                          <motion.button
                            key={opt.value}
                            onClick={() => setDurationFilter(opt.value)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={cn(
                               "h-11 px-6 rounded-full text-sm font-medium transition-all duration-300 border",
                               durationFilter === opt.value
                                 ? "bg-gradient-to-r from-paradise-blue to-blue-600 text-white shadow-lg shadow-paradise-blue/30 border-transparent -translate-y-0.5"
                                 : "bg-white text-slate-500 border-slate-200 hover:border-paradise-blue hover:text-paradise-blue"
                            )}
                          >
                            {opt.label}
                          </motion.button>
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
                  displayedItineraries.map((item) => {
                    const isAvailable = item.titulo === "São João na Paraíba Ano VIII" || item.titulo === "Foz do Iguaçu (Aéreo)";
                    
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                      >
                        <Card className={cn(
                          "group border-none shadow-2xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)] transition-all duration-500 overflow-hidden bg-white rounded-[2.5rem] flex flex-col md:flex-row h-full md:h-48 border border-white/10",
                          !isAvailable && "opacity-80"
                        )}>
                          <div className="md:w-48 h-40 md:h-full relative overflow-hidden">
                            <img 
                              src={item.imagem} 
                              alt={item.titulo}
                              className={cn(
                                "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700",
                                !isAvailable && "grayscale brightness-[0.3]"
                              )}
                            />
                            {!isAvailable && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <Lock className="text-white w-8 h-8 opacity-70" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="absolute top-3 left-3">
                              <Badge className="bg-white/90 text-paradise-blue backdrop-blur-sm border-none font-bold">
                                {item.duracao} {item.duracao === 1 ? 'Dia' : 'Dias'}
                              </Badge>
                            </div>
                          </div>
                          <CardContent className="flex-1 p-5 md:p-6 flex flex-col justify-between">
                            <div className={cn(!isAvailable && "opacity-60")}>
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
                              {isAvailable ? (
                                <>
                                  <Button asChild className="flex-1 bg-slate-900 hover:bg-paradise-blue text-white rounded-xl h-10 transition-all font-bold text-sm">
                                     <Link to={`/expedicao/${item.slug}`}>
                                       Ver Detalhes
                                     </Link>
                                  </Button>
                                  <Button 
                                    onClick={() => window.open(`https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20mais%20informações%20sobre%20o%20roteiro%20${item.titulo}.`, "_blank")}
                                    variant="outline" 
                                    className="flex-1 border-slate-200 text-slate-600 hover:border-paradise-green hover:text-paradise-green hover:bg-paradise-green/5 rounded-xl h-10 transition-all font-bold text-sm"
                                  >
                                    <MessageSquare className="w-4 h-4 mr-2" />
                                    WhatsApp
                                  </Button>
                                </>
                              ) : (
                                <div className="flex-1 text-center py-2 px-4 bg-slate-50 rounded-xl">
                                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                                    Novo destino chegando! Em breve todas as informações.
                                  </p>
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })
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
                    <Link to="/destinos">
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
