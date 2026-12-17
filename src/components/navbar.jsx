
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 bg-transparent">
      <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">

        <Link
          to="/"
          className="absolute left-6 top-3 hover:scale-105 transition-all duration-300"
        >
          <img
            src="/images/peyman-logo.png"
            alt="Peyman PDR Logo"
            className="ml-20 h-48 w-auto object-contain"
          />
        </Link>

        <div
          dir="rtl"
          className="ml-auto flex items-center gap-8 text-base font-bold text-white"
        >
          <a href="/#services" className="hover:text-orange-500 transition-all duration-300">
            خدمات ما
          </a>

          <Link to="/about" className="hover:text-orange-500 transition-all duration-300">
            درباره ما
          </Link>

          <a href="/#location" className="hover:text-orange-500 transition-all duration-300">
            مکان
          </a>

          <a href="/#contact" className="hover:text-orange-500 transition-all duration-300">
            ارتباط با ما
          </a>

          <a href="/#reviews" className="hover:text-orange-500 transition-all duration-300">
            تجربیات
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
