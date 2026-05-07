import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#081225] text-white">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export default MainLayout;