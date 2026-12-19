
function Makan() {
  return (
    <section
      id="location"
      dir="rtl"
      className="bg-[#151515] text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-orange-500 text-lg mb-4 font-extrabold">
          مکان ما
        </p>

        <h2 className="text-4xl font-bold mb-5">
          ما را پیدا کنید
        </h2>

        <p className="text-gray-400 mb-10">
          برای مراجعه حضوری می‌توانید موقعیت ما را روی نقشه ببینید.
        </p>

        <div className="rounded-2xl overflow-hidden border border-white/10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d197.85174430058174!2d49.378681762684!3d37.49310614370273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1797495173868!5m2!1sen!2s"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="موقعیت مکانی ما"
          ></iframe>
        </div>

        <div className="mt-6 bg-[#202020] border border-white/10 rounded-2xl p-8">
          <h3 className="text-xl font-bold mb-6">
            راهنمای دسترسی به ما
          </h3>

          <ul className="space-y-5 text-gray-300">
            <li className="flex items-center gap-3">
              <span className="text-orange-500">●</span>
              <span>
               موقعیت: گیلان ، بندر انزلی ، روستای بشمن
              </span>
            </li>

            <li className="flex items-center gap-3">
              <span className="text-orange-500">●</span>
              <span>
                نشانه نزدیک: روبه‌روی خزر ویلا
              </span>
            </li>

            <li className="flex items-center gap-3">
              <span className="text-orange-500">●</span>
              <span>
                برای پیدا کردن مسیر دقیق، از نقشه استفاده کنید.
              </span>
            </li>

            <li className="flex items-center gap-3">
              <span className="text-orange-500">●</span>
              <span>
                مختصات: 37.493106 ، 49.378682
              </span>
            </li>
          </ul>

          <a
            href="https://www.google.com/maps?q=37.49310614370273,49.378681762684"
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-7 bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3 rounded-xl transition-all duration-300"
          >
            مسیریابی با گوگل مپ
          </a>
        </div>
      </div>
    </section>
  );
}

export default Makan;
