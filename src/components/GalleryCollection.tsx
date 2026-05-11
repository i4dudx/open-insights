import { motion } from "framer-motion";
import aboutGroup2 from "@/assets/about-group-2.jpg";
import aboutGroup3 from "@/assets/about-group-3.jpg";
import aboutGroup4 from "@/assets/about-group-4.jpg";
import galleryChile from "@/assets/gallery-chile.jpg";
import gallerySaoJoao from "@/assets/gallery-sao-joao.jpg";

export const GalleryCollection = () => {
  return (
    <section className="bg-background py-24 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-paradise-green font-bold tracking-widest text-sm uppercase mb-3 block"
          >
            GALERIA DE IMAGENS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-6"
          >
            Nossa Coleção
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Capture os melhores momentos de suas viagens. Nossa galeria mostra a beleza e a emoção de explorar novos horizontes.
          </motion.p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1: Left */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl overflow-hidden h-64 relative group"
            >
              <img
                src={aboutGroup2}
                alt="Brejo da Madre de Deus"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-lg">Brejo da Madre de Deus</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl overflow-hidden h-64 relative group"
            >
              <img
                src={aboutGroup3}
                alt="João Pessoa"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-lg">João Pessoa</span>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Center (Promo Card) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden flex flex-col min-h-[550px] bg-primary"
          >
            {/* Top Image */}
            <div className="h-1/2 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&q=80"
                alt="São João da Paraíba"
                className="w-full h-full object-cover"
              />
              {/* Overlay Text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="border-2 border-dashed border-white/60 p-6 md:p-8 backdrop-blur-sm">
                  <span className="text-white text-2xl md:text-3xl font-black tracking-tighter">
                    SÃO JOÃO DA PARAÍBA
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Content with Wave */}
            <div className="relative flex-1 flex flex-col items-center justify-center p-8 text-center bg-primary">
              {/* Wave Divider SVG */}
              <div className="absolute top-0 left-0 w-full -translate-y-[99%]">
                <svg
                  viewBox="0 0 500 150"
                  preserveAspectRatio="none"
                  className="w-full h-20 fill-primary"
                >
                  <path d="M0,80 C150,180 350,0 500,80 L500,150 L0,150 Z"></path>
                </svg>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Aproveite Suas Férias !!
              </h3>
              <p className="text-white/80 text-sm max-w-xs">
                Reserve sua viagem dos sonhos agora e experimente o mundo como nunca antes.
              </p>
            </div>
          </motion.div>

          {/* Column 3: Right */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl overflow-hidden h-[360px] relative group"
            >
              <img
                src={aboutGroup4}
                alt="Festival de Inverno de Garanhuns"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-lg">Festival de Inverno de Garanhuns</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-2xl overflow-hidden h-[172px] relative group"
            >
              <img
                src={galleryChile}
                alt="Chile"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-lg">Chile</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
