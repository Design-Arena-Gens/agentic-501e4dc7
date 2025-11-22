export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-black text-white">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/70" />
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          playsInline
          loop
          muted
          poster="https://images.pexels.com/photos/4491466/pexels-photo-4491466.jpeg"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-learning-with-a-laptop-0647/1080p.mp4"
            type="video/mp4"
          />
        </video>
        <div className="relative mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-between px-6 py-16 md:px-12 lg:px-20">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-indigo-500/20 px-4 py-1 text-sm font-semibold tracking-widest text-indigo-200">
              Master English • تعلم بثقة
            </span>
            <span className="text-sm text-indigo-200">
              تبدأ الدفعة الجديدة 20 أبريل
            </span>
          </div>
          <div className="flex flex-col items-center gap-10 text-center md:flex-row-reverse md:items-end md:justify-between md:text-right">
            <div className="max-w-2xl space-y-6">
              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                فيديو إعلاني لكورس{" "}
                <span className="text-indigo-300">إتقان الإنجليزية</span>
              </h1>
              <p className="text-lg text-indigo-100 md:text-xl">
                اكتشف رحلتك الجديدة في تعلم اللغة الإنجليزية عبر برنامج مكثف
                مصمم للمتحدثين بالعربية. محتوى تفاعلي، جلسات مباشرة مع مدربين
                عالميين، وتقييم شخصي لكل مهارة.
              </p>
              <div className="flex flex-col items-center gap-4 md:flex-row-reverse">
                <a
                  href="#signup"
                  className="rounded-full bg-indigo-500 px-8 py-3 text-lg font-semibold text-white transition hover:bg-indigo-400"
                >
                  احجز مقعدك الآن
                </a>
                <a
                  href="#curriculum"
                  className="rounded-full border border-indigo-300/60 px-8 py-3 text-lg font-semibold text-indigo-100 transition hover:border-indigo-200 hover:text-white"
                >
                  استكشف منهج الكورس
                </a>
              </div>
            </div>
            <div className="flex w-full max-w-sm flex-col gap-4 rounded-2xl bg-white/10 p-6 backdrop-blur md:w-auto">
              <span className="text-xs uppercase tracking-[0.4em] text-indigo-200">
                Trailer Highlights
              </span>
              <h2 className="text-2xl font-semibold text-white">
                قصتك مع الإنجليزية تبدأ من هنا
              </h2>
              <p className="text-sm text-indigo-100">
                أكثر من 40 ساعة تفاعلية، 12 مشروع عملي، وشهادة معتمدة عالميًا
                تساعدك على التحدث بثقة خلال 90 يومًا.
              </p>
              <div className="flex items-center gap-4 text-sm text-indigo-200">
                <span className="flex flex-1 flex-col">
                  <span className="font-semibold text-white">+1500</span>
                  متدرب انطلقوا بنجاح
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="font-semibold text-white">90%</span>
                  نسبة رضا المتدربين
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-24 px-6 py-16 md:px-12 lg:px-20">
        <section
          id="curriculum"
          className="grid gap-12 rounded-3xl bg-white/5 p-10 backdrop-blur lg:grid-cols-[1.2fr_1fr]"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">
              محتوى إعلاني يستعرض أقوى لحظات الكورس
            </h2>
            <p className="text-indigo-100">
              الفيديو يضعك داخل تجربة المتدرب: من أول كلمة إلى أول خطاب. مشاهد
              سينمائية، لقطات من جلسات مباشرة، وتفاعل حي يبرز تطور المهارات
              في النطق، الاستماع، والكتابة الأكاديمية.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                {
                  title: "جلسات لايف أسبوعية",
                  description:
                    "لقاءات مع مدربين معتمدين من كامبريدج مع فرص محادثة فورية.",
                },
                {
                  title: "منصة ذكية",
                  description:
                    "ذكاء اصطناعي يصحح نطقك ويقترح مسارات تعلم شخصية.",
                },
                {
                  title: "مشاريع عملية",
                  description:
                    "إعلانات قصيرة، عروض تقديمية، ومحادثات مهنية لتجربة اللغة في مواقف حقيقية.",
                },
                {
                  title: "مجتمع محفّز",
                  description:
                    "تحديات أسبوعية وجلسات دعم جماعية تحافظ على حماسك.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-indigo-200/50 hover:bg-indigo-500/10"
                >
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-indigo-100">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-indigo-500/30 p-8">
            <div>
              <h3 className="text-2xl font-semibold text-white">
                عناصر الفيديو الإعلاني
              </h3>
              <ul className="mt-4 space-y-3 text-indigo-100">
                <li>• مقدمة ملهمة بصوت عربي احترافي</li>
                <li>• عرض قصصي لمتعلمين واقعيين</li>
                <li>• إبراز الشراكات الدولية والاعتمادات</li>
                <li>• دعوة فعل واضحة بموعد الانضمام</li>
              </ul>
            </div>
            <div className="rounded-2xl bg-black/40 p-6 text-center">
              <p className="text-sm text-indigo-200">
                مدة الفيديو: 75 ثانية • صيغة 16:9 و 9:16 • جاهز للعرض على
                يوتيوب، تيك توك، وإنستجرام.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
            <h2 className="text-3xl font-bold text-white">ماذا ستتعلم؟</h2>
            <div className="mt-8 space-y-6">
              {[
                "التحدث بثقة في مقابلات العمل والعروض التقديمية",
                "كتابة رسائل بريد احترافية وتقارير باللغة الإنجليزية",
                "تقوية مهارات الاستماع عبر مواقف واقعية",
                "تحسين النطق باستخدام تمارين صوتية يومية",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-4 rounded-2xl bg-black/40 p-4"
                >
                  <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/30 text-base font-semibold text-indigo-100">
                    ✓
                  </span>
                  <p className="text-indigo-100">{point}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
            <h2 className="text-3xl font-bold text-white">لقطات من الفيديو</h2>
            <p className="text-indigo-100">
              يبدأ الفيديو بلقطة درون لمدينة حديثة، ثم ينتقل إلى متعلمين
              يتلقون دروسًا مباشرة عبر الإنترنت. تُعرض الإحصائيات بطريقة
              حركية، وتنتهي القصة بمشهد حقيقي لطالب يقدم عرضًا باللغة
              الإنجليزية أمام فريقه.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                "01. افتتاحية ملهمة",
                "02. تجربة الطالب",
                "03. تقدم ملموس",
                "04. دعوة للانضمام",
              ].map((shot) => (
                <div
                  key={shot}
                  className="rounded-2xl bg-gradient-to-br from-indigo-500/20 to-indigo-500/40 p-6 text-center text-sm font-semibold text-white"
                >
                  {shot}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="text-3xl font-bold text-white">
                شهادات حقيقية من متدربين
              </h2>
              <div className="mt-8 space-y-6">
                {[
                  {
                    name: "نهى السبيعي",
                    role: "مسؤولة تسويق",
                    quote:
                      "بعد ثلاثة أشهر فقط أصبحت أقدم العروض بالإنجليزية بثقة. الفيديو الإعلاني يعكس بدقة التجربة الواقعية.",
                  },
                  {
                    name: "محمد العتيبي",
                    role: "رائد أعمال",
                    quote:
                      "المحتوى التفاعلي غير فكرتي عن تعلم اللغة. الدعم المستمر جعلني أحقق أهدافي أسرع مما توقعت.",
                  },
                ].map((testimonial) => (
                  <figure
                    key={testimonial.name}
                    className="rounded-2xl bg-black/40 p-6"
                  >
                    <blockquote className="text-sm text-indigo-100">
                      “{testimonial.quote}”
                    </blockquote>
                    <figcaption className="mt-4 text-sm font-semibold text-white">
                      {testimonial.name} • {testimonial.role}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-indigo-500/30 to-indigo-400/20 p-8 text-indigo-100">
              <h3 className="text-2xl font-semibold text-white">
                خطة الدفع المرنة
              </h3>
              <ul className="mt-6 space-y-3 text-sm">
                <li>• استثمار كامل: 499 دولار شامل كل المواد</li>
                <li>• خطة 3 دفعات بدون فوائد</li>
                <li>• استرداد خلال أول 14 يومًا</li>
              </ul>
              <p className="mt-6 text-sm">
                أحجز الآن قبل 15 أبريل لتحصل على جلسة نطق خاصة مجانية مع أحد
                المدربين المعتمدين.
              </p>
            </div>
          </div>
        </section>

        <section
          id="signup"
          className="grid gap-12 rounded-3xl bg-indigo-500/10 p-10 text-center backdrop-blur md:text-right lg:grid-cols-[1.1fr_1fr]"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">
              انضم الآن وابدأ رحلتك
            </h2>
            <p className="text-indigo-100">
              الفريق جاهز لمساعدتك في أي وقت. سجّل بياناتك وسيتواصل معك أحد
              المستشارين خلال 24 ساعة لتحديد مستوى اللغة وتخصيص خطة تناسبك.
            </p>
            <div className="grid gap-4 text-sm text-indigo-100 md:grid-cols-2">
              <span className="rounded-2xl bg-black/40 p-4">
                لقاء تعريفي مجاني قبل الدفع
              </span>
              <span className="rounded-2xl bg-black/40 p-4">
                محتوى حصري عبر تطبيق الهاتف
              </span>
              <span className="rounded-2xl bg-black/40 p-4">
                شهادة مشاركة معتمدة دوليًا
              </span>
              <span className="rounded-2xl bg-black/40 p-4">
                ضمان استرداد لمدة 14 يومًا
              </span>
            </div>
          </div>
          <form className="flex flex-col gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                required
                type="text"
                placeholder="الاسم الكامل"
                className="w-full rounded-full border border-white/10 bg-white/10 px-4 py-3 text-right text-white placeholder:text-indigo-200 focus:border-indigo-300 focus:outline-none"
              />
              <input
                required
                type="email"
                placeholder="البريد الإلكتروني"
                className="w-full rounded-full border border-white/10 bg-white/10 px-4 py-3 text-right text-white placeholder:text-indigo-200 focus:border-indigo-300 focus:outline-none"
              />
            </div>
            <input
              required
              type="tel"
              placeholder="رقم الجوال"
              className="w-full rounded-full border border-white/10 bg-white/10 px-4 py-3 text-right text-white placeholder:text-indigo-200 focus:border-indigo-300 focus:outline-none"
            />
            <select className="w-full rounded-full border border-white/10 bg-white/10 px-4 py-3 text-right text-white focus:border-indigo-300 focus:outline-none">
              <option className="text-black">المستوى الحالي</option>
              <option className="text-black">مبتدئ</option>
              <option className="text-black">متوسط</option>
              <option className="text-black">متقدم</option>
            </select>
            <button
              type="submit"
              className="mt-2 rounded-full bg-indigo-500 px-8 py-3 text-lg font-semibold text-white transition hover:bg-indigo-400"
            >
              أرسل طلبي
            </button>
          </form>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-center text-sm text-indigo-200 md:flex-row md:items-center md:justify-between md:text-right">
          <span>© {new Date().getFullYear()} Fluent Horizons Academy</span>
          <div className="flex items-center justify-center gap-4">
            <a href="mailto:hello@fluenthorizons.com" className="hover:text-white">
              hello@fluenthorizons.com
            </a>
            <a href="https://wa.me/15551234567" className="hover:text-white">
              واتساب مباشر
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
