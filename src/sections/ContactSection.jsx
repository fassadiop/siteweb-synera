import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageCircle,
} from "lucide-react";

function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-32 bg-[#0B1220] overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full" />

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
            Contact
          </p>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Discutons de votre
            transformation digitale.
          </h2>

          <p className="mt-6 text-lg text-gray-400 leading-relaxed">
            Nous accompagnons les organisations dans
            la conception de solutions SaaS modernes,
            fiables et évolutives.
          </p>
        </motion.div>

        {/* Content */}
        <div className="mt-20 grid xl:grid-cols-2 gap-10">
          
          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >

            {/* Email */}
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-blue-500/30 transition duration-500">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Mail className="w-7 h-7 text-blue-400" />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Email
              </h3>

              <p className="mt-3 text-gray-400">
                contact@synera.app
              </p>
            </div>

            {/* Téléphone */}
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-blue-500/30 transition duration-500">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Phone className="w-7 h-7 text-blue-400" />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Téléphone
              </h3>

              <p className="mt-3 text-gray-400">
                +221 XX XXX XX XX
              </p>
            </div>

            {/* WhatsApp */}
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-blue-500/30 transition duration-500">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <MessageCircle className="w-7 h-7 text-blue-400" />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                WhatsApp
              </h3>

              <p className="mt-3 text-gray-400">
                Assistance & démonstration rapide
              </p>
            </div>

          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 md:p-10"
          >

            <h3 className="text-3xl font-bold">
              Envoyer un message
            </h3>

            <p className="mt-4 text-gray-400">
              Décrivez votre besoin et notre équipe
              vous répondra rapidement.
            </p>

            <form className="mt-10 space-y-6">
              
              <div>
                <label className="block text-sm text-gray-300 mb-3">
                  Nom complet
                </label>

                <input
                  type="text"
                  placeholder="Votre nom"
                  className="w-full h-14 rounded-2xl bg-[#0F172A] border border-white/10 px-5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-3">
                  Adresse email
                </label>

                <input
                  type="email"
                  placeholder="vous@entreprise.com"
                  className="w-full h-14 rounded-2xl bg-[#0F172A] border border-white/10 px-5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-3">
                  Votre message
                </label>

                <textarea
                  rows="5"
                  placeholder="Décrivez votre besoin..."
                  className="w-full rounded-2xl bg-[#0F172A] border border-white/10 px-5 py-4 outline-none focus:border-blue-500 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-14 rounded-2xl bg-[#146EF5] hover:bg-blue-500 transition font-medium shadow-lg shadow-blue-500/20"
              >
                Envoyer le message
              </button>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default ContactSection;