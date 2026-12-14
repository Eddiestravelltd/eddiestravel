import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { MessageCircle } from "lucide-react";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
    <a
      href="https://wa.me/447412598775"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Eddie on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:brightness-95 transition"
    >
      <MessageCircle size={20} />
      WhatsApp
    </a>
  </div>
);

export default Layout;
