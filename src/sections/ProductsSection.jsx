import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import fuelcontrolLogo from "../assets/logos/logo-fuelControl.png";
import samabulletinLogo from "../assets/logos/logo-samaBulletin.png";
import eventflowLogo from "../assets/logos/logo-eventflow.png";

function ProductsSection() {
  const products = [
    {
        name: "FuelControl",
        description:
        "Plateforme intelligente de gestion et de suivi des stations-service.",
        tag: "Énergie",
        gradient: "from-orange-500/20 to-blue-500/10",
        logo: fuelcontrolLogo,
    },
    {
        name: "SamaBulletin",
        description:
        "Solution numérique moderne pour la gestion des évaluations et bulletins scolaires.",
        tag: "Éducation",
        gradient: "from-green-500/20 to-blue-500/10",
        logo: samabulletinLogo,
    },
    {
        name: "EventFlow",
        description:
        "Plateforme de gestion des inscriptions en ligne avec génération automatique de badges avec QR code et lettres d’invitation.",
        tag: "Événementiel",
        gradient: "from-cyan-500/20 to-indigo-500/10",
        logo: eventflowLogo,
    },
   ];

  return (
    <section
      id="solutions"
      className="relative py-32 bg-[#0B1220]"
    >
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[140px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-blue-400 font-medium mb-4">
              Nos solutions
            </p>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Des plateformes SaaS conçues
              pour des usages réels.
            </h2>

            <p className="mt-6 text-lg text-gray-400 leading-relaxed">
              SYNERA développe des solutions numériques modernes
              adaptées aux besoins des organisations, institutions
              et entreprises.
            </p>
          </motion.div>
        </div>

        {/* Products Grid */}
        <div className="mt-20 grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-100 transition duration-500`}
              />

              <div className="relative z-10">
                
                {/* Tag */}
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-blue-300">
                  {product.tag}
                </div>

                {/* Product Name */}
                <div className="mt-8 flex items-center justify-between">
                  <h3 className="text-3xl font-bold tracking-tight">
                    {product.name}
                  </h3>

                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:translate-x-1 group-hover:-translate-y-1 transition duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Description */}
                <p className="mt-6 text-gray-400 leading-relaxed text-lg">
                  {product.description}
                </p>

                {/* Fake Product Preview */}
                <div className="mt-10 rounded-2xl border border-white/10 bg-[#0F172A] p-8 flex items-center justify-center h-64 overflow-hidden">
  
                    {product.logo ? (
                        <img
                        src={product.logo}
                        alt={product.name}
                        className="max-h-44 object-contain group-hover:scale-105 transition duration-500"
                        />
                    ) : (
                        <div className="text-center">
                        <div className="w-20 h-20 mx-auto rounded-3xl bg-blue-500/20 border border-blue-500/20 flex items-center justify-center text-3xl font-bold text-blue-400">
                            E
                        </div>

                        <p className="mt-5 text-gray-400">
                            Logo en cours de conception
                        </p>
                        </div>
                    )}

                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ProductsSection;