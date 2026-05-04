import { motion } from "framer-motion";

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
              className="rounded-2xl overflow-hidden h-64"
            >
              <img
                src="https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80"
                alt="Rio de Janeiro"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl overflow-hidden h-64"
            >
              <img
                src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80"
                alt="Serra Gaúcha"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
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
                src="https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5d?auto=format&fit=crop&q=80"
                alt="Fernando de Noronha"
                className="w-full h-full object-cover"
              />
              {/* Overlay Text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="border-2 border-dashed border-white/60 p-6 md:p-8 backdrop-blur-sm">
                  <span className="text-white text-2xl md:text-3xl font-black tracking-tighter">
                    GANHE ATÉ 15% OFF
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
              className="rounded-2xl overflow-hidden h-[360px]"
            >
              <img
                src="https://images.unsplash.com/photo-1537802908590-1f8f2a3c8d5a?auto=format&fit=crop&q=80"
                alt="Jericoacoara"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-2xl overflow-hidden h-[172px]"
            >
              <img
                src="https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80"
                alt="Chapada Diamantina"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
