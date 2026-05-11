import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";

const DestinationsLandingPage = () => {
  const regions = [
    {
      name: "Océan Atlantique",
      subtitle: "Guadeloupe Guyane Martinique\nSaint-Pierre-et-Miquelon",
      image: "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?auto=format&fit=crop&q=80&w=800",
    },
    {
      name: "Océan Indien",
      subtitle: "Mayotte\nLa Réunion",
      image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&q=80&w=800",
    },
    {
      name: "Océan Pacifique",
      subtitle: "Nouvelle-Calédonie Polynésie\nfrançaise Wallis-et-Futuna",
      image: "https://images.unsplash.com/photo-1540202404-1b927e27fa8b?auto=format&fit=crop&q=80&w=800",
    },
    {
      name: "Caraïbes",
      subtitle: "Saint-Barthélemy\nSaint-Martin",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800",
    },
    {
      name: "Terres australes",
      subtitle: "Archipel des Crozet, des\nKerguelen, Terres Adélie, etc.",
      image: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-[#1A1A1A]">
      {/* Navigation */}
      <nav className="flex items-center justify-center py-6 px-12 border-b border-gray-100">
        <div className="flex items-center gap-12 text-sm font-medium uppercase tracking-widest text-gray-600">
          <Link to="/" className="hover:text-[#FF7F50] transition-colors">Home</Link>
          <Link to="/destinos" className="hover:text-[#FF7F50] transition-colors">Territories</Link>
          <div className="mx-4 scale-75">
            <Logo />
          </div>
          <Link to="/about" className="hover:text-[#FF7F50] transition-colors">About</Link>
          <Link to="/blog" className="hover:text-[#FF7F50] transition-colors">Blog</Link>
          <Link to="/contato" className="hover:text-[#FF7F50] transition-colors">Contact</Link>
        </div>
      </nav>

      {/* Hero Banner */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?auto=format&fit=crop&q=80&w=2000"
          alt="Avião sobre litoral tropical"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 h-full flex flex-col items-start justify-center text-left px-12 lg:px-24 max-w-[1400px] mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif text-white mb-4"
          >
            Outre-mer Tourisme
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-white font-light mb-8 tracking-wide"
          >
            Le premier guide dédié aux territoires d'outre-mer
          </motion.p>
          <Button className="bg-[#FF7F50] hover:bg-[#FF6347] text-white rounded-md px-8 py-6 text-xs font-bold tracking-[0.2em] uppercase shadow-xl">
            EN SAVOIR PLUS
          </Button>
        </div>
      </section>

      {/* Regions Gallery */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {regions.map((region, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-full aspect-[3/4] rounded-[2rem] overflow-hidden mb-4 shadow-lg">
                <img
                  src={region.image}
                  alt={region.name}
                  className="w-full h-full object-cover transition-transform hover:scale-110 duration-500"
                />
              </div>
              <h3 className="text-sm font-bold text-[#FF7F50] mb-1">{region.name}</h3>
              <p className="text-[11px] text-gray-500 leading-snug whitespace-pre-line">
                {region.subtitle}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="max-w-[1400px] mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16">
        {/* LEFT — Image collage with stat */}
        <div className="space-y-6">
          <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[16/10]">
            <img
              src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=1200"
              alt="Lagoa tropical"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-baseline gap-3 px-2">
            <span className="text-4xl md:text-5xl font-bold text-[#5BC0BE]">+3000000</span>
            <span className="text-sm text-[#FF7F50] font-medium">de touristes par an</span>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-square">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=600"
                alt="Montanhas e lago"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=600"
                  alt="Casal viajando"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600"
                  alt="Praia"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Text */}
        <div className="space-y-6">
          <p className="text-sm font-bold text-[#5BC0BE] uppercase tracking-wider">
            Outre-mer Tourisme
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] leading-tight">
            Planifiez Vos Prochaines Vacances en Guadeloupe, Guyane, Martinique...
          </h2>
          <div className="w-full h-px bg-gray-200" />

          <p className="text-gray-600 leading-relaxed text-sm">
            Planifiez vos prochaines vacances en Outre-mer et Explorez la Guadeloupe, Guyane,
            Martinique, Mayotte, Nouvelle-Calédonie, Polynésie, Réunion, St-Barthélemy et St-Martin,
            St-Pierre et Miquelon, et Wallis et Futuna avec Outre-mer Tourisme :{" "}
            <strong>L'annuaire centralisé d'attractivité et de promotion touristique pour l'Outre-mer.</strong>
          </p>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Une Diversité Culturelle et Naturelle Exceptionnelle
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              L'Outre-mer français, avec ses régions, offre un monde de possibilités. C'est une
              vitrine de biodiversité, de cultures et de merveilles naturelles. Le tourisme en
              Outre-mer est une expérience remplie de découvertes fascinantes et de paysages
              envoûtants.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Engagement envers la Qualité et l'Hospitalité
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Nos territoires ultramarins et leurs offices du tourisme favorisent un tourisme de
              qualité. Avec plus de <strong>150 hôtels de standing international</strong> et{" "}
              <strong>100 avis positifs</strong>, préparez-vous à vivre une expérience à la mesure
              de vos attentes.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#1A1A1A]">Statistiques Clés</h3>
            <ul className="space-y-2 text-sm text-gray-700 pl-5 list-disc">
              <li>+ 100 Millions de voyageurs cibles</li>
              <li>+ 3 Millions de touristes par an</li>
              <li>+ 65 Hôtels 4 et 5 étoiles en Outre-mer</li>
            </ul>
          </div>

          <div className="flex justify-center pt-4">
            <Button className="bg-[#FF7F50] hover:bg-[#FF6347] text-white rounded-md px-8 py-6 text-xs font-bold tracking-[0.2em] uppercase shadow-lg">
              En Savoir Plus
            </Button>
          </div>
        </div>
      </section>

      {/* Footer / CTA Section */}
      <footer className="relative bg-gradient-to-r from-[#7DD3D8] to-[#5BC0BE] py-24 px-6 overflow-hidden">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
          <div className="max-w-2xl space-y-6 text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tight leading-[0.95]">
              AUGMENTEZ VOTRE VISIBILITÉ
            </h2>
            <p className="text-base text-white/90 max-w-lg mx-auto lg:mx-0 font-light">
              Rejoignez notre réseau de partenaires et présentez votre établissement à des milliers
              de voyageurs passionnés par les outre-mer.
            </p>
            <Button className="bg-[#FF7F50] hover:bg-[#FF6347] text-white rounded-md px-10 py-6 text-xs font-bold tracking-[0.2em] uppercase shadow-2xl">
              JE PROPOSE MON ÉTABLISSEMENT
            </Button>
          </div>

          <motion.div
            initial={{ rotate: -10, scale: 0.9 }}
            whileInView={{ rotate: 0, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&q=80&w=600"
              alt="Coco e hibisco"
              className="w-full max-w-sm drop-shadow-[0_35px_35px_rgba(0,0,0,0.3)] rounded-3xl"
            />
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default DestinationsLandingPage;
