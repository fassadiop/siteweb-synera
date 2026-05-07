import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[700px] h-[700px] bg-blue-500/10 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-[#0F172A] to-[#081225] p-8 md:p-20 text-center"
        >
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(20,110,245,0.15),transparent_60%)]" />

          {/* Content */}
          <div className="relative z-10">
            
            <p className="text-blue-400 font-medium mb-6">
              Transformation digitale
            </p>

            <h2 className="text-3xl md:text-6xl font-bold leading-tight max-w-4xl mx-auto">
              Accélérez votre transformation
              numérique avec SYNERA.
            </h2>

            <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">
              Nous concevons des plateformes SaaS modernes
              pour automatiser, structurer et optimiser
              les activités des organisations.
            </p>

            {/* Buttons */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
              
              <button className="group bg-[#146EF5] hover:bg-blue-500 active:scale-[0.98] transition px-8 py-4 rounded-2xl font-medium flex items-center gap-3 shadow-lg shadow-blue-500/20">
                Demander une démonstration

                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </button>

              <button className="border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 transition px-8 py-4 rounded-2xl font-medium">
                Nous contacter
              </button>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default CTASection;