
function About() {
  return (
    <section
      dir="rtl"
      className="min-h-screen bg-[#151515] text-white px-8 pt-64 pb-32"
    >
      <div className="max-w-6xl mx-auto">

        <p className="text-orange-500 font-bold text-lg mb-5">
          درباره ما
        </p>

        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
          مرکز تخصصی PDR پیمان
        </h1>

        <p className="text-gray-400 text-lg leading-10 max-w-3xl mb-12">
          ما با تکیه بر تجربه، تخصص و تجهیزات مدرن، در زمینه صافکاری
          بدون رنگ خودرو فعالیت می‌کنیم و تلاش داریم زیبایی اولیه
          خودروی شما را حفظ کنیم.
        </p>

        <div className="space-y-7 mb-12">

          <div className="flex items-start gap-4">
            <span className="text-orange-500 text-2xl">✦</span>
            <p className="text-gray-300 text-lg leading-9">
              بیش از ۳۰ سال سابقه در زمینه صافکاری بدون رنگ
             (PDR) خودروهای لوکس در ایران و اروپا
            </p>
          </div>

          <div className="flex items-start gap-4">
            <span className="text-orange-500 text-2xl">✦</span>
            <p className="text-gray-300 text-lg leading-9">
              دارای مدرک بین‌المللی PDR
            </p>
          </div>

          <div className="flex items-start gap-4">
            <span className="text-orange-500 text-2xl">✦</span>
            <p className="text-gray-300 text-lg leading-9">
              مجهز به آخرین ابزارها و تجهیزات مدرن PDR
            </p>
          </div>

        </div>

        <div className="border-r-4 border-orange-500 pr-6">
          <p className="text-white text-xl font-bold mb-3">
            در خدمت همشهریان محترم
          </p>

          <p className="text-orange-500 text-lg font-bold">
            « خودروی خود را با اطمینان خاطر به ما بسپارید »
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;
