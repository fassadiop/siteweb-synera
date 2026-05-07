import syneraLogo from "../../assets/logos/logo-synera.png";
import {
  Globe,
  Mail,
  Phone,
} from "lucide-react";

function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#081225] overflow-hidden">
      
      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-500/10 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        
        {/* Top */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div>
            <img
                src={syneraLogo}
                alt="SYNERA"
                className="h-14 object-contain"
            />

            <p className="mt-6 text-gray-400 leading-relaxed">
              Solutions SaaS intelligentes pour accompagner
              la transformation numérique des organisations.
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-lg font-semibold">
              Solutions
            </h3>

            <ul className="mt-6 space-y-4 text-gray-400">
              <li className="hover:text-white transition cursor-pointer">
                FuelControl
              </li>

              <li className="hover:text-white transition cursor-pointer">
                SamaBulletin
              </li>

              <li className="hover:text-white transition cursor-pointer">
                EventFlow
              </li>
            </ul>
          </div>

          {/* Expertise */}
          <div>
            <h3 className="text-lg font-semibold">
              Expertise
            </h3>

            <ul className="mt-6 space-y-4 text-gray-400">
              <li>Digitalisation</li>
              <li>Automatisation</li>
              <li>Solutions métier</li>
              <li>Plateformes SaaS</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold">
              Contact
            </h3>

            <div className="mt-6 space-y-5">
              
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-blue-400" />
                <span>contact@synera.app</span>
              </div>

              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-blue-400" />
                <span>+221 XX XXX XX XX</span>
              </div>

              <div className="flex items-center gap-3 text-gray-400">
                <Globe className="w-5 h-5 text-blue-400" />
                <span>SYNERA</span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-5">
          
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} SYNERA — Tous droits réservés.
          </p>

          <p className="text-gray-500 text-sm">
            Conçu pour accompagner la transformation digitale des organisations.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;