import { motion } from "framer-motion";
import {
  Database,
  Workflow,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

function ExpertiseSection() {
  const expertise = [
    {
      title: "Digitalisation des processus",
      description:
        "Transformation des opérations manuelles en plateformes numériques modernes et centralisées.",
      icon: Database,
    },
    {
      title: "Automatisation intelligente",
      description:
        "Réduction des tâches répétitives grâce à des workflows automatisés et performants.",
      icon: Workflow,
    },
    {
      title: "Sécurité & fiabilité",
      description:
        "Architecture robuste, sécurisation des données et stabilité des plateformes SaaS.",
      icon: ShieldCheck,
    },
    {
      title: "Pilotage des données",
      description:
        "Exploitation des données pour améliorer la prise de décision et le suivi des activités.",
      icon: BarChart3,
    },
  ];

  return (
    <section
      id="expertise"
      className="relative py-32 overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <p className="text-blue-400 font-medium mb-4">
            Notre expertise
          </p>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Des solutions pensées
            pour les réalités du terrain.
          </h2>

          <p className="mt-6 text-lg text-gray-400 leading-relaxed">
            Nous concevons des plateformes SaaS modernes adaptées
            aux besoins des institutions, organisations et entreprises.
          </p>
        </motion.div>

        {/* Expertise Grid */}
        <div className="mt-20 grid md:grid-cols-2 gap-8">
          {expertise.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-blue-500/30 transition duration-500"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-blue-500/10 to-cyan-500/5 transition duration-500" />

                <div className="relative z-10">
                  
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-blue-400" />
                  </div>

                  {/* Title */}
                  <h3 className="mt-8 text-2xl font-bold">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-5 text-gray-400 leading-relaxed text-lg">
                    {item.description}
                  </p>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default ExpertiseSection;