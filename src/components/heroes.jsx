
function Hero() {
  return (
    <section
      id="top"
      dir="rtl"
      className="relative min-h-[650px] flex items-center overflow-hidden bg-black"
    >
      <div
        className="absolute inset-0 bg-cover bg-center scale-105 blur-sm"
        style={{
          backgroundImage: "url('/images/hero.png')",
        }}
      ></div>

      <div className="absolute inset-0 bg-black/55"></div>

      <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/30 to-transparent"></div>

      <div className="relative z-10 max-w-6xl mx-auto w-full px-8 py-32">
        <div className="max-w-2xl">
          <p className="text-orange-400  font-bold tracking-widest mb-7 text-xl">
            PEYMAN PDR
          </p>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.5] mb-7">
            زیبایی خودرو،
            <span className="block text-orange-500">
              بدون رنگ
            </span>
          </h1>

          <p className="text-gray-300 text-lg leading-10 max-w-lg mb-10">
            تخصص ما بازگرداندن زیبایی اولیه خودرو شماست.
            صافکاری بدون رنگ با دقت، ظرافت و تجهیزات حرفه‌ای.
          </p>

          <div className="flex items-center gap-5">
            <a
              href="#services"
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-orange-600 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300"
            >
              مشاهده خدمات
            </a>

            <a
              href="#contact"
              className="text-white border border-white/40 px-8 py-4 rounded-xl hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              ارتباط با ما
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
    </section>
  );
}

export default Hero;
