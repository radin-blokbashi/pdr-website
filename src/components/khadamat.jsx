
const services = [
  {
    id: 1,
    title: "ترمیم فرورفتگی بدنه",
    description:
      "رفع فرورفتگی‌های بدنه خودرو بدون نیاز به رنگ‌آمیزی، با حفظ رنگ اصلی خودرو.",
    image: "/images/service-1.jpg",
  },
  {
    id: 2,
    title: "ترمیم آسیب تگرگ",
    description:
      "ترمیم فرورفتگی‌های ناشی از تگرگ، در صورت مناسب بودن شرایط بدنه و رنگ.",
    image: "/images/service-2.jpg",
  },
  {
    id: 3,
    title: "ترمیم ضربه درب خودرو",
    description:
      "رفع فرورفتگی‌های ناشی از برخورد درب خودروها و ضربه‌های جزئی.",
    image: "/images/service-3.jpg",
  },
  {
    id: 4,
    title: "ترمیم گلگیر",
    description:
      "بازگرداندن فرم اصلی گلگیر با روش صافکاری بدون رنگ، در موارد مناسب.",
    image: "/images/service-4.jpg",
  },
];

function Khadamat() {
  return (
    <section
      id="services"
      dir="rtl"
      className="bg-[#151515] text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="mb-14">
          <p className="text-orange-500 font-bold text-sm mb-4">
            خدمات ما
          </p>

          <h2 className="text-3xl md:text-5xl font-extrabold mb-5">
            خدمات تخصصی ما
          </h2>

          <p className="text-gray-400 max-w-xl leading-8">
            با استفاده از روش صافکاری بدون رنگ، ظاهر اصلی خودرو را
            با حفظ رنگ فابریک آن بازمی‌گردانیم.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 ">
          {services.map((service) => (
            <div
              key={service.id}
              className="group border border-white/10 bg-[#1d1d1d] overflow-hidden transition-all duration-500 hover:border-orange-500/60 rounded-3xl"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-7">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-orange-500 text-sm font-bold">
                    0{service.id}
                  </span>

                  <span className="w-10 h-px bg-orange-500"></span>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-orange-500 transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-8 text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Khadamat;
