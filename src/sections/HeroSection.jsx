import syneraLogo from "../assets/logos/logo-synera.png";
import { motion } from "framer-motion";

function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-500/20 blur-[140px] rounded-full" />

      {/* Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-24 md:pb-32 grid lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm text-blue-300 mb-8">
            Éditeur de solutions SaaS métier
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
            Solutions SaaS intelligentes
            <span className="block text-blue-400">
              pour les organisations modernes.
            </span>
          </h1>

          <p className="mt-8 text-base md:text-lg text-gray-400 max-w-xl leading-relaxed">
            SYNERA développe des plateformes numériques professionnelles
            pour digitaliser, automatiser et optimiser les activités
            des organisations.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button className="bg-[#146EF5] hover:bg-blue-500 transition px-7 py-4 rounded-2xl font-medium shadow-lg shadow-blue-500/20">
              Découvrir nos solutions
            </button>

            <button className="border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 transition px-7 py-4 rounded-2xl font-medium">
              Nous contacter
            </button>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl">
            
            {/* Fake Dashboard Header */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex justify-center mb-10">
                <img
                    src={syneraLogo}
                    alt="SYNERA"
                    className="h-24 object-contain drop-shadow-[0_0_25px_rgba(59,130,246,0.5)]"
                />
            </div>

            {/* Dashboard Content */}
            <div className="space-y-6">
              
              {/* KPI Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0F172A] rounded-2xl p-5 border border-white/5">
                  <p className="text-sm text-gray-400">Solutions</p>
                  <h3 className="text-3xl font-bold mt-2">03</h3>
                </div>

                <div className="bg-[#0F172A] rounded-2xl p-5 border border-white/5">
                  <p className="text-sm text-gray-400">Performance</p>
                  <h3 className="text-3xl font-bold mt-2">99%</h3>
                </div>
              </div>

              {/* Fake Chart */}
              <div className="bg-[#0F172A] rounded-2xl p-6 border border-white/5 h-52 flex items-end gap-4">
                <div className="w-full h-24 rounded-xl bg-blue-500/30" />
                <div className="w-full h-36 rounded-xl bg-blue-500/40" />
                <div className="w-full h-28 rounded-xl bg-blue-500/50" />
                <div className="w-full h-44 rounded-xl bg-blue-500/60" />
              </div>

              {/* Bottom Card */}
              <div className="bg-[#0F172A] rounded-2xl p-5 border border-white/5">
                <p className="text-gray-400 text-sm">
                  Solutions numériques modernes adaptées
                  aux réalités des organisations africaines.
                </p>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default HeroSection;