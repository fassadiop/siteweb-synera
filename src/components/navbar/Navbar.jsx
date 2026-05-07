import syneraLogo from "../../assets/logos/logo-synera.png";
import { Menu } from "lucide-react";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#081225]/70 border-b border-white/10 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <img
                src={syneraLogo}
                alt="SYNERA"
                className="h-12 object-contain"
            />
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <a href="#solutions" className="hover:text-white transition">
            Solutions
          </a>

          <a href="#expertise" className="hover:text-white transition">
            Expertise
          </a>

          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </nav>
        <button className="md:hidden w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">
            <Menu className="w-6 h-6" />
        </button>
        <button className="hidden md:flex bg-[#146EF5] hover:bg-blue-500 transition px-5 py-2 rounded-xl text-sm font-medium">
          Demander une démo
        </button>
      </div>
    </header>
  );
}

export default Navbar;