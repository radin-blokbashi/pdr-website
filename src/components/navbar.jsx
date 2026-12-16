
function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 bg-transparent">
      <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">

        <a
          href="#top"
          className="flex items-center gap-3 text-4xl font-extrabold text-white hover:text-orange-500 transition-all duration-300 "
        >
          PEYMAN-PDR

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
            className="w-10 h-10"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 13l1.5-5h15L21 13v5h-3v-2H6v2H3v-5zM5 8l2-4h10l2 4M6 13h.01M18 13h.01"
            />
          </svg>
        </a>

        <div
          dir="rtl"
          className="flex items-center gap-8 text-base font-bold text-white"
        >
          <a href="#services" className="hover:text-orange-500 transition-all duration-300">
            خدمات ما
          </a>

          <a href="#about" className="hover:text-orange-500 transition-all duration-300">
            درباره ما
          </a>

          <a href="#location" className="hover:text-orange-500 transition-all duration-300">
            مکان
          </a>

          <a href="#contact" className="hover:text-orange-500 transition-all duration-300">
            ارتباط با ما
          </a>

          <a href="#reviews" className="hover:text-orange-500 transition-all duration-300">
            تجربیات
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
