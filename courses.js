const categories = {
  "web": "تطوير الويب",
  "languages": "لغات البرمجة",
  "data": "البيانات وقواعدها",
  "mobile": "تطبيقات الجوال",
  "tools": "الأدوات والأساسيات"
};

const courses = [
  {
    "id": "html",
    "name": "HTML",
    "mark": "<>",
    "color": "#ff9c76",
    "category": "web",
    "description": "هيكل صفحات الويب",
    "lessons": [
      {
        "title": "عناوين وفقرات وروابط",
        "body": "استخدم العناصر الدلالية لوصف وظيفة المحتوى. يضم عنصر main المحتوى الرئيسي، ويمثّل h1 عنوانه، بينما تربط السمة href الرابط بوجهته.",
        "code": "<main>\n  <h1>مكتبتي</h1>\n  <p>قائمة الكتب المفضلة.</p>\n  <a href=\"books.html\">الكتب</a>\n</main>",
        "quiz": {
          "question": "أي سمة تحدّد وجهة الرابط؟",
          "options": [
            "href",
            "class",
            "lang"
          ],
          "correct": "href"
        }
      },
      {
        "title": "اتجاه الصفحة",
        "body": "عرّف لغة المحتوى باستخدام lang، واضبط اتجاه الكتابة باستخدام dir. في صفحة عربية، ضع القيمتين على عنصر html لتشمل الصفحة كلها.",
        "code": "<html lang=\"ar\" dir=\"rtl\">\n  <!-- محتوى الصفحة -->\n</html>"
      },
      {
        "title": "الصور والنص البديل",
        "body": "تعرض img الصورة من عنوان src. اكتب وصف وظيفتها في alt إذا كانت تنقل معلومة. تحديد العرض والارتفاع يحجز مساحة للصورة قبل وصولها.",
        "code": "<img src=\"map.png\" alt=\"طريق المشي من المحطة إلى المكتبة\" width=\"640\" height=\"360\">",
        "exercise": "أضف صورة تعليمية واختبر هل ينقل وصفها المعلومة عند غياب الصورة."
      },
      {
        "title": "النماذج وحقول الإدخال",
        "body": "يربط تطابق for وid تسمية الحقل به. تحدد name مفتاح القيمة عند الإرسال، وتمنع required إرسال نموذج فارغ.",
        "code": "<form method=\"get\">\n  <label for=\"topic\">الموضوع</label>\n  <input id=\"topic\" name=\"topic\" required>\n  <button type=\"submit\">بحث</button>\n</form>",
        "exercise": "أضف حقلًا من نوع email وتحقّق من أن المتصفح يرفض عنوانًا بلا علامة @."
      },
      {
        "title": "الجداول والرؤوس",
        "body": "يصف caption غرض الجدول. استخدم th لرؤوس البيانات مع scope لربط الرأس بعمود أو صف. يسهّل هذا قراءة الجدول باستخدام قارئ الشاشة.",
        "code": "<table>\n  <caption>مواعيد الدروس</caption>\n  <tr><th scope=\"col\">اليوم</th><th scope=\"col\">المسار</th></tr>\n  <tr><td>الأحد</td><td>HTML</td></tr>\n</table>",
        "exercise": "أضف صفًا ثانيًا وعمودًا للوقت مع رأس مناسب."
      },
      {
        "title": "تجميع الحقول في نموذج طويل",
        "body": "استخدم fieldset لجمع حقول مرتبطة تحت عنوان legend. يوضح هذا السياق للمستخدم عندما تتكرر أسماء مثل «المدينة» في أكثر من قسم.",
        "code": "<fieldset>\n  <legend>عنوان المراسلة</legend>\n  <label for=\"city\">المدينة</label>\n  <input id=\"city\" name=\"city\" autocomplete=\"address-level2\">\n</fieldset>",
        "exercise": "أضف مجموعة لعنوان آخر واجعل لكل حقل معرّفًا مستقلًا."
      },
      {
        "title": "وسائط الشاشة الصغيرة",
        "body": "اختر صورًا مناسبة للمساحات المختلفة باستخدام picture. يفحص المتصفح source بالترتيب ويستخدم img مصدرًا بديلًا ووصفًا للصورة.",
        "code": "<picture>\n  <source media=\"(min-width: 45em)\" srcset=\"campus-wide.webp\">\n  <img src=\"campus-small.webp\" alt=\"مدخل مبنى التدريب\">\n</picture>",
        "exercise": "بدّل عرض النافذة وتحقق من تبدّل مصدر الصورة."
      },
      {
        "title": "مستند HTML من البداية",
        "body": "يُعلن doctype استخدام قواعد HTML الحديثة. خصّص head للمعلومات مثل الترميز والعنوان وإعدادات العرض. ضع ما يراه الزائر داخل body.",
        "code": "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>دليل الحي</title>\n</head>\n<body><main><h1>دليل الحي</h1></main></body>\n</html>",
        "exercise": "احفظ المثال باسم index.html وغيّر عنوان التبويب دون تغيير عنوان الصفحة."
      },
      {
        "title": "القوائم والتنقل داخل الصفحة",
        "body": "تصف ol مجموعة مرتبة مثل خطوات التثبيت، وتصف ul مجموعة غير مرتبة. يشير الرابط الذي يبدأ بـ# إلى معرّف عنصر في الوثيقة نفسها.",
        "code": "<nav aria-label=\"في هذه الصفحة\">\n  <ul><li><a href=\"#tools\">الأدوات</a></li></ul>\n</nav>\n<section id=\"tools\"><h2>الأدوات</h2>\n  <ol><li>افتح المحرّر</li><li>أنشئ ملفًا</li></ol>\n</section>",
        "exercise": "أضف رابطًا لقسم آخر واجعله يصل إلى معرّف مختلف."
      },
      {
        "title": "مقاطع الفيديو والتسميات التوضيحية",
        "body": "يظهر controls أدوات التشغيل الأصلية. يربط track ملف WebVTT بالتسميات النصية. ضع خيارًا احتياطيًا داخل العنصر إذا لم يتمكن المتصفح من تشغيل الفيديو.",
        "code": "<video controls width=\"480\" preload=\"metadata\">\n  <source src=\"intro.mp4\" type=\"video/mp4\">\n  <track src=\"intro-ar.vtt\" kind=\"captions\" srclang=\"ar\" label=\"العربية\" default>\n  <a href=\"intro.mp4\">نزّل المقدمة</a>\n</video>",
        "exercise": "أنشئ ملفًا يبدأ بـWEBVTT وأضف فيه جملة تظهر خلال أول ثانيتين."
      },
      {
        "title": "حقول الإدخال المقيدة وحدود التحقق",
        "body": "تساعد خصائص min وmax وstep على توضيح القيم المقبولة. يصلح التحقق في المتصفح لتجربة المستخدم، ويعيد الخادم مراجعة المدخلات عند استقبالها.",
        "code": "<form>\n  <label for=\"seats\">عدد المقاعد</label>\n  <input id=\"seats\" name=\"seats\" type=\"number\" min=\"1\" max=\"6\" step=\"1\" required>\n  <button>احجز</button>\n</form>",
        "exercise": "جرّب القيمة صفرًا والعدد 2.5، ثم تحقق من أثر تعديل step."
      },
      {
        "title": "نص قابل للتوسيع باستخدام details",
        "body": "يمنح details عنصرًا قابلًا للفتح، وتصف summary ما سيظهر عند التوسيع. تصلح هذه البنية للأسئلة المتكررة وتعمل بلوحة المفاتيح دون برمجة الحدث.",
        "code": "<details>\n  <summary>كم يستغرق التمرين؟</summary>\n  <p>يستغرق حوالي عشر دقائق.</p>\n</details>",
        "exercise": "أضف سؤالين واجعل واحدًا مفتوحًا مبدئيًا باستخدام open."
      },
      {
        "title": "مشروع ختامي: صفحة ورشة برمجة",
        "body": "ستبني صفحة عربية لورشة HTML تتضمن تنقّلًا داخليًا وبرنامجًا زمنيًا ونموذج حجز تجريبيًا. ابدأ بتعريف بنية الوثيقة، وأضف محتوى الأقسام قبل بناء النموذج. يعرض النموذج تحقق المتصفح ويضيف الحقول إلى عنوان الصفحة باستخدام GET.",
        "code": "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>ورشة البرمجة للمبتدئين</title>\n</head>\n<body>\n  <a href=\"#content\">انتقل إلى المحتوى</a>\n  <header>\n    <h1>ورشة البرمجة للمبتدئين</h1>\n    <nav aria-label=\"أقسام الورشة\">\n      <ul>\n        <li><a href=\"#schedule\">البرنامج</a></li>\n        <li><a href=\"#registration\">الحجز</a></li>\n        <li><a href=\"#questions\">الأسئلة</a></li>\n      </ul>\n    </nav>\n  </header>\n  <main id=\"content\" tabindex=\"-1\">\n    <p>تعلّم بنية HTML وأنشئ أول صفحة عربية خلال ساعتين.</p>\n    <section id=\"schedule\">\n      <h2>البرنامج</h2>\n      <table>\n        <caption>جدول ورشة يوم السبت</caption>\n        <thead><tr><th scope=\"col\">الوقت</th><th scope=\"col\">الموضوع</th></tr></thead>\n        <tbody>\n          <tr><th scope=\"row\"><time datetime=\"10:00\">10:00</time></th><td>بنية الصفحة</td></tr>\n          <tr><th scope=\"row\"><time datetime=\"11:00\">11:00</time></th><td>النماذج</td></tr>\n        </tbody>\n      </table>\n    </section>\n    <section id=\"registration\">\n      <h2>حجز تجريبي</h2>\n      <form method=\"get\">\n        <fieldset>\n          <legend>بيانات الحجز</legend>\n          <p><label for=\"name\">الاسم</label> <input id=\"name\" name=\"name\" autocomplete=\"name\" required></p>\n          <p><label for=\"seats\">المقاعد</label> <input id=\"seats\" name=\"seats\" type=\"number\" min=\"1\" max=\"4\" value=\"1\" required></p>\n        </fieldset>\n        <button type=\"submit\">جرّب الحجز</button>\n      </form>\n    </section>\n    <section id=\"questions\">\n      <h2>الأسئلة المتكررة</h2>\n      <details><summary>هل أحتاج إلى خبرة سابقة؟</summary><p>تبدأ الورشة من إنشاء أول ملف.</p></details>\n    </section>\n  </main>\n</body>\n</html>",
        "exercise": "أضف ورشة ثانية إلى البرنامج، واجعل الحجز يتيح اختيار الورشة. اختبر المسار كاملًا دون استخدام الفأرة.",
        "project": {
          "filename": "workshop.html",
          "launch": "احفظ المثال باسم index.html وافتحه في المتصفح. يعمل من ملف واحد دون تثبيت أي حزم.",
          "steps": [
            "أنشئ مستندًا بترميز UTF-8 واضبط اللغة والاتجاه. ضع المحتوى الأساسي داخل main.",
            "اجعل رابط التخطي أول عنصر يظهر عند التنقّل بـTab. اربط كل رابط في nav بمعرّف قسم موجود.",
            "ضع عنوانًا لجدول البرنامج، وعيّن نطاق رؤوس البيانات. اربط كل حقل في النموذج بتسميته وحدود الإدخال.",
            "اختبر الحجز بقيم ناقصة ثم بقيم سليمة. يرسل المثال الطلب للصفحة نفسها دون تخزين الحجز."
          ],
          "expected": "تتنقل الروابط إلى الأقسام. اختيار 0 مقعد أو ترك الاسم فارغًا يمنع الإرسال. عند إدخال الاسم نور واختيار مقعدين يظهر معامل seats=2 في عنوان صفحة التجربة."
        }
      }
    ],
    "units": [
      {
        "title": "بناء الصفحة وتحديد بنيتها",
        "goal": "أنشئ مستندًا عربيًا صحيحًا ونظّم أقسامه وعناوينه وتنقّله.",
        "lessons": [
          7,
          0,
          1,
          8
        ]
      },
      {
        "title": "الصور والوسائط والبيانات",
        "goal": "اعرض الصور والفيديو والجداول بعناصر تصف محتواها ويمكن التنقل فيها.",
        "lessons": [
          2,
          6,
          4,
          9
        ]
      },
      {
        "title": "النماذج والعناصر التفاعلية",
        "goal": "اربط التسميات بالحقول واضبط قيود الإدخال واستخدم العناصر التفاعلية الأصلية.",
        "lessons": [
          3,
          5,
          10,
          11
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "اجمع البنية والنماذج والتنقل في صفحة ورشة عربية واحدة.",
        "lessons": [
          12
        ]
      }
    ]
  },
  {
    "id": "css",
    "name": "CSS",
    "mark": "#",
    "color": "#93aaff",
    "category": "web",
    "description": "تنسيق صفحات الويب",
    "lessons": [
      {
        "title": "المحدّدات والخصائص",
        "body": "تتألف القاعدة من محدّد يختار العناصر وخصائص تغيّر مظهرها. النقطة قبل اسم الصنف تستهدف عناصر تحمل هذا الصنف.",
        "code": ".notice {\n  color: #d6fce8;\n  background: #18352d;\n  padding: 1rem;\n}",
        "quiz": {
          "question": "أي محدّد يختار العناصر ذات الصنف notice؟",
          "options": [
            "#notice",
            "notice",
            ".notice"
          ],
          "correct": ".notice"
        }
      },
      {
        "title": "شبكات مرنة",
        "body": "تُنشئ Grid أعمدة وصفوفًا. في المثال تمتلئ المساحة بأعمدة مرنة، ويتغيّر عددها مع عرض الحاوية.",
        "code": ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));\n  gap: 1rem;\n}"
      },
      {
        "title": "الصندوق والمسافات",
        "body": "يحيط padding بالمحتوى من الداخل، وتفصل margin العنصر عمّا حوله. مع border-box يكون العرض المعلن شاملًا للحواف والحشو.",
        "code": ".note {\n  box-sizing: border-box;\n  width: min(100%, 24rem);\n  padding: 1rem;\n  margin-block: 1rem;\n  border: 1px solid currentColor;\n}",
        "exercise": "غيّر الحشو إلى 2rem وراقب بقاء عرض البطاقة الإجمالي ثابتًا."
      },
      {
        "title": "توزيع العناصر باستخدام Flexbox",
        "body": "يجعل display: flex الأب مسؤولًا عن ترتيب أبنائه. افصلهم بـ gap واسمح بالتفافهم مع flex-wrap.",
        "code": ".tools {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: .75rem;\n}",
        "exercise": "أضف ستة أزرار وضيّق النافذة حتى ينتقل بعضها إلى الصف التالي."
      },
      {
        "title": "استعلامات الوسائط والحركة",
        "body": "غيّر التخطيط حسب المساحة المتاحة. يتيح prefers-reduced-motion تقليل الحركة عندما يطلب المستخدم ذلك من إعدادات جهازه.",
        "code": ".layout { display: block; }\n@media (min-width: 50rem) {\n  .layout { display: grid; grid-template-columns: 16rem 1fr; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .menu { transition: none; }\n}",
        "exercise": "قارن التخطيط بعرضي 360 و1024 بكسل."
      },
      {
        "title": "الخصائص المخصصة وتوحيد الألوان",
        "body": "عرّف قيمة باستخدام اسم يبدأ بشرطتين. تقرأ var القيمة الموروثة أو تستخدم قيمة احتياطية إذا لم تجدها. ضع القيم المشتركة في :root وأعد تعريف ما يختلف في سياق محدد.",
        "code": ":root { --accent: #72ecc2; }\n.panel { --accent: #93aaff; }\n.panel a { color: var(--accent, white); }",
        "exercise": "أنشئ حاويتين بألوان مختلفة دون تكرار قاعدة تنسيق الرابط."
      },
      {
        "title": "الحالات وتركيز لوحة المفاتيح",
        "body": "يظهر :focus-visible عادةً عند تنقّل المستخدم بلوحة المفاتيح. اعرض إطارًا واضحًا يفصل العنصر المركّز عن محيطه، ثم جرّب التبويب عبر الأزرار.",
        "code": "button:focus-visible {\n  outline: 3px solid #72ecc2;\n  outline-offset: 4px;\n}",
        "exercise": "استخدم المفتاح Tab لاختبار كل زر وراجع التباين مع الخلفية."
      },
      {
        "title": "التتابع وأولوية القواعد",
        "body": "إذا استوى أصل القاعدتين وطبقتهما، يتقدّم المحدد الأكثر خصوصية، ثم القاعدة التي تظهر لاحقًا عند التعادل. افحص لوحة الأنماط في أدوات المطور لفهم السبب.",
        "code": ".summary { color: teal; }\nmain .summary { color: purple; }\n.summary { color: orange; }",
        "exercise": "حدّد لون .summary داخل main قبل التشغيل، ثم اختبرها خارجه."
      },
      {
        "title": "الخطوط وتنسيق القراءة",
        "body": "اختر بدائل خط متاحة، واجعل ارتفاع السطر نسبة من حجم الخط. يساعد الحد الأقصى لعرض الفقرة على القراءة في الشاشات العريضة. جرّب الوحدة rem لتوحيد القياس مع حجم الخط الأساسي.",
        "code": ".chapter {\n  font: 1.125rem/1.75 system-ui, sans-serif;\n  max-inline-size: 38rem;\n  margin-inline: auto;\n}",
        "exercise": "كبّر الخط في إعدادات المتصفح وتحقق من استمرار تدفق الفقرة."
      },
      {
        "title": "التموضع والطبقات",
        "body": "ينتقل العنصر ذو position:absolute خارج التدفق العادي. اربط مرجعه بحاوية لها position:relative. تفيد الخصائص المنطقية inset-inline وinset-block في واجهات اتجاهها قابل للتغيير.",
        "code": ".card { position: relative; }\n.card .status {\n  position: absolute;\n  inset-block-start: .5rem;\n  inset-inline-end: .5rem;\n}",
        "exercise": "جرّب dir=rtl وdir=ltr على الحاوية وراقب مكان الشارة."
      },
      {
        "title": "التدرج بين عرضَي الشاشة",
        "body": "تختار clamp قيمة مرنة بين حدين. يفيد هذا في العناوين التي يجب أن تتكيف مع العرض مع ضمان حد أدنى وأقصى.",
        "code": ".hero-title { font-size: clamp(1.75rem, 4vw + .5rem, 3.25rem); }\n.layout { padding-inline: clamp(.75rem, 3vw, 3rem); }",
        "exercise": "امتحن القياس على نافذة ضيقة وعريضة، وحدّد متى يعمل الحد الأدنى."
      },
      {
        "title": "الانتقالات والحركة المفضّلة",
        "body": "تربط transition بين حالتين عند تغيّر خاصية. اذكر الخصائص التي تريد تحريكها تحديدًا. خفّف الحركة عند تفضيل المستخدم كما في المثال.",
        "code": ".tag { transition: transform .18s ease; }\n.tag:hover, .tag:focus-visible { transform: translateY(-2px); }\n@media (prefers-reduced-motion: reduce) {\n  .tag { transition: none; }\n  .tag:hover, .tag:focus-visible { transform: none; }\n}",
        "exercise": "طبّق المثال على زر، ثم فعّل تفضيل تقليل الحركة وقارن الاستجابة."
      },
      {
        "title": "نسبة الأبعاد وقصّ الصور",
        "body": "يحجز aspect-ratio صندوقًا بنسبة متوقعة. تملأ cover الصندوق مع الحفاظ على تناسب الصورة، وقد تُقص الأطراف. يمكنك تحريك منطقة التركيز بـ object-position.",
        "code": ".thumbnail {\n  inline-size: 100%;\n  aspect-ratio: 16 / 9;\n  object-fit: cover;\n  object-position: center 35%;\n}",
        "exercise": "ضع صورتين عموديتين واختبر موضع الجزء الظاهر منهما."
      },
      {
        "title": "مشروع ختامي: تصميم دليل نشاطات متجاوب",
        "body": "ستصمّم بطاقات تعرض نشاطات مختلفة. يعمل التخطيط بعمود واحد على الشاشات الصغيرة ويتوسّع عند توفر المساحة. ستستخدم متغيّرات الألوان وGrid وFlexbox، وتختبر تركيز لوحة المفاتيح في الواجهة.",
        "code": "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>دليل النشاطات</title>\n<style>\n  :root { --ink: #f0f5f4; --panel: #202a2f; --accent: #8de4c7; }\n  * { box-sizing: border-box; }\n  body { margin: 0; font: 1rem/1.6 system-ui, sans-serif; color: var(--ink); background: #101719; }\n  main { margin-inline: auto; max-width: 68rem; padding: clamp(1rem, 4vw, 3rem); }\n  h1 { font-size: clamp(1.9rem, 5vw, 3.3rem); margin-block: 0 .5rem; }\n  nav { display: flex; flex-wrap: wrap; gap: .6rem; margin-block: 1rem; }\n  a { color: var(--accent); text-underline-offset: .25em; }\n  a:focus-visible { outline: 3px solid #ffd685; outline-offset: 4px; }\n  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: .9rem; }\n  article { padding: 1rem; min-width: 0; border-radius: .8rem; background: var(--panel); overflow-wrap: anywhere; }\n  article h2 { margin-block: 0 .5rem; }\n  .label { color: var(--accent); }\n  @media (prefers-reduced-motion: no-preference) {\n    article { transition: background-color .2s; }\n    article:hover, article:target { background: #304047; }\n  }\n</style>\n<main>\n  <h1>دليل النشاطات</h1>\n  <nav aria-label=\"النشاطات\">\n    <a href=\"#reading\">القراءة</a><a href=\"#walking\">المشي</a><a href=\"#coding\">البرمجة</a>\n  </nav>\n  <div class=\"grid\">\n    <article id=\"reading\"><h2>نادي القراءة</h2><p>نقرأ فصلًا ونناقشه.</p><p class=\"label\">السبت</p></article>\n    <article id=\"walking\"><h2>جولة مشي</h2><p>نتعرّف إلى طرق الحي.</p><p class=\"label\">الأحد</p></article>\n    <article id=\"coding\"><h2>تدريب برمجي</h2><p>نصمم صفحة صغيرة في مجموعات.</p><p class=\"label\">الاثنين</p></article>\n  </div>\n</main>\n</html>",
        "exercise": "أضف بطاقة رابعة بوصف طويل. تأكّد من التفاف الروابط على الهاتف، ثم بدّل لون العلامة من مكان واحد باستخدام المتغيّر --accent.",
        "project": {
          "filename": "activities.html",
          "launch": "احفظ الشفرة باسم activities.html وافتحها في المتصفح. جرّب عرضَي 360 و1024 بكسل.",
          "steps": [
            "اعمل أولًا ببنية HTML واضحة ومقروءة من دون CSS. أضف عنوانًا لكل بطاقة وقائمة تنقّل في أعلى الصفحة.",
            "اضبط عرض المحتوى والحشو وحجم الخط باستخدام قيم مرنة. استعمل Grid لتوزيع البطاقات وFlexbox لتوزيع روابط التنقل.",
            "اختبر كل رابط باستخدام Tab، واضبط الحركة داخل media query يحترم تفضيل تقليل الحركة."
          ],
          "expected": "تظهر بطاقة واحدة في الصف عند عرض 360 بكسل وثلاث بطاقات عند 1024 بكسل. يظهر إطار أصفر عند التركيز باستخدام Tab، ولا يظهر شريط تمرير أفقي."
        }
      }
    ],
    "units": [
      {
        "title": "القواعد والصندوق والنص",
        "goal": "افهم لماذا يفوز محدّد على آخر، واضبط أحجام العناصر وقراءة النص.",
        "lessons": [
          0,
          7,
          2,
          8,
          5
        ]
      },
      {
        "title": "توزيع العناصر والتجاوب",
        "goal": "اختر Flexbox أو Grid بحسب العلاقة بين العناصر، وكيّف التخطيط مع المساحة.",
        "lessons": [
          3,
          1,
          9,
          4,
          10
        ]
      },
      {
        "title": "الصور والتركيز والحركة",
        "goal": "اضبط نسبة الصور وتأكد من ظهور تركيز لوحة المفاتيح واحترام تفضيلات الحركة.",
        "lessons": [
          12,
          6,
          11
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "صمّم صفحة نشاطات تتكيّف مع الهاتف وسطح المكتب.",
        "lessons": [
          13
        ]
      }
    ]
  },
  {
    "id": "js",
    "name": "JavaScript",
    "mark": "JS",
    "color": "#f3d667",
    "category": "web",
    "description": "التفاعل في صفحات الويب",
    "lessons": [
      {
        "title": "الدوال وإرجاع القيم",
        "body": "تستقبل الدالة مدخلات ويمكنها إرجاع قيمة باستخدام return. استدعِ الدالة باسمها وأرسل القيم بين القوسين.",
        "code": "function total(price, quantity) {\n  return price * quantity;\n}\nconsole.log(total(7, 3)); // 21",
        "quiz": {
          "question": "ما ناتج هذا المثال؟",
          "options": [
            "73",
            "21",
            "10"
          ],
          "correct": "21"
        }
      },
      {
        "title": "أحداث النقر",
        "body": "تتيح addEventListener تنفيذ دالة عند حدوث تفاعل. يغيّر هذا المثال نص الزر عند النقر عليه، بافتراض وجوده في الصفحة.",
        "code": "const button = document.querySelector(\"button\");\nbutton.addEventListener(\"click\", () => {\n  button.textContent = \"تم\";\n});"
      },
      {
        "title": "التحويل والتصفية",
        "body": "تختار filter العناصر التي تحقق الشرط. وتستخدم map لتحويل عناصر النتيجة إلى قيم أخرى دون تغيير المصفوفة الأصلية.",
        "code": "const orders = [{ id: 1, paid: true }, { id: 2, paid: false }];\nconst paidIds = orders.filter(order => order.paid).map(order => order.id);\nconsole.log(paidIds); // [1]",
        "exercise": "أضف طلبًا مدفوعًا برقم 3 وتوقّع شكل الناتج."
      },
      {
        "title": "تحديث الصفحة باستخدام DOM",
        "body": "تختار querySelector أول عنصر يطابق المحدّد. استخدم textContent لإدراج إدخال المستخدم كنص عادي، حتى إذا احتوى علامات HTML.",
        "code": "const input = document.querySelector(\"#nickname\");\nconst preview = document.querySelector(\"#preview\");\ninput.addEventListener(\"input\", () => {\n  preview.textContent = input.value;\n});",
        "exercise": "أنشئ حقلًا ومعاينة بالمعرّفين المذكورين وجرّب كتابة <b> كنص."
      },
      {
        "title": "الطلبات غير المتزامنة",
        "body": "انتظر الاستجابة باستخدام await، ثم افحص ok قبل قراءة JSON. يعالج catch فشل الاتصال أو الرد غير الناجح أو البيانات التالفة. شغّل المثال عبر خادم محلي وضع items.json بجوار الصفحة.",
        "code": "async function loadItems() {\n  try {\n    const response = await fetch(\"./items.json\");\n    if (!response.ok) throw new Error(String(response.status));\n    console.log(await response.json());\n  } catch (error) {\n    console.warn(\"تعذّر التحميل:\", error.message);\n  }\n}\nloadItems();",
        "exercise": "أنشئ items.json ثم غيّر اسم الملف لتجربة مسار الخطأ."
      },
      {
        "title": "مشروع قائمة مهام",
        "body": "افصل البيانات عن عرضها. تخزّن localStorage نصًا يعاد قراءته في المتصفح نفسه. افترض وجود قائمة بالمعرّف tasks وأضف إليها المهام كنص.",
        "code": "const list = document.querySelector(\"#tasks\");\nconst tasks = JSON.parse(localStorage.getItem(\"tasks\") ?? \"[]\");\nfunction addTask(title) {\n  tasks.push(title);\n  localStorage.setItem(\"tasks\", JSON.stringify(tasks));\n  render();\n}\nfunction render() {\n  list.replaceChildren(...tasks.map(title => {\n    const row = document.createElement(\"li\");\n    row.textContent = title;\n    return row;\n  }));\n}\nrender();",
        "exercise": "اربط addTask بنموذج وأضف مهمة ثم أعد فتح الصفحة للتحقق من حفظها."
      },
      {
        "title": "المجموعات ومنع التكرار",
        "body": "تحتفظ Set بكل قيمة مميزة مرة واحدة. يسمح الانتشار داخل مصفوفة بالعودة إلى مصفوفة بعد إزالة التكرارات، في ترتيب أول ظهور لكل عنصر.",
        "code": "const topics = [\"CSS\", \"Git\", \"CSS\", \"Python\"];\nconst unique = [...new Set(topics)];\nconsole.log(unique);",
        "exercise": "أضف \"css\" بحروف صغيرة واختبر هل تعتبر قيمة مختلفة."
      },
      {
        "title": "وحدات JavaScript",
        "body": "تُصدر الوحدة دوالًا أو قيمًا يستخدمها ملف آخر. شغّل الصفحة بخادم محلي وحمّل نقطة البداية بعنصر script نوعه module حتى يعمل الاستيراد النسبي.",
        "code": "// totals.js\nexport const sum = (values) => values.reduce((total, n) => total + n, 0);\n\n// app.js\nimport { sum } from \"./totals.js\";\nconsole.log(sum([2, 4, 8]));",
        "exercise": "أضف دالة لحساب المتوسط واذكر حالة القائمة الفارغة."
      },
      {
        "title": "تنسيق الأرقام حسب اللغة",
        "body": "تستخدم Intl.NumberFormat قواعد اللغة لتنسيق الأعداد. يعرض style: percent نسبة العدد بعد ضربه في 100، ولذلك يعبّر 0.75 عن 75٪.",
        "code": "const percent = new Intl.NumberFormat(\"ar-EG\", { style: \"percent\" });\nconsole.log(percent.format(0.75));",
        "exercise": "قارن تنسيق النسبة نفسها بلغتين واضبط الحد الأقصى للمنازل العشرية."
      },
      {
        "title": "المتغيرات والأنواع والقيم",
        "body": "استخدم const إذا بقي الارتباط بالاسم ثابتًا، وlet إذا كنت ستعيد الإسناد. تميّز typeof بين النص والعدد والقيمة المنطقية.",
        "code": "const title = \"لوحة المهام\";\nlet pending = 2;\npending += 1;\nconsole.log(typeof title, typeof pending, pending);",
        "exercise": "أضف حالة منطقية باسم isReady وتوقّع نتيجة typeof."
      },
      {
        "title": "النصوص والمقارنة الشرطية",
        "body": "تحذف trim المسافات الطرفية. تقارن === بين القيم من دون تحويل نوعها. افصل فحص الفراغ عن مسألة كتابة النص في الواجهة.",
        "code": "function label(raw) {\n  const text = raw.trim();\n  return text === \"\" ? \"بدون عنوان\" : text;\n}\nconsole.log(label(\"  دليل  \"));",
        "exercise": "اختبر \"\" و\"   \" و\"0\" وفسّر الفرق في النتائج."
      },
      {
        "title": "الحلقات والتجميع",
        "body": "تمر for…of على القيم في مصفوفة مرتبة. استخدم مجمّعًا يبدأ من صفر لحساب المجموع، وcontinue لتجاوز عنصر لا يحقق الشرط.",
        "code": "const scores = [7, 11, 0, 13];\nlet total = 0;\nfor (const score of scores) {\n  if (score === 0) continue;\n  total += score;\n}\nconsole.log(total);",
        "exercise": "احسب عدد العلامات المقبولة أيضًا واعرض المتوسط إن كان العدد أكبر من صفر."
      },
      {
        "title": "الكائنات والتفكيك",
        "body": "يجمع الكائن خصائص مرتبطة معًا. يسمح التفكيك بانتقاء خصائص بأسمائها ويتيح قيمة افتراضية عندما تكون الخاصية undefined.",
        "code": "const course = { title: \"Web\", duration: 12 };\nconst { title, duration, published = false } = course;\nconsole.log(title, duration, published);",
        "exercise": "أضف خاصية published وتحقق من أنها تتقدم على القيمة الافتراضية."
      },
      {
        "title": "تمرير الأحداث من حاوية واحدة",
        "body": "ينتقل حدث النقر من الزر إلى آبائه. اربط معالجًا بالحاوية واستعمل closest لالتقاط الزر المناسب حتى إذا نقر المستخدم على عنصر داخله.",
        "code": "const list = document.querySelector(\"#catalog\");\nlist.addEventListener(\"click\", (event) => {\n  const button = event.target.closest(\"button[data-id]\");\n  if (button && list.contains(button)) console.log(button.dataset.id);\n});",
        "exercise": "أضف أزرارًا إلى #catalog بعد ربط الحدث وتحقق من عملها."
      },
      {
        "title": "التعامل مع عدة وعود",
        "body": "تنتظر Promise.all نجاح كل الوعود وتعيد النتائج بنفس ترتيب المدخلات. إذا فشل أحدها فترفض المجموعة. استخدم allSettled عندما يفيد عرض النتائج المتاحة فقط.",
        "code": "const results = await Promise.all([Promise.resolve(\"HTML\"), Promise.resolve(\"CSS\")]);\nconsole.log(results.join(\" + \"));",
        "exercise": "حوّل إحدى العمليتين إلى رفض وقارن سلوك all مع allSettled داخل وحدة JavaScript."
      },
      {
        "title": "اختبار دالة في Node.js",
        "body": "يدعم Node.js اختبارات بسيطة عبر node:test. اجعل دالة الحساب مستقلة عن DOM حتى يمكنك اختبارها بقيم ومدخلات مختلفة.",
        "code": "import test from \"node:test\";\nimport assert from \"node:assert/strict\";\nconst total = (price, units) => price * units;\ntest(\"zero units\", () => assert.equal(total(8, 0), 0));",
        "exercise": "احفظ الشفرة في total.test.mjs وشغّل node --test ثم أضف حالة بعدد موجب."
      },
      {
        "title": "مشروع ختامي: قائمة مهام تعمل وتحفظ البيانات",
        "body": "ستنشئ تطبيق مهام يضيف عناصر ويغيّر حالة اكتمالها ويحذفها. تُعرض البيانات من مصفوفة واحدة ويحاول التطبيق حفظها في المتصفح. يظل التفاعل متاحًا في الجلسة الحالية إذا منع المتصفح الوصول إلى التخزين.",
        "code": "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>قائمة مهامي</title>\n<main>\n  <h1>قائمة مهامي</h1>\n  <form id=\"task-form\">\n    <label for=\"title\">اسم المهمة</label>\n    <input id=\"title\" required maxlength=\"100\">\n    <button>أضف المهمة</button>\n  </form>\n  <p id=\"count\"></p>\n  <p id=\"status\" role=\"status\"></p>\n  <ul id=\"tasks\"></ul>\n</main>\n<script>\nconst form = document.querySelector(\"#task-form\");\nconst field = document.querySelector(\"#title\");\nconst list = document.querySelector(\"#tasks\");\nconst count = document.querySelector(\"#count\");\nconst status = document.querySelector(\"#status\");\nconst key = \"academy.tasks.v1\";\nlet tasks = [];\n\ntry {\n  const saved = JSON.parse(localStorage.getItem(key) ?? \"[]\");\n  if (Array.isArray(saved)) {\n    tasks = saved.filter(item => item && typeof item.id === \"string\" &&\n      typeof item.title === \"string\" && typeof item.done === \"boolean\");\n  }\n} catch {\n  status.textContent = \"تعذّر استعادة المهام المحفوظة.\";\n}\n\nfunction render() {\n  count.textContent = \"المكتملة: \" + tasks.filter(task => task.done).length + \" من \" + tasks.length;\n  list.replaceChildren(...tasks.map(task => {\n    const row = document.createElement(\"li\");\n    const label = document.createElement(\"label\");\n    const check = document.createElement(\"input\");\n    check.type = \"checkbox\";\n    check.checked = task.done;\n    check.setAttribute(\"aria-label\", \"إكمال \" + task.title);\n    check.addEventListener(\"change\", () => {\n      task.done = check.checked;\n      save(\"تم تحديث المهمة.\");\n      count.textContent = \"المكتملة: \" + tasks.filter(entry => entry.done).length + \" من \" + tasks.length;\n    });\n    label.append(check, \" \" + task.title);\n    const remove = document.createElement(\"button\");\n    remove.type = \"button\";\n    remove.textContent = \"حذف\";\n    remove.setAttribute(\"aria-label\", \"حذف \" + task.title);\n    remove.addEventListener(\"click\", () => {\n      tasks = tasks.filter(entry => entry.id !== task.id);\n      save(\"تم حذف المهمة.\");\n      render();\n      field.focus();\n    });\n    row.append(label, \" \", remove);\n    return row;\n  }));\n}\n\nfunction save(message) {\n  try {\n    localStorage.setItem(key, JSON.stringify(tasks));\n    status.textContent = message;\n  } catch {\n    status.textContent = message + \" تعذّر حفظ التغييرات بعد إغلاق الصفحة.\";\n  }\n}\n\nform.addEventListener(\"submit\", event => {\n  event.preventDefault();\n  const title = field.value.trim();\n  if (!title) {\n    status.textContent = \"اكتب اسمًا للمهمة.\";\n    field.focus();\n    return;\n  }\n  const id = typeof crypto.randomUUID === \"function\" ? crypto.randomUUID() :\n    Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(16)).join(\"-\");\n  tasks.push({ id, title, done: false });\n  save(\"تمت إضافة المهمة.\");\n  render();\n  form.reset();\n  field.focus();\n});\n\nrender();\n</script>\n</html>",
        "exercise": "أضف زرًا لتصفية المهام غير المكتملة دون حذف المهام المكتملة من المصفوفة أو التخزين.",
        "project": {
          "filename": "tasks.html",
          "launch": "احفظ المثال باسم tasks.html وافتحه. لاختبار الحفظ بشكل موثوق استخدم خادم ملفات محليًا، وأعد التحميل من العنوان نفسه.",
          "steps": [
            "ابدأ بنموذج إضافة وقائمة فارغة ورسالة حالة. خزّن العناصر في مصفوفة، واجعل لكل عنصر معرّفًا مستقلًا.",
            "اكتب render لتعيد بناء القائمة باستخدام createElement وtextContent. اقرأ إدخال المستخدم كنص فقط.",
            "حوّل كل تغيير إلى تحديث للمصفوفة، ثم احفظها وأعد عرضها. تحقّق من بنية البيانات عند قراءتها لتفادي تعطل الصفحة.",
            "أضف مهمتين، وأكمل واحدة، واحذف الثانية. أعد تحميل الصفحة وتأكد من استرجاع الأولى مكتملة."
          ],
          "expected": "يظهر عدّاد المهام المكتملة. يمنع البرنامج إضافة اسم فارغ بعد حذف المسافات. إذا كان التخزين متاحًا، تبقى حالة المهمة بعد إعادة التحميل."
        }
      }
    ],
    "units": [
      {
        "title": "القيم والتحكم في تدفق البرنامج",
        "goal": "عرّف المتغيرات، واكتب شروطًا وحلقات ودوال تختبرها بقيم صغيرة.",
        "lessons": [
          9,
          10,
          11,
          0
        ]
      },
      {
        "title": "الكائنات والمجموعات والتحويل",
        "goal": "مثّل البيانات، وصفِّ المصفوفات، وأزل التكرار واعرض الأعداد حسب اللغة.",
        "lessons": [
          12,
          2,
          6,
          8
        ]
      },
      {
        "title": "الواجهة والأحداث والعمليات غير المتزامنة",
        "goal": "اربط البيانات بالصفحة، واستجب لتفاعل المستخدم، وتعامل مع نتائج الطلبات وأخطائها.",
        "lessons": [
          3,
          1,
          13,
          7,
          4,
          14
        ]
      },
      {
        "title": "الحفظ والاختبار والمشروع",
        "goal": "احفظ حالة التطبيق واختبر الحسابات وابنِ قائمة مهام كاملة.",
        "lessons": [
          5,
          15,
          16
        ]
      }
    ]
  },
  {
    "id": "python",
    "name": "Python",
    "mark": "Py",
    "color": "#86b8ff",
    "category": "languages",
    "description": "برمجة عامة وتحليل البيانات",
    "lessons": [
      {
        "title": "القوائم والحلقات",
        "body": "تحتفظ القائمة بعناصر مرتبة. تمرّ حلقة for على كل عنصر، وتحدّد المسافة البادئة التعليمات التي تتكرّر.",
        "code": "prices = [12, 6, 9]\nfor price in prices:\n    print(price * 2)",
        "quiz": {
          "question": "كم سطرًا يطبع المثال؟",
          "options": [
            "ثلاثة",
            "سطر واحد",
            "ستة"
          ],
          "correct": "ثلاثة"
        }
      },
      {
        "title": "كتابة الدوال",
        "body": "استخدم def لتعريف الدالة وreturn لإرجاع النتيجة. للقيمة الناتجة استخدامات متعددة، منها تخزينها في متغير.",
        "code": "def area(width, height):\n    return width * height\n\nresult = area(4, 5)\nprint(result)"
      },
      {
        "title": "الشروط وحالات الحدود",
        "body": "تُفحص الشروط بالترتيب. اكتب حالات الحدود صراحة حتى تعرف ما ستفعله الدالة عند القيمة الدنيا أو القصوى.",
        "code": "def status(score):\n    if not 0 <= score <= 100:\n        return \"invalid\"\n    if score >= 60:\n        return \"pass\"\n    return \"retry\"\n\nprint(status(60))",
        "exercise": "اختبر الدالة باستخدام 59 و60 و100 و101."
      },
      {
        "title": "القواميس وعدّ العناصر",
        "body": "يربط القاموس كل مفتاح بقيمة. ترجع get قيمة افتراضية للمفتاح غير الموجود، ويمكن استخدامها لبدء العد من الصفر.",
        "code": "topics = [\"web\", \"data\", \"web\"]\ncounts = {}\nfor topic in topics:\n    counts[topic] = counts.get(topic, 0) + 1\nprint(counts)",
        "exercise": "أضف تصنيفًا جديدًا وثلاثة عناصر منه وتحقق من قيمة عدّاده."
      },
      {
        "title": "الاستثناءات وتحويل النصوص",
        "body": "قد يفشل تحويل نص إلى عدد. التقط ValueError حول التحويل واترك بقية الدالة تتعامل مع العدد عند نجاحه.",
        "code": "def parse_quantity(raw):\n    try:\n        return int(raw)\n    except ValueError:\n        return None\n\nprint(parse_quantity(\"12\"))\nprint(parse_quantity(\"twelve\"))",
        "exercise": "وسّع الدالة لرفض الأعداد السالبة وجرّب \"-1\" و\"0\" و\"3\"."
      },
      {
        "title": "قراءة JSON وكتابته",
        "body": "تغلق with الملف عند مغادرة الكتلة. يحدد encoding ترميز النص. يتيح ensure_ascii=False قراءة الحروف العربية مباشرة من الملف.",
        "code": "import json\n\nwith open(\"notes.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump([{\"title\": \"مراجعة بايثون\"}], file, ensure_ascii=False, indent=2)\nwith open(\"notes.json\", encoding=\"utf-8\") as file:\n    print(json.load(file))",
        "exercise": "أضف ملاحظة ثانية وشاهد البيانات بعد إعادة القراءة."
      },
      {
        "title": "الاستيعاب وإنشاء قوائم جديدة",
        "body": "يجمع الاستيعاب التحويل والتصفية في تعبير واحد. تُقرأ العناصر بالتسلسل، ويحدد الشرط أي قيم ستدخل في الناتج.",
        "code": "scores = [5, 7, 10, 12]\npassing = [score * 2 for score in scores if score >= 10]\nprint(passing)",
        "exercise": "اكتب صيغة مكافئة بحلقة for، ثم قارن القائمتين."
      },
      {
        "title": "أصناف البيانات",
        "body": "يولّد dataclass دالة البناء ووصفًا قابلًا للعرض من الحقول المعلّمة بأنواعها. استخدمه لسجل صغير له خصائص واضحة.",
        "code": "from dataclasses import dataclass\n\n@dataclass\nclass Lesson:\n    title: str\n    minutes: int\n\nintro = Lesson(\"Python\", 8)\nprint(intro.title)",
        "exercise": "أضف قيمة افتراضية لعدد الدقائق وأنشئ درسًا دون تمريرها."
      },
      {
        "title": "اختبارات الحدود باستخدام unittest",
        "body": "اجمع التوقعات حول دالة في حالات قابلة لإعادة التشغيل. يفيد assertEqual في إظهار القيمتين المختلفتين عند فشل الاختبار.",
        "code": "import unittest\n\ndef remaining(total, done):\n    return max(0, total - done)\n\nclass ProgressTest(unittest.TestCase):\n    def test_never_negative(self):\n        self.assertEqual(remaining(3, 5), 0)\n\nunittest.main()",
        "exercise": "أضف حالة لنهاية المسار وحالة لم تكتمل فيها أي دروس."
      },
      {
        "title": "الأعداد والنصوص والتحويل",
        "body": "يفصل بايثون بين الأعداد والنصوص حتى لو احتوى النص على أرقام. يحوّل int النص إلى عدد صحيح، وتدمج صيغة f النص والقيم في الناتج.",
        "code": "quantity = int(\"4\")\nunit_price = 7\nprint(f\"Total: {quantity * unit_price}\")",
        "exercise": "بدّل الكمية إلى 6 وأضف تكلفة توصيل إلى المجموع."
      },
      {
        "title": "الحلقات باستخدام range وenumerate",
        "body": "لا يدخل الحد الأخير في range. تضيف enumerate عدّادًا إلى التكرار فوق عناصر موجودة، ويمكن اختيار قيمة البداية دون تغيير ترتيب العناصر.",
        "code": "subjects = [\"HTML\", \"CSS\", \"Python\"]\nfor position, subject in enumerate(subjects, start=1):\n    print(position, subject)\nprint(list(range(2, 6)))",
        "exercise": "اكتب الفرق بين ناتج range(2, 6) وrange(2, 7)."
      },
      {
        "title": "الصفوف والمجموعات",
        "body": "يمثل tuple قيمًا مرتبة لا يمكن إعادة إسناد خاناتها. تزيل set التكرار وتفيد في فحص الانتماء. استخدم sorted عند الحاجة إلى ترتيب ثابت.",
        "code": "point = (3, 5)\nx, y = point\nskills = {\"CSS\", \"HTML\", \"CSS\"}\nprint(x, y, sorted(skills))",
        "exercise": "أضف قيمة جديدة إلى skills واحسب عدد العناصر قبل الإضافة وبعدها."
      },
      {
        "title": "الوحدات والبيئة الافتراضية",
        "body": "تتيح البيئة الافتراضية فصل اعتماديات المشروع عن حزم النظام. يشغّل -m وحدة باسمها، ويتيح المسار إلى مفسّر البيئة تثبيت الحزم وتشغيلها دون خلطها مع النظام.",
        "code": "python -m venv .venv\n# Windows\n.venv\\Scripts\\python.exe -m pip --version\n# macOS / Linux\n.venv/bin/python -m pip --version",
        "exercise": "أنشئ البيئة وتحقق من أن مسار pip يشير إلى مجلد .venv."
      },
      {
        "title": "قراءة CSV بأسماء الأعمدة",
        "body": "يحوّل DictReader كل صف إلى قاموس بمفاتيح من الرؤوس. تظل قيم CSV نصوصًا حتى تتحقق منها وتحولها. مرّر newline فارغًا عند التعامل مع الملف الحقيقي.",
        "code": "import csv\nfrom io import StringIO\n\nsample = StringIO(\"name,minutes\\nHTML,25\\nCSS,40\\n\")\nfor row in csv.DictReader(sample):\n    print(row[\"name\"], int(row[\"minutes\"]))",
        "exercise": "أضف مجموعة بيانات بثلاثة صفوف واحسب مجموع الدقائق."
      },
      {
        "title": "المولّدات وإنتاج القيم عند الطلب",
        "body": "تتوقف دالة المولّد عند yield وتستأنف على الطلب التالي. يفيد هذا عندما تكون القيم كثيرة أو يولَّد كل عنصر على نحو مستقل.",
        "code": "def countdown(start):\n    while start >= 0:\n        yield start\n        start -= 1\n\nprint(list(countdown(3)))",
        "exercise": "أعد كتابة المولّد ليعيد الأعداد الزوجية حتى قيمة تحددها."
      },
      {
        "title": "الوراثة وإعادة استخدام السلوك",
        "body": "يرث الصنف الفرعي واجهة الصنف الأب ويمكن تعديل بعض عملياتها. صمّم طريقة مشتركة صغيرة يمكن استدعاؤها بالطريقة نفسها مع النوعين.",
        "code": "class Notification:\n    def label(self):\n        return \"Update\"\n\nclass LessonNotification(Notification):\n    def label(self):\n        return \"New lesson\"\n\nfor item in [Notification(), LessonNotification()]:\n    print(item.label())",
        "exercise": "أضف صنفًا لنتيجة اختبار يعيد عنوانًا مختلفًا."
      },
      {
        "title": "مشروع ختامي: سجل جلسات المذاكرة",
        "body": "ستبني أداة طرفية تسجّل جلسات الدراسة في JSON وتعرض مجموع الدقائق لكل موضوع. تُقرأ الخيارات باستخدام argparse، وتُرفض القيم غير الصالحة. يفصل المثال بين قراءة الملف وحفظه وحساب الملخص.",
        "code": "import argparse\nimport json\nfrom pathlib import Path\nfrom tempfile import NamedTemporaryFile\n\ndef load(path):\n    if not path.exists():\n        return []\n    with path.open(encoding=\"utf-8\") as file:\n        entries = json.load(file)\n    if not isinstance(entries, list) or any(\n        not isinstance(item, dict)\n        or not isinstance(item.get(\"topic\"), str)\n        or not item[\"topic\"].strip()\n        or type(item.get(\"minutes\")) is not int\n        or item[\"minutes\"] <= 0\n        for item in entries\n    ):\n        raise ValueError(\"Invalid study records\")\n    return entries\n\ndef save(path, entries):\n    temporary = None\n    try:\n        with NamedTemporaryFile(\"w\", encoding=\"utf-8\", dir=path.parent, delete=False) as file:\n            temporary = Path(file.name)\n            json.dump(entries, file, ensure_ascii=False, indent=2)\n        temporary.replace(path)\n    finally:\n        if temporary is not None:\n            temporary.unlink(missing_ok=True)\n\ndef totals(entries):\n    result = {}\n    for entry in entries:\n        topic = entry[\"topic\"]\n        result[topic] = result.get(topic, 0) + entry[\"minutes\"]\n    return result\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"Track study sessions\")\n    parser.add_argument(\"--file\", default=\"sessions.json\", type=Path)\n    commands = parser.add_subparsers(dest=\"command\", required=True)\n    add = commands.add_parser(\"add\")\n    add.add_argument(\"topic\")\n    add.add_argument(\"minutes\", type=int)\n    commands.add_parser(\"report\")\n    args = parser.parse_args()\n    try:\n        entries = load(args.file)\n        if args.command == \"add\":\n            topic = args.topic.strip()\n            if not topic or args.minutes <= 0:\n                parser.error(\"provide a topic and positive minutes\")\n            entries.append({\"topic\": topic, \"minutes\": args.minutes})\n            save(args.file, entries)\n            print(\"Saved\")\n        else:\n            for topic, minutes in sorted(totals(entries).items()):\n                print(f\"{topic}: {minutes} min\")\n            if not entries:\n                print(\"No study sessions yet\")\n    except (OSError, ValueError) as error:\n        parser.exit(1, f\"Could not process the study file: {error}\\n\")\n\nif __name__ == \"__main__\":\n    main()\n\n# Run in a training folder:\n# python study.py add Python 25\n# python study.py add Python 20\n# python study.py add SQL 30\n# python study.py report",
        "exercise": "أضف خيار --topic إلى report لعرض موضوع واحد، واختبر موضوعًا موجودًا وآخر بلا جلسات.",
        "project": {
          "filename": "study.py",
          "launch": "احفظ المثال باسم study.py. شغّل الأوامر باستخدام Python 3.10 أو أحدث من مجلد التدريب.",
          "steps": [
            "حضّر واجهة سطر الأوامر بأمرين هما add وreport. اجعل وقت الجلسة عددًا صحيحًا موجبًا.",
            "اقرأ ملف JSON بترميز UTF-8. تعامل مع الملف الغائب كسجل جديد وبلّغ المستخدم إذا كانت البيانات تالفة.",
            "أنشئ ملخّصًا يجمع دقائق الجلسات حسب الموضوع. احفظ الملف عبر بديل مؤقت ثم استبدل النسخة القديمة.",
            "جرّب إضافة جلستين باسم Python بمدتي 25 و20، ثم جلسة باسم SQL بمدة 30، ثم نفّذ report."
          ],
          "expected": "تطبع أداة التقرير Python: 45 min وSQL: 30 min. رفض الجلسة ذات المدة صفر يترك السجل المحفوظ بلا تغيير."
        }
      }
    ],
    "units": [
      {
        "title": "إعداد البيئة وكتابة أول برنامج",
        "goal": "شغّل Python في بيئة مستقلة واستعمل القيم والشروط والدوال.",
        "lessons": [
          12,
          9,
          2,
          0,
          10,
          1
        ]
      },
      {
        "title": "تنظيم البيانات ومعالجة الأخطاء",
        "goal": "اختر حاوية مناسبة، وتعامل مع المدخلات غير الصالحة، واقرأ ملفات CSV وJSON.",
        "lessons": [
          11,
          3,
          6,
          4,
          13,
          5
        ]
      },
      {
        "title": "تصميم البرنامج واختباره",
        "goal": "نظّم البيانات في أصناف، واستعمل المولّدات، واختبر حالات الحدود.",
        "lessons": [
          7,
          15,
          14,
          8
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "ابنِ أداة لإضافة جلسات المذاكرة وحفظها وتلخيصها.",
        "lessons": [
          16
        ]
      }
    ]
  },
  {
    "id": "sql",
    "name": "SQL",
    "mark": "SQL",
    "color": "#d8a1f8",
    "category": "data",
    "description": "استعلامات قواعد البيانات",
    "lessons": [
      {
        "title": "اختيار الصفوف وتصفيتها",
        "body": "تحدّد SELECT الأعمدة المطلوبة، وتحدّد FROM الجدول، وتستبعد WHERE الصفوف التي لا تستوفي الشرط.",
        "code": "SELECT title, price\nFROM books\nWHERE price <= 100;",
        "quiz": {
          "question": "أي كلمة تضيف شرطًا على الصفوف؟",
          "options": [
            "FROM",
            "SELECT",
            "WHERE"
          ],
          "correct": "WHERE"
        }
      },
      {
        "title": "ترتيب النتائج",
        "body": "استخدم ORDER BY لترتيب الصفوف. يضع DESC القيم الأكبر أولًا، ثم يُستخدم العمود التالي لكسر التعادل.",
        "code": "SELECT title, price\nFROM books\nORDER BY price DESC, title ASC;"
      },
      {
        "title": "ربط جدولين",
        "body": "تطابق JOIN الصفوف وفق الشرط بعد ON. يحتفظ LEFT JOIN بكل صف من الجدول الأيسر، ويعطي NULL لأعمدة الصف المقابل الغائب.",
        "code": "SELECT members.name, loans.book_id\nFROM members\nLEFT JOIN loans ON loans.member_id = members.id;",
        "exercise": "أضف عضوًا بلا إعارات وتوقّع قيمة book_id في صفه."
      },
      {
        "title": "التجميع بعد الحساب",
        "body": "تُكوّن GROUP BY مجموعة لكل تصنيف وتعدّ COUNT سجلاته. تطبق HAVING شرطًا على نتيجة التجميع؛ وتعمل WHERE على الصفوف قبله.",
        "code": "SELECT category, COUNT(*) AS item_count\nFROM books\nGROUP BY category\nHAVING COUNT(*) >= 3;",
        "exercise": "غيّر الحد من ثلاثة إلى خمسة وحدّد التصنيفات التي ستختفي."
      },
      {
        "title": "القيود عند إنشاء الجداول",
        "body": "يمنع NOT NULL غياب القيمة. تقيّد CHECK القيم المسموحة، ويعرّف PRIMARY KEY الصف بشكل فريد.",
        "code": "CREATE TABLE stock (\n  id INTEGER PRIMARY KEY,\n  title VARCHAR(120) NOT NULL,\n  quantity INTEGER NOT NULL CHECK (quantity >= 0)\n);",
        "exercise": "حاول إضافة كمية سالبة ثم جرّب الكمية صفرًا."
      },
      {
        "title": "الاستعلامات المؤقتة باستخدام WITH",
        "body": "سمِّ ناتج استعلام وسيط لتوضيح خطوات الحساب. المثال يحسب عدد الكتب المتاحة لكل تصنيف، ثم يعيد التصنيفات التي فيها أكثر من كتاب.",
        "code": "WITH inventory AS (\n  SELECT category, COUNT(*) AS total\n  FROM books WHERE available = 1 GROUP BY category\n)\nSELECT category, total FROM inventory WHERE total > 1;",
        "exercise": "غيّر الهدف إلى التصنيف الأكثر توافرًا ورتّب الناتج تنازليًا."
      },
      {
        "title": "الترتيب داخل المجموعات",
        "body": "يحسب ROW_NUMBER ترقيمًا مستقلًا داخل كل مجموعة عند استخدام PARTITION BY. أضف ترتيبًا ثابتًا عند التعادل حتى تتمكن من توقع من يظهر أولًا.",
        "code": "SELECT category, title,\n  ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC, id ASC) AS rank\nFROM books;",
        "exercise": "ضع الترقيم داخل استعلام مؤقت ثم اعرض أول كتاب لكل تصنيف."
      },
      {
        "title": "إضافة الصفوف وتعديلها",
        "body": "يحدد INSERT الأعمدة والقيم صراحة. تقصر WHERE عملية UPDATE على الصف المستهدف. نفّذ التمارين في جدول تدريبي.",
        "code": "INSERT INTO stock (id, title, quantity) VALUES (1, 'Notebook', 10);\nUPDATE stock SET quantity = quantity + 5 WHERE id = 1;\nSELECT title, quantity FROM stock WHERE id = 1;",
        "exercise": "أضف منتجًا ثانيًا وتحقق من أن تعديل الأول لم يغيّر الثاني."
      },
      {
        "title": "القيم المفقودة مع NULL",
        "body": "لا تستخدم المساواة لاختبار NULL. اختر IS NULL للتحقق من الغياب، واستعمل COALESCE لاستبدال القيمة عند العرض بمحتوى مناسب.",
        "code": "SELECT title, COALESCE(description, 'Pending') AS details\nFROM books\nWHERE description IS NULL;",
        "exercise": "قارن الصفوف التي يحتوي وصفها على نص فارغ بتلك التي لا وصف لها."
      },
      {
        "title": "الاستعلامات الفرعية والتحقق من الوجود",
        "body": "تختبر EXISTS هل أعاد الاستعلام الداخلي صفًا واحدًا على الأقل. يمكن ربط شرط الاستعلام الداخلي بالصف الخارجي للعثور على الأعضاء الذين لديهم إعارات.",
        "code": "SELECT m.name FROM members AS m\nWHERE EXISTS (\n  SELECT 1 FROM loans AS l WHERE l.member_id = m.id\n);",
        "exercise": "استخدم NOT EXISTS لاختيار الأعضاء الذين لم يستعيروا كتابًا."
      },
      {
        "title": "إنشاء عرض واستعماله",
        "body": "يسمّي VIEW استعلامًا يمكن قراءته كجدول. عند تغيير بيانات الجداول الأساسية تظهر التغييرات في العرض العادي عند إعادة الاستعلام عنه.",
        "code": "CREATE VIEW available_books AS\nSELECT id, title FROM books WHERE available = 1;\nSELECT title FROM available_books ORDER BY title;",
        "exercise": "حدّث حالة كتاب في الجدول الأساسي وافحص نتيجة الاستعلام."
      },
      {
        "title": "المعاملات ونقاط الحفظ",
        "body": "تقسم SAVEPOINT المعاملة إلى نقطة يمكن الرجوع إليها دون إلغاء ما قبلها. تُثبّت COMMIT التغييرات المتبقية وتُنهي المعاملة.",
        "code": "BEGIN;\nUPDATE stock SET quantity = quantity + 2 WHERE id = 1;\nSAVEPOINT smaller_change;\nUPDATE stock SET quantity = quantity + 50 WHERE id = 1;\nROLLBACK TO SAVEPOINT smaller_change;\nCOMMIT;",
        "exercise": "احسب فرق الكمية النهائي، ثم عدّل موقع نقطة الحفظ وكرّر التجربة."
      },
      {
        "title": "الفهرس متعدد الأعمدة",
        "body": "يساعد الفهرس المركب عند البحث ببادئة الأعمدة التي يشملها. يعتمد اختيار الفهرس على المحرك والبيانات، لذلك قارن خطط التنفيذ على بيانات واقعية.",
        "code": "CREATE INDEX books_category_price ON books(category, price);\nSELECT title FROM books\nWHERE category = 'science' AND price < 30\nORDER BY price;",
        "exercise": "قارن الاستعلام بالبحث بالسعر وحده، واستخدم أمر عرض خطة المحرك الذي تتدرب عليه."
      },
      {
        "title": "مشروع ختامي: قاعدة بيانات مكتبة وتقارير الإعارة",
        "body": "ستبني ثلاثة جداول تربط الأعضاء والكتب بمعاملات الإعارة. يستخدم المثال مفاتيح خارجية وقيود تاريخ وأوامر كتابة داخل معاملة، ثم يبيّن تقريرين مبنيين على بيانات جاهزة للتدريب.",
        "code": "PRAGMA foreign_keys = ON;\n\nBEGIN;\nCREATE TABLE members (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL\n);\nCREATE TABLE books (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL\n);\nCREATE TABLE loans (\n  id INTEGER PRIMARY KEY,\n  member_id INTEGER NOT NULL REFERENCES members(id),\n  book_id INTEGER NOT NULL REFERENCES books(id),\n  loaned_on TEXT NOT NULL,\n  due_on TEXT NOT NULL CHECK (due_on >= loaned_on),\n  returned_on TEXT CHECK (returned_on IS NULL OR returned_on >= loaned_on)\n);\nCREATE UNIQUE INDEX one_open_loan_per_book ON loans(book_id) WHERE returned_on IS NULL;\n\nINSERT INTO members VALUES (1, 'Nour'), (2, 'Omar'), (3, 'Mona');\nINSERT INTO books VALUES (10, 'SQL Notes'), (20, 'Algorithms'), (30, 'HTML Handbook');\nINSERT INTO loans VALUES\n  (100, 1, 10, '2026-12-01', '2026-12-07', NULL),\n  (101, 2, 20, '2026-12-04', '2026-12-12', NULL),\n  (102, 1, 30, '2026-12-01', '2026-12-05', '2026-12-04');\n\nCREATE VIEW active_loans AS\nSELECT l.id, l.member_id, m.name AS member, b.title AS book, l.due_on\nFROM loans AS l\nJOIN members AS m ON m.id = l.member_id\nJOIN books AS b ON b.id = l.book_id\nWHERE l.returned_on IS NULL;\nCOMMIT;\n\nSELECT member, book, due_on FROM active_loans\nWHERE due_on < '2026-12-08' ORDER BY due_on, id;\n\nSELECT m.name, COUNT(a.id) AS open_loans\nFROM members AS m LEFT JOIN active_loans AS a ON a.member_id = m.id\nGROUP BY m.id, m.name ORDER BY m.id;",
        "exercise": "سجّل استرجاع SQL Notes بتعديل returned_on وتأكد من اختفائه من تقرير الإعارات النشطة والمتأخرة.",
        "project": {
          "filename": "library.sql",
          "launch": "احفظ الشفرة باسم library.sql. نفّذها مرة واحدة في قاعدة SQLite تدريبية جديدة. يمكنك تشغيلها في الطرفية باستخدام sqlite3 library.db \".read library.sql\".",
          "steps": [
            "أنشئ جداول الأعضاء والكتب والإعارات مع مفاتيح فريدة. امنع الإعارة لعضو أو كتاب غير موجود.",
            "أدرج بيانات الاختبار داخل معاملة واحدة. استخدم تواريخ ISO ذات ترتيب ثابت في SQLite.",
            "أنشئ عرضًا للإعارات النشطة، ثم صَفِّ المتأخر منها بالنسبة إلى تاريخ ثابت حتى تتمكّن من التحقق من الناتج.",
            "استعمل LEFT JOIN لإبقاء الأعضاء الذين لم يستعيروا أي كتاب في التقرير التجميعي."
          ],
          "expected": "في 8 ديسمبر 2026، يظهر كتاب SQL Notes المعار إلى Nour في التقرير المتأخر وحده. التقرير الثاني يعطي Nour إعارة نشطة واحدة وOmar واحدة وMona صفرًا."
        }
      }
    ],
    "units": [
      {
        "title": "الاستعلام والكتابة والقيود",
        "goal": "اقرأ الصفوف ورتبها وعدّلها وميّز القيم الغائبة.",
        "lessons": [
          0,
          1,
          4,
          7,
          8
        ]
      },
      {
        "title": "ربط الجداول وتحليل النتائج",
        "goal": "استخرج التقارير من جداول مرتبطة باستخدام الربط والتجميع والاستعلامات الفرعية.",
        "lessons": [
          2,
          3,
          9,
          5,
          6
        ]
      },
      {
        "title": "إعادة الاستخدام وسلامة التغييرات",
        "goal": "استعمل العروض والفهارس والمعاملات لحماية البيانات وتنظيم استعلاماتها.",
        "lessons": [
          10,
          11,
          12
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "أنشئ قاعدة بيانات لمكتبة واستخرج تقريرًا بالإعارات المتأخرة.",
        "lessons": [
          13
        ]
      }
    ]
  },
  {
    "id": "java",
    "name": "Java",
    "mark": "Ja",
    "color": "#f2a88d",
    "category": "languages",
    "description": "تطبيقات وبرمجة كائنية",
    "lessons": [
      {
        "title": "الأنواع والدوال",
        "body": "يُكتب نوع كل معامل ونوع القيمة المرجعة عند تعريف الدالة. يمكن استدعاء الدالة الساكنة من main في الصنف نفسه.",
        "code": "class Main {\n  static int square(int n) { return n * n; }\n  public static void main(String[] args) {\n    System.out.println(square(6));\n  }\n}",
        "quiz": {
          "question": "ما نوع القيمة التي ترجعها square؟",
          "options": [
            "boolean",
            "int",
            "String"
          ],
          "correct": "int"
        }
      },
      {
        "title": "الأصناف وتغليف البيانات",
        "body": "ضع حالة الكائن في حقول خاصة ووفّر دوالًا تضبط الوصول إليها. في المثال لكل عدّاد قيمة مستقلة تبدأ من صفر.",
        "code": "class Counter {\n  private int value;\n  void increment() { value++; }\n  int current() { return value; }\n}",
        "exercise": "أضف دالة تعيد العداد إلى الصفر وأنشئ عدّادين مستقلين."
      },
      {
        "title": "القوائم ذات الأنواع",
        "body": "تصف List<String> قائمة نصوص. يتيح ArrayList عمليات الإضافة والحذف؛ وتعيد get العنصر عند فهرس يبدأ من الصفر.",
        "code": "import java.util.ArrayList;\nimport java.util.List;\nclass Main {\n  public static void main(String[] args) {\n    List<String> modules = new ArrayList<>();\n    modules.add(\"HTML\");\n    modules.add(\"Java\");\n    System.out.println(modules.get(0));\n  }\n}",
        "exercise": "أضف عنصرًا ثالثًا واطبع حجم القائمة باستخدام size."
      },
      {
        "title": "التعامل مع الخطأ في الإدخال",
        "body": "يمكن أن يرمي Integer.parseInt استثناءً عندما لا يمثل النص عددًا صحيحًا. عالج الخطأ عند حدود الإدخال برسالة واضحة.",
        "code": "class Main {\n  public static void main(String[] args) {\n    try {\n      System.out.println(Integer.parseInt(args.length > 0 ? args[0] : \"0\"));\n    } catch (NumberFormatException error) {\n      System.out.println(\"Enter a whole number\");\n    }\n  }\n}",
        "exercise": "جرّب عددًا صالحًا ونصًا، ثم تحقّق من الفرع الذي يعمل في كل حالة."
      },
      {
        "title": "البدء من المترجم وتشغيل البرنامج",
        "body": "تبدأ Java تشغيل برنامج تقليدي من main. ضع الصنف العام في ملف يحمل اسمه. ينتج javac ملفًا وسيطًا، ثم يشغّل java الصنف دون لاحقة .class.",
        "code": "// Main.java\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Course ready\");\n  }\n}\n// javac Main.java\n// java Main",
        "exercise": "شغّل الملف ثم غيّر النص وأعد الترجمة، ولاحظ سبب الحاجة إليها."
      },
      {
        "title": "السجلات لتمثيل بيانات صغيرة",
        "body": "يصف record مجموعة بيانات مع بناء ودوال قراءة ومقارنة يولدها المترجم. استخدمه لقيمة لها حقول ثابتة بعد الإنشاء. يتطلب المثال Java 16 أو أحدث.",
        "code": "record Lesson(String title, int minutes) {}\nclass Main {\n  public static void main(String[] args) {\n    Lesson lesson = new Lesson(\"Streams\", 15);\n    System.out.println(lesson.title());\n  }\n}",
        "exercise": "أنشئ سجلين متساويين في الحقول واختبر equals."
      },
      {
        "title": "الخرائط وتجميع التكرار",
        "body": "تربط Map مفتاحًا بقيمة. تجمع merge القيمة الحالية مع قيمة جديدة إذا كان المفتاح موجودًا، وإلا تحفظ القيمة الجديدة مباشرة.",
        "code": "import java.util.HashMap;\nimport java.util.List;\nclass Main {\n  public static void main(String[] args) {\n    var counts = new HashMap<String, Integer>();\n    for (String tag : List.of(\"web\", \"data\", \"web\")) {\n      counts.merge(tag, 1, Integer::sum);\n    }\n    System.out.println(counts.get(\"web\"));\n  }\n}",
        "exercise": "أضف تصنيفًا جديدًا في القائمة واحسب مرات ظهوره."
      },
      {
        "title": "تصفية المجموعات باستخدام Stream",
        "body": "تنظم Stream معالجة عناصر المجموعة كسلسلة عمليات. تعيد filter العناصر المطابقة، ويحوّل map قيمها، وتجمع toList النتيجة في Java 16 أو أحدث.",
        "code": "import java.util.List;\nclass Main {\n  public static void main(String[] args) {\n    var tokens = List.of(\"css\", \"js\", \"sql\");\n    var result = tokens.stream().filter(s -> s.length() == 3)\n        .map(String::toUpperCase).toList();\n    System.out.println(result);\n  }\n}",
        "exercise": "غيّر شرط الطول بحيث يبقى JS فقط."
      }
    ],
    "units": [
      {
        "title": "الأنواع والأصناف",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          4,
          0,
          1,
          2
        ]
      },
      {
        "title": "المجموعات والاستعلام",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          3,
          5,
          6,
          7
        ]
      }
    ],
    "capstone": {
      "title": "دليل جلسات الدراسة",
      "brief": "أنشئ سجلًا لكل جلسة فيه الموضوع والدقائق ثم استخدم Stream لتصفية الجلسات القصيرة واحسب مرات ظهور كل موضوع.",
      "check": "أدخل جلسات Java 20 وJava 5 وGit 15. بعد تصفية الأقل من 10 دقائق يظهر Java مرة وGit مرة."
    }
  },
  {
    "id": "c",
    "name": "C",
    "mark": "C",
    "color": "#91aafa",
    "category": "languages",
    "description": "أساسيات البرمجة القريبة من العتاد",
    "lessons": [
      {
        "title": "المتغيرات والطباعة",
        "body": "عرّف المتغيّر بنوع يناسب قيمته. يضع printf عددًا صحيحًا مكان الرمز %d عند تنسيق النص.",
        "code": "#include <stdio.h>\nint main(void) {\n    int count = 8;\n    printf(\"%d\\n\", count);\n    return 0;\n}",
        "quiz": {
          "question": "أي رمز يطبع قيمة int؟",
          "options": [
            "%d",
            "%s",
            "%f"
          ],
          "correct": "%d"
        }
      },
      {
        "title": "المصفوفات وحدودها",
        "body": "تخزن المصفوفة عناصر من نوع واحد بترتيب ثابت. احسب طول مصفوفة محلية من حجمها الكلي مقسومًا على حجم عنصر، وتوقّف قبل الوصول إلى فهرس يساوي طولها.",
        "code": "#include <stdio.h>\nint main(void) {\n  int hours[] = {3, 4, 6};\n  size_t count = sizeof hours / sizeof hours[0];\n  int sum = 0;\n  for (size_t i = 0; i < count; ++i) sum += hours[i];\n  printf(\"%d\", sum);\n}",
        "exercise": "أضف عنصرًا إلى القائمة وتحقّق من مجموع القيم الجديد."
      },
      {
        "title": "المؤشرات وتعديل قيمة عبر عنوانها",
        "body": "يعيد & عنوان القيمة، ويتيح * الوصول إلى القيمة عبر المؤشر. تمرّر الدالة عنوانًا صالحًا عندما تريد تعديل متغيّر يملكه المستدعي.",
        "code": "#include <stdio.h>\nvoid increment(int *value) { ++*value; }\nint main(void) {\n  int visits = 2;\n  increment(&visits);\n  printf(\"%d\", visits);\n}",
        "exercise": "عدّل الدالة لتضيف مقدارًا يُمرّر كمعامل ثانٍ."
      },
      {
        "title": "البُنى لتمثيل سجلات صغيرة",
        "body": "تجمع struct حقولًا ذات أنواع قد تختلف. استخدم النقطة لقراءة حقل من قيمة، أو المؤشر والسهم عند التعامل مع عنوان بنية.",
        "code": "#include <stdio.h>\nstruct Lesson { const char *title; int minutes; };\nint main(void) {\n  struct Lesson item = {\"Arrays\", 20};\n  struct Lesson *ref = &item;\n  printf(\"%s: %d\\n\", ref->title, item.minutes);\n}",
        "exercise": "أضف عضوًا جديدًا للبنية يصف مستوى الدرس واطبعه."
      },
      {
        "title": "قراءة سطر من الإدخال",
        "body": "تعطي fgets حدًا لعدد المحارف وتبقي علامة نهاية السطر إن اتسعت لها المصفوفة. افحص القيمة المعادة قبل استعمال السطر، واستخدم strcspn لتحديد موضع نهاية السطر.",
        "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n  char title[80];\n  if (fgets(title, sizeof title, stdin)) {\n    title[strcspn(title, \"\\n\")] = '\\0';\n    printf(\"Title: %s\\n\", title);\n  }\n}",
        "exercise": "جرّب سطرًا فارغًا ومدخلًا أطول من سعة الحقل، وراقب طول النص المقروء."
      },
      {
        "title": "ذاكرة ديناميكية وفحص التخصيص",
        "body": "تخصص malloc مساحة بالبايت وتعيد مؤشرًا فارغًا عند الفشل. احسب الحجم من نوع العنصر وحرّر الكتلة بـfree بعد الانتهاء.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n  size_t n = 4;\n  int *scores = malloc(n * sizeof *scores);\n  if (!scores) return 1;\n  for (size_t i = 0; i < n; ++i) scores[i] = (int)(i * 10);\n  printf(\"%d\\n\", scores[n - 1]);\n  free(scores);\n}",
        "exercise": "اجعل عدد العناصر ثابتًا مختلفًا وتحقق من بقاء الحلقة داخل الحدود."
      }
    ],
    "units": [
      {
        "title": "الأنواع والذاكرة",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "السجلات والإدخال",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          3,
          4,
          5
        ]
      }
    ],
    "capstone": {
      "title": "حاسبة النتائج من الطرفية",
      "brief": "اقرأ ثلاث درجات من مدخل نصي، وخزّنها في مصفوفة، ثم احسب مجموعها وأقصاها بدالتين منفصلتين.",
      "check": "تعطي القيم 4 و9 و6 مجموع 19 وأقصى 9. تؤدي أي قيمة لا يمكن تحويلها إلى رسالة خطأ."
    }
  },
  {
    "id": "cpp",
    "name": "C++",
    "mark": "C++",
    "color": "#8ba9f5",
    "category": "languages",
    "description": "برامج عالية الأداء",
    "lessons": [
      {
        "title": "الحاويات والتكرار",
        "body": "تسمح std::vector بتخزين تسلسل قابل لتغيير حجمه. تمرّ حلقة النطاق على كل عنصر بالتتابع.",
        "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> ids{2, 4, 6};\n    for (int id : ids) std::cout << id << '\\n';\n}",
        "quiz": {
          "question": "ما نوع العناصر في ids؟",
          "options": [
            "bool",
            "string",
            "int"
          ],
          "correct": "int"
        }
      },
      {
        "title": "تمرير الكائنات كمرجع",
        "body": "تُتيح & استقبال مرجع إلى الكائن بدل نسخ محتواه. يضمن const عدم تعديل الحاوية عبر المرجع؛ وهذا ملائم لحساب إحصاءات عن قائمة كبيرة.",
        "code": "#include <iostream>\n#include <vector>\nint sum(const std::vector<int>& values) {\n  int total = 0;\n  for (int value : values) total += value;\n  return total;\n}\nint main() { std::cout << sum({3, 7, 10}); }",
        "exercise": "اكتب دالة تحسب عدد القيم الموجبة دون تعديل القائمة."
      },
      {
        "title": "خرائط المفاتيح والقيم",
        "body": "تجمع map القيم تحت مفاتيح مرتّبة. القراءة باستخدام [] تُنشئ مفتاحًا إذا غاب، وهو سلوك مفيد عند بدء العدّ من الصفر.",
        "code": "#include <map>\n#include <string>\nint main() {\n  std::map<std::string, int> visits;\n  ++visits[\"home\"];\n  ++visits[\"catalog\"];\n  ++visits[\"home\"];\n}",
        "exercise": "أضف عدّادًا لصفحة جديدة واستخدم at لقراءة قيمة مفتاح موجود."
      },
      {
        "title": "الأصناف والبناء باستخدام قائمة التهيئة",
        "body": "تهيّئ قائمة بناء الصنف الحقول قبل تنفيذ جسم الباني. تُستخدم الدالة const عندما تعد بقراءة حالة الكائن دون تعديلها.",
        "code": "#include <iostream>\nclass Counter {\n    int value;\npublic:\n    explicit Counter(int start) : value(start) {}\n    void increment() { ++value; }\n    int current() const { return value; }\n};\nint main() { Counter c(5); c.increment(); std::cout << c.current(); }",
        "exercise": "أضف عملية لإرجاع العداد إلى قيمة بداية يختارها المستدعي."
      },
      {
        "title": "ترتيب القيم بمقارن مخصص",
        "body": "تأخذ std::sort بداية النطاق ونهايته. يصف المقارن هل يجب أن يسبق العنصر الأول الثاني. استخدم مقارنة صارمة حتى لا يصبح عنصران متساويان سابقين لبعضهما.",
        "code": "#include <algorithm>\n#include <iostream>\n#include <vector>\nint main() {\n  std::vector<int> scores{8, 12, 5};\n  std::sort(scores.begin(), scores.end(), [](int a, int b) { return a > b; });\n  std::cout << scores.front();\n}",
        "exercise": "اعكس المقارنة وتحقق من أن أصغر قيمة تصبح الأولى."
      },
      {
        "title": "ملكية الموارد باستخدام unique_ptr",
        "body": "يحفظ unique_ptr ملكية كائن واحد ويحرره تلقائيًا عند انتهاء النطاق. تستخدم make_unique لإنشاء الكائن ومالكه في خطوة واحدة.",
        "code": "#include <iostream>\n#include <memory>\nint main() {\n  auto score = std::make_unique<int>(12);\n  std::cout << *score;\n}",
        "exercise": "أنشئ كائنًا لنوع مختلف وجرّب نقل ملكيته إلى مؤشر فريد آخر باستخدام std::move."
      }
    ],
    "units": [
      {
        "title": "الحاويات وتمرير القيم",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "الأصناف والموارد",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          3,
          4,
          5
        ]
      }
    ],
    "capstone": {
      "title": "سجل إعارة مصغّر",
      "brief": "مثّل الكتاب ببنية، وخزّن السجلات داخل vector، واكتب دالة const للقراءة ودالة لترتيب العناوين.",
      "check": "تظهر الكتب بالتسلسل الأبجدي، ويظل عددها ثابتًا عند البحث عن كتاب غير موجود."
    }
  },
  {
    "id": "cs",
    "name": "C#",
    "mark": "C#",
    "color": "#c7a4ff",
    "category": "languages",
    "description": "تطبيقات .NET والألعاب",
    "lessons": [
      {
        "title": "الأنواع والاستيفاء النصي",
        "body": "تُدخل السلسلة الاستيفائية القيم داخل النص. أضف علامة الدولار قبل علامات الاقتباس واكتب التعبير بين أقواس معقوفة.",
        "code": "int score = 9;\nSystem.Console.WriteLine($\"Score: {score}\");",
        "quiz": {
          "question": "ما النص الناتج؟",
          "options": [
            "Score: {score}",
            "Score: 9",
            "Score: score"
          ],
          "correct": "Score: 9"
        }
      },
      {
        "title": "المجموعات والاستعلام باستخدام LINQ",
        "body": "تعيد Where العناصر الموافقة للشرط، ثم تحول Select كل عنصر إلى قيمة جديدة. تعدّد الحلقة القيم المطلوبة بعد تقييم الاستعلام.",
        "code": "using System;\nusing System.Linq;\nint[] marks = { 4, 8, 10 };\nvar doubled = marks.Where(mark => mark >= 8).Select(mark => mark * 2);\nforeach (int value in doubled) Console.WriteLine(value);",
        "exercise": "بدّل الشرط لتختار العلامات الأقل من 8 وتحقّق من الناتج."
      },
      {
        "title": "إنشاء سجلات وخصائص",
        "body": "يقدم record صياغة مختصرة لقيم البيانات. يركز نموذج المقارنة على قيم خصائص السجل؛ لذلك قد يتساوى سجلان حتى لو أُنشئا بشكل مستقل.",
        "code": "record Lesson(string Title, int Minutes);\n// في دالة Main:\n// var entry = new Lesson(\"C#\", 25);\n// System.Console.WriteLine(entry.Title);",
        "exercise": "أنشئ سجلين يحملان البيانات نفسها وقارن القيمتين بالمساواة."
      },
      {
        "title": "التعامل مع إدخال رقمي باستخدام TryParse",
        "body": "تُعيد TryParse قيمة منطقية تعبّر عن نجاح التحويل وتضع العدد في وسيط out. افحص النتيجة المنطقية قبل استخدام العدد.",
        "code": "using System;\nConsole.Write(\"Units: \");\nif (int.TryParse(Console.ReadLine(), out int units) && units >= 0) {\n    Console.WriteLine(units * 7);\n} else {\n    Console.WriteLine(\"Enter a non-negative whole number\");\n}",
        "exercise": "جرّب رقمًا سالبًا ونصًا وعددًا صالحًا وتحقق من كل رسالة."
      },
      {
        "title": "تنفيذ عمليات غير متزامنة",
        "body": "تعيد العملية async مهمة Task. يستطيع await تعليق الدالة حتى وصول النتيجة من دون حبس مؤشر التنفيذ انتظارًا في حلقة.",
        "code": "using System;\nusing System.Threading.Tasks;\nstatic async Task<string> PrepareAsync() {\n    await Task.Delay(50);\n    return \"Ready\";\n}\nConsole.WriteLine(await PrepareAsync());",
        "exercise": "أضف العملية الثانية باستخدام Task.WhenAll واطبع النتيجتين."
      }
    ],
    "units": [
      {
        "title": "الأنواع وتصفية البيانات",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "السجلات والإدخال غير المتزامن",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          3,
          4
        ]
      }
    ],
    "capstone": {
      "title": "حاسبة الطلبات",
      "brief": "اكتب record يصف طلبًا بسعر وكمية، واقرأ كمية إضافية باستخدام TryParse، ثم اجمع الطلبات الصالحة.",
      "check": "ينتج طلبان بسعر 10 وكمية 2 وسعر 7 وكمية 3 إجمالي 41."
    }
  },
  {
    "id": "php",
    "name": "PHP",
    "mark": "PHP",
    "color": "#aaaafa",
    "category": "web",
    "description": "برمجة خوادم الويب",
    "lessons": [
      {
        "title": "المتغيرات وتجميع النصوص",
        "body": "تبدأ أسماء المتغيرات بعلامة الدولار. تجمع النقطة سلسلتين في سلسلة واحدة، وتعرض echo النتيجة.",
        "code": "<?php\n$name = \"Nour\";\necho \"Hello, \" . $name;\n?>",
        "quiz": {
          "question": "أي رمز يجمع النصوص؟",
          "options": [
            ".",
            "+",
            "&"
          ],
          "correct": "."
        }
      },
      {
        "title": "معالجة مدخلات النموذج",
        "body": "تقرأ المتغيرات المرسلة بطريقة GET من المصفوفة $_GET. تحقّق من نوع المدخل ثم رمّزه عند عرضه داخل HTML، حتى يعامله المتصفح كنص.",
        "code": "<?php\n$raw = $_GET[\"q\"] ?? \"\";\n$query = is_string($raw) ? trim($raw) : \"\";\necho htmlspecialchars($query, ENT_QUOTES | ENT_SUBSTITUTE, \"UTF-8\");\n?>",
        "exercise": "اعرض قيمة افتراضية عندما يكون النص فارغًا."
      },
      {
        "title": "المصفوفات الترابطية وforeach",
        "body": "تستخدم المصفوفة الترابطية مفاتيح ذات معنى. يسمح foreach بالوصول إلى المفتاح والقيمة، وتفيد null coalescing عند قراءة خانة قد تغيب.",
        "code": "<?php\n$hours = [\"html\" => 3, \"css\" => 5];\nforeach ($hours as $topic => $count) {\n    echo $topic . \": \" . $count . PHP_EOL;\n}\necho $hours[\"git\"] ?? 0;\n?>",
        "exercise": "أضف موضوعًا جديدًا ثم احسب مجموع الساعات داخل الحلقة."
      },
      {
        "title": "إرجاع JSON من صفحة PHP",
        "body": "قبل كتابة الجسم، عيّن Content-Type المناسب. يعيد JSON_THROW_ON_ERROR استثناء عند تعذر إنشاء JSON، وتتيح JSON_UNESCAPED_UNICODE عرض الحروف العربية مباشرة.",
        "code": "<?php\nheader(\"Content-Type: application/json; charset=utf-8\");\n$items = [[\"title\" => \"الأساسيات\", \"lessons\" => 3]];\necho json_encode($items, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);\n?>",
        "exercise": "شغّل خادم PHP المحلي وافحص نوع المحتوى والجسم في المتصفح."
      }
    ],
    "units": [
      {
        "title": "المدخلات والبيانات",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "عرض القوائم والاستجابات",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "دليل موضوعات بواجهة JSON",
      "brief": "احفظ موضوعات داخل مصفوفة ترابطية، واقبل مفتاح بحث من GET، وأعد العناوين المطابقة في JSON. اختبر قيمة غائبة ومدخلًا مصفوفيًا.",
      "check": "إذا طلبت q مطابقًا جزئيًا لـ«ويب»، تظهر عناصر هذا التصنيف فقط. يظل الرد JSON صالحًا بالحالة الفارغة."
    }
  },
  {
    "id": "react",
    "name": "React",
    "mark": "Re",
    "color": "#81dafa",
    "category": "web",
    "description": "واجهات ويب من مكوّنات قابلة لإعادة الاستخدام",
    "lessons": [
      {
        "title": "المكونات وخصائصها",
        "body": "يمثّل المكوّن جزءًا من الواجهة. يستقبل الخصائص ويعيد JSX، ويمكن استخدام المكوّن نفسه بقيم مختلفة.",
        "code": "function Welcome({ name }) {\n  return <h2>Hello, {name}</h2>;\n}\n\nexport default function App() {\n  return <Welcome name=\"Nour\" />;\n}",
        "quiz": {
          "question": "ما اسم الخاصية الممرّرة؟",
          "options": [
            "Welcome",
            "App",
            "name"
          ],
          "correct": "name"
        }
      },
      {
        "title": "إدارة الحالة",
        "body": "تعيد useState القيمة الحالية ودالة تحديثها. عندما يعتمد التحديث على القيمة السابقة مرّر دالة إلى محدّث الحالة. يعيد React رسم الجزء المعتمد على الحالة بعد التحديث.",
        "code": "import { useState } from \"react\";\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(n => n + 1)}>{count}</button>;\n}",
        "exercise": "أضف زرًا ثانيًا يعيد قيمة العدّاد إلى الصفر."
      },
      {
        "title": "عرض القوائم",
        "body": "حوّل البيانات إلى عناصر بـ map. اختر مفتاحًا ثابتًا لكل عنصر، مثل المعرّف المخزّن في البيانات، حتى يتتبع React العنصر عند تغيير ترتيب القائمة.",
        "code": "export default function TopicList({ topics }) {\n  return <ul>{topics.map(topic => <li key={topic.id}>{topic.name}</li>)}</ul>;\n}",
        "exercise": "مرّر عناصر بمعرّفات ثابتة وبدّل ترتيبها للتحقق من تحديث العرض."
      },
      {
        "title": "رفع الحالة إلى المكوّن الأب",
        "body": "ضع القيمة في أقرب مكوّن مشترك بين القرّاء وعناصر التعديل. مرّر القيمة ودالة التحديث إلى الأبناء عبر الخصائص حتى يشاهد الجميع الحالة نفسها.",
        "code": "import { useState } from \"react\";\nfunction Editor({ title, onChange }) {\n  return <input aria-label=\"العنوان\" value={title} onChange={e => onChange(e.target.value)} />;\n}\nexport default function App() {\n  const [title, setTitle] = useState(\"\");\n  return <><Editor title={title} onChange={setTitle} /><p>{title}</p></>;\n}",
        "exercise": "أضف مكوّن معاينة مستقلًا ومرّر العنوان إليه."
      },
      {
        "title": "العرض الشرطي وحالة الفراغ",
        "body": "يمكن إعادة واجهة بديلة بناء على البيانات. حدّد حالات التحميل والفراغ والنتيجة بوضوح حتى يعرف المستخدم ما يحدث.",
        "code": "export default function Catalog({ loading, items }) {\n  if (loading) return <p role=\"status\">جارٍ التحميل</p>;\n  if (items.length === 0) return <p>لا توجد عناصر</p>;\n  return <ul>{items.map(item => <li key={item.id}>{item.title}</li>)}</ul>;\n}",
        "exercise": "مرّر مصفوفة فارغة، ثم أضف نتيجة وراقب التبدّل."
      },
      {
        "title": "إدارة نموذج بحقل متحكّم فيه",
        "body": "يقرأ الحقل المتحكم فيه قيمته من الحالة ويرسل تغيّراته عبر onChange. يعالج onSubmit الإرسال ويستطيع تعطيله لإبقاء عرض التطبيق في الصفحة الحالية.",
        "code": "import { useState } from \"react\";\nexport default function Search({ onQuery }) {\n  const [query, setQuery] = useState(\"\");\n  return <form onSubmit={e => { e.preventDefault(); onQuery(query.trim()); }}>\n    <input aria-label=\"بحث\" value={query} onChange={e => setQuery(e.target.value)} />\n    <button>بحث</button>\n  </form>;\n}",
        "exercise": "امنع إرسال البحث عندما يكون النص فارغًا بعد حذف الفراغات."
      },
      {
        "title": "المؤثرات وتنظيف الاشتراك",
        "body": "يصل useEffect المكوّن بنظام خارجي مثل حدث في النافذة. أعد دالة تنظّف الاشتراك عند إزالة المكوّن أو تغيّر الاعتماديات.",
        "code": "import { useEffect, useState } from \"react\";\nexport default function Online() {\n  const [online, setOnline] = useState(navigator.onLine);\n  useEffect(() => {\n    const update = () => setOnline(navigator.onLine);\n    window.addEventListener(\"online\", update);\n    window.addEventListener(\"offline\", update);\n    return () => {\n      window.removeEventListener(\"online\", update);\n      window.removeEventListener(\"offline\", update);\n    };\n  }, []);\n  return <p>{online ? \"متصل\" : \"غير متصل\"}</p>;\n}",
        "exercise": "اختبر المكوّن في تطبيق React يعمل في المتصفح وغيّر حالة الشبكة."
      },
      {
        "title": "الحالة المشتقة وتجنب التكرار",
        "body": "استخرج القيم التي يمكن حسابها مباشرةً من الخصائص والحالة الحالية أثناء العرض. يحافظ ذلك على توافق العدد والصفوف دون إجراء تحديثين منفصلين.",
        "code": "export default function Summary({ tasks }) {\n  const completed = tasks.filter(task => task.done);\n  return <p>{completed.length} من {tasks.length} مكتملة</p>;\n}",
        "exercise": "أضف حالة عنصرين مكتملين من ثلاثة وتحقّق من نص الملخّص."
      }
    ],
    "units": [
      {
        "title": "المكوّنات والحالة",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1,
          2,
          4
        ]
      },
      {
        "title": "التفاعل وتزامن الواجهة",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          3,
          5,
          7,
          6
        ]
      }
    ],
    "capstone": {
      "title": "دليل قراءة ببحث حي",
      "brief": "اعرض كتبًا في مكونات منفصلة، وأضف حقل بحث متحكمًا فيه. احسب عدد النتائج من البيانات المعروضة.",
      "check": "تظهر حالة فراغ بعد البحث عن نص غير موجود، ويعيد مسح الحقل القائمة الأصلية."
    }
  },
  {
    "id": "typescript",
    "name": "TypeScript",
    "mark": "TS",
    "color": "#87baff",
    "category": "web",
    "description": "JavaScript مع التحقق من الأنواع",
    "lessons": [
      {
        "title": "تحديد أنواع الدوال",
        "body": "تصف الأنواع القيم المقبولة ويمكنها كشف أخطاء قبل تشغيل البرنامج. في المثال تقبل الدالة عددين وتُرجع عددًا.",
        "code": "function area(w: number, h: number): number {\n  return w * h;\n}\nconsole.log(area(3, 4));",
        "quiz": {
          "question": "ما الوسيط الذي يرفضه التحقق من النوع؟",
          "options": [
            "العدد 0",
            "النص \"3\"",
            "العدد 3"
          ],
          "correct": "النص \"3\""
        }
      },
      {
        "title": "اتحاد الأنواع والتحقق",
        "body": "استخدم الاتحاد لوصف أكثر من نوع مسموح. تتيح typeof تضييق النوع داخل الشرط، بحيث تنادي الدالة المناسبة للقيمة.",
        "code": "function label(value: string | number): string {\n  return typeof value === \"number\" ? value.toFixed(1) : value.trim();\n}\nconsole.log(label(7));",
        "exercise": "أضف حالة boolean وأعد \"نعم\" أو \"لا\" عند استقبالها."
      },
      {
        "title": "أنواع الكائن والخصائص الاختيارية",
        "body": "تصف type خصائص وقيمًا متوقعة. يجعل ? الخاصية اختيارية ويطلب التعامل مع احتمال غيابها عند قراءة القيمة.",
        "code": "type Course = { title: string; minutes?: number };\nfunction summary(course: Course) {\n  return course.title + \" · \" + (course.minutes ?? 0) + \" min\";\n}\nconsole.log(summary({ title: \"CSS\" }));",
        "exercise": "مرّر كائنًا بقيمة نصية لـminutes وتحقّق من رفض مترجم TypeScript."
      },
      {
        "title": "الدوال العامة واستنتاج النوع",
        "body": "يسمح النوع العام T بإعادة استخدام منطق واحد من دون فقدان تفاصيل نوع البيانات. تعيد الدالة أول عنصر أو undefined إذا كانت المصفوفة فارغة.",
        "code": "function first<T>(items: T[]): T | undefined {\n  return items[0];\n}\nconst lesson = first([\"HTML\", \"CSS\"]);\nconsole.log(lesson?.toLowerCase());",
        "exercise": "استدعِ الدالة على قائمة أعداد وأخرى فارغة وحدّد نوع كل نتيجة."
      },
      {
        "title": "مفاتيح الكائن باستخدام keyof",
        "body": "يقيّد keyof اختيار المفتاح إلى خصائص نوع الكائن المعطى. يحدّد T[K] نوع القيمة لهذا المفتاح، فيظل الناتج مطابقًا للخاصية المختارة.",
        "code": "function pick<T extends object, K extends keyof T>(record: T, key: K): T[K] {\n  return record[key];\n}\nconsole.log(pick({ score: 12, name: \"Nour\" }, \"score\"));",
        "exercise": "جرّب تمرير مفتاح city ثم أضف الخاصية للكائن وقارن نتيجة التحقق."
      },
      {
        "title": "الاتحادات المميّزة لنتيجة عملية",
        "body": "يمكن إعطاء كل فرع خاصية ثابتة مثل status. عند فحصها يعرف المترجم أي حقول موجودة في الفرع، فتظل حالة الخطأ واضحة.",
        "code": "type Result = { status: \"ok\"; value: number } | { status: \"error\"; reason: string };\nfunction message(result: Result) {\n  return result.status === \"ok\" ? String(result.value) : result.reason;\n}",
        "exercise": "أضف حالة loading وطبّق تضييق النوع مع switch."
      }
    ],
    "units": [
      {
        "title": "تحديد الأنواع وتضييقها",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "أنواع عامة ونمذجة النتائج",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          3,
          4,
          5
        ]
      }
    ],
    "capstone": {
      "title": "طبقة أنواع لسجل الدروس",
      "brief": "عرّف نوعًا للدرس ونتيجة بحث مميزة بحقل status. اكتب دالة عامة تختار خاصية مسموحًا بها من السجل.",
      "check": "يمر مفتاح title، ويرفض المترجم مفتاحًا غير معروف وتمرير مدة كنص."
    }
  },
  {
    "id": "go",
    "name": "Go",
    "mark": "Go",
    "color": "#78dfff",
    "category": "languages",
    "description": "تطبيقات الشبكات والخوادم",
    "lessons": [
      {
        "title": "التعريف المختصر",
        "body": "يعرّف الرمز := متغيرًا محليًا ويستنتج نوعه من القيمة. تُستخدم الحزمة fmt للطباعة.",
        "code": "package main\nimport \"fmt\"\nfunc main() {\n    count := 4\n    fmt.Println(count * 3)\n}",
        "quiz": {
          "question": "ما ناتج الطباعة؟",
          "options": [
            "12",
            "7",
            "43"
          ],
          "correct": "12"
        }
      },
      {
        "title": "إرجاع القيمة والخطأ",
        "body": "تُرجع دوال كثيرة نتيجتين: قيمة وخطأ. افحص err أولًا، ثم استخدم القيمة عند نجاح العملية.",
        "code": "package main\nimport (\"fmt\"; \"strconv\")\nfunc main() {\n  count, err := strconv.Atoi(\"12\")\n  if err != nil { fmt.Println(err); return }\n  fmt.Println(count * 2)\n}",
        "exercise": "بدّل \"12\" بحروف وتحقّق من تنفيذ فرع الخطأ."
      },
      {
        "title": "الشرائح والإضافة باستخدام append",
        "body": "تصف الشريحة نطاقًا من مصفوفة. قد تحجز append مصفوفة خلفية جديدة، فاستخدم الشريحة المُعادة لتحتفظ بالعناصر المضافة.",
        "code": "package main\nimport \"fmt\"\nfunc main() {\n    topics := []string{\"HTML\", \"CSS\"}\n    topics = append(topics, \"Go\")\n    fmt.Println(len(topics), topics[2])\n}",
        "exercise": "أضف موضوعين في استدعاء واحد واطبع الشريحة كاملة."
      },
      {
        "title": "البُنى والدوال التابعة لها",
        "body": "تنظّم struct حقول البيانات. يساعد المستقبِل بالمؤشر الدالة على تعديل قيمة البنية التي يملكها المستدعي.",
        "code": "package main\nimport \"fmt\"\ntype Counter struct { Value int }\nfunc (counter *Counter) Add(n int) { counter.Value += n }\nfunc main() {\n    count := Counter{Value: 2}\n    count.Add(3)\n    fmt.Println(count.Value)\n}",
        "exercise": "غيّر المستقبل إلى قيمة عادية وقارن أثر استدعاء Add."
      },
      {
        "title": "الاختبارات باستخدام go test",
        "body": "تبدأ دالة الاختبار بـTest وتستقبل testing.T. ضعها في ملف اسمه ينتهي بـ_test.go. يفيد الاختبار الجدولي في تدقيق عدة أمثلة بمدخلات متقاربة.",
        "code": "package score\nimport \"testing\"\nfunc passing(n int) bool { return n >= 60 }\nfunc TestPassing(t *testing.T) {\n    for _, n := range []int{60, 95} {\n        if !passing(n) { t.Errorf(\"expected %d to pass\", n) }\n    }\n}",
        "exercise": "أضف حالة القيمة 59 وتحقق من أن النتيجة المتوقعة فيها تختلف."
      }
    ],
    "units": [
      {
        "title": "المتغيرات وإرجاع الأخطاء",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "البُنى والاختبارات",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          3,
          4
        ]
      }
    ],
    "capstone": {
      "title": "مقياس دقائق الدراسة",
      "brief": "أنشئ بنية لجلسة، ثم اجمع الدقائق باستخدام شريحة. ارفض القيمة السالبة وغطِّ النتائج باختبار جدولي.",
      "check": "تعطي المدخلات 15 و25 و10 مجموع 50، وتُرفض القيمة -4 برسالة واضحة."
    }
  },
  {
    "id": "rust",
    "name": "Rust",
    "mark": "Rs",
    "color": "#f3a784",
    "category": "languages",
    "description": "برمجة آمنة للذاكرة",
    "lessons": [
      {
        "title": "المتغيرات وقابلية التعديل",
        "body": "تكون ارتباطات let غير قابلة للتعديل افتراضيًا. يسمح let mut بتغيير القيمة المرتبطة بالاسم.",
        "code": "fn main() {\n    let mut score = 4;\n    score += 1;\n    println!(\"{score}\");\n}",
        "quiz": {
          "question": "أي كلمة تسمح بتعديل score؟",
          "options": [
            "fn",
            "let وحدها",
            "mut"
          ],
          "correct": "mut"
        }
      },
      {
        "title": "الاقتراض بدل نقل الملكية",
        "body": "تستطيع الدالة قراءة قيمة يملكها المستدعي عبر مرجع مشترك. استقبل &str لقراءة نص، فيبقى مالك String قادرًا على استخدامه بعد الاستدعاء.",
        "code": "fn length(text: &str) -> usize {\n    text.chars().count()\n}\nfn main() {\n    let name = String::from(\"نور\");\n    println!(\"{}: {}\", name, length(&name));\n}",
        "exercise": "جرّب حرفًا غير لاتيني وقارن chars().count() مع len() الذي يعد البايتات."
      },
      {
        "title": "الخيار Option والتعامل مع الغياب",
        "body": "يصف Option قيمة قد توجد أو تغيب. استخدم match لتوضيح سلوك Some وNone. في المثال تطلب get عنصرًا دون رفع خطأ عندما يتجاوز الفهرس الحدود.",
        "code": "fn main() {\n    let scores = [8, 11, 6];\n    match scores.get(9) {\n        Some(score) => println!(\"Score: {score}\"),\n        None => println!(\"No score at that index\"),\n    }\n}",
        "exercise": "غيّر الفهرس إلى 0 ثم قارن النتيجتين."
      },
      {
        "title": "Result وإرجاع الخطأ بعامل الاستفهام",
        "body": "يمثل Result إما Ok أو Err. ينقل العامل ? الخطأ إلى مستدعي دالة مناسبة، ويتيح استخدام القيمة مباشرةً عند نجاح العملية.",
        "code": "use std::num::ParseIntError;\nfn doubled(text: &str) -> Result<i32, ParseIntError> {\n    let amount = text.parse::<i32>()?;\n    Ok(amount * 2)\n}\nfn main() { println!(\"{:?}\", doubled(\"7\")); }",
        "exercise": "مرّر قيمة غير رقمية ولاحظ شكل Err."
      },
      {
        "title": "التكرار والتحويل باستخدام iter",
        "body": "يمنح iter مراجع للعناصر فلا يستهلك المتجه. يكوّن map محوّلًا كسولًا، وتطلب collect إنتاج النتيجة في حاوية.",
        "code": "fn main() {\n    let points = vec![3, 6, 9];\n    let doubled: Vec<i32> = points.iter().map(|point| point * 2).collect();\n    println!(\"{:?} -> {:?}\", points, doubled);\n}",
        "exercise": "ادرج filter للاحتفاظ بالقيم الأكبر من 4 قبل مضاعفتها."
      }
    ],
    "units": [
      {
        "title": "الملكية والمراجع",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "معالجة النتائج والمجموعات",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          3,
          4
        ]
      }
    ],
    "capstone": {
      "title": "ملخّص درجات المتدرب",
      "brief": "استقبل نصوصًا تمثل الدرجات، وحوّلها عبر Result. اعرض ملخصًا من القيم الصحيحة وبلّغ عن غير القابلة للتحويل.",
      "check": "تنتج القيم 10 و5 و20 مجموع 35. يُرجع إدخال bad خطأ بدل إنهاء البرنامج بلا تفسير."
    }
  },
  {
    "id": "kotlin",
    "name": "Kotlin",
    "mark": "Kt",
    "color": "#d8a5fa",
    "category": "mobile",
    "description": "تطبيقات أندرويد وبرمجة JVM",
    "lessons": [
      {
        "title": "الفرق بين val وvar",
        "body": "عرّف القيمة بـ val عندما لا تحتاج إلى إعادة إسنادها، وبـ var عندما تحتاج إلى تغيير القيمة المرتبطة بالاسم.",
        "code": "fun main() {\n    val step = 2\n    var total = 5\n    total += step\n    println(total)\n}",
        "quiz": {
          "question": "أي متغير يمكن إعادة إسناده؟",
          "options": [
            "كلاهما",
            "total",
            "step"
          ],
          "correct": "total"
        }
      },
      {
        "title": "الأنواع القابلة للعدم",
        "body": "تسمح علامة ? بأن تحمل القيمة null. يستدعي ?. الخاصية عند وجود القيمة، ويتيح ?: اختيار بديل عند غيابها.",
        "code": "fun label(name: String?): String {\n    return name?.trim()?.takeIf { it.isNotEmpty() } ?: \"Guest\"\n}\nfun main() { println(label(null)) }",
        "exercise": "اختبر الدالة بنص فيه مسافات فقط ثم باسم محاط بمسافات."
      },
      {
        "title": "أصناف البيانات والمقارنة",
        "body": "مولّد data class يضيف دوال مثل copy وequals اعتمادًا على معاملات الباني الأساسي. يسمح copy بوصف نسخة معدّلة مع بقاء الكائن الأصلي.",
        "code": "data class Lesson(val title: String, val minutes: Int)\nfun main() {\n    val first = Lesson(\"Kotlin\", 15)\n    val longer = first.copy(minutes = 25)\n    println(longer)\n}",
        "exercise": "ضع نسختين متساويتين في قيمة title وminutes وقارن النتيجة."
      },
      {
        "title": "اختيار فرع باستخدام when",
        "body": "يقبل when فروعًا تعتمد على القيمة. عندما يُستخدم كتعبير يجب تغطية الحالات الممكنة. في المثال يرجع تسمية بحسب العلامة.",
        "code": "fun grade(score: Int): String = when (score) {\n    in 90..100 -> \"Excellent\"\n    in 60..89 -> \"Pass\"\n    in 0..59 -> \"Retry\"\n    else -> \"Invalid\"\n}\nfun main() { println(grade(89)) }",
        "exercise": "اختبر القيم -1 و59 و60 و90 و101."
      }
    ],
    "units": [
      {
        "title": "القيم والأنواع القابلة للعدم",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "السجلات وتدفق الشروط",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "مصنّف تقديرات",
      "brief": "عرّف Student بسجل بيانات، واستعمل when لتحديد التقدير. اقبل اسمًا اختياريًا واستبدل النص الفارغ بتسمية مفهومة.",
      "check": "تعيد الدرجة 60 نتيجة Pass والدرجة 101 نتيجة Invalid، ويظهر «زائر» عند غياب الاسم."
    }
  },
  {
    "id": "swift",
    "name": "Swift",
    "mark": "Sw",
    "color": "#ff9c7e",
    "category": "mobile",
    "description": "تطبيقات أنظمة Apple",
    "lessons": [
      {
        "title": "القيم الاختيارية",
        "body": "يمكن لقيمة Optional أن تحمل قيمة أو تكون nil. يوفّر العامل ?? قيمة افتراضية عند غياب القيمة.",
        "code": "let nickname: String? = nil\nprint(nickname ?? \"Guest\")",
        "quiz": {
          "question": "ما ناتج الطباعة؟",
          "options": [
            "Guest",
            "nil",
            "nickname"
          ],
          "correct": "Guest"
        }
      },
      {
        "title": "التكرار والتصفية",
        "body": "تُعيد filter العناصر التي يطابق فيها التعبير شرطًا. يمثّل $0 الوسيط الأول في التعبير المختصر. تُعيد sorted ترتيبًا جديدًا.",
        "code": "let marks = [14, 6, 10, 8]\nlet passing = marks.filter { $0 >= 10 }.sorted()\nprint(passing)",
        "exercise": "اكتب خطوة تستخدم map لإضافة نقطتين لكل علامة قبل التصنيف."
      },
      {
        "title": "البنى والطرق التي تعدل القيمة",
        "body": "تعرّف struct نوع قيمة. توسم دوال تعديل حقول البنية بكلمة mutating، ويحتاج المستدعي إلى متغيّر var حتى يسمح بالتغيير.",
        "code": "struct Counter {\n    private(set) var value = 0\n    mutating func add(_ amount: Int) { value += amount }\n}\nvar tally = Counter()\ntally.add(4)\nprint(tally.value)",
        "exercise": "جرّب تعريف tally باستخدام let وتوقّع رسالة المترجم."
      },
      {
        "title": "فك القيم الاختيارية بواسطة if let",
        "body": "يُنشئ if let اسمًا لقيمة Optional عندما يكون لها محتوى. يبقى العمل بالقيمة داخل الفرع، ويمكن معالجة حالة الغياب في else.",
        "code": "let raw = \"19\"\nif let count = Int(raw), count > 0 {\n    print(\"Count: \\(count)\")\n} else {\n    print(\"No positive whole number\")\n}",
        "exercise": "جرّب قيمتي 0 و\"ten\" وأكّد الفرع المستخدم لكل منهما."
      }
    ],
    "units": [
      {
        "title": "القيم الاختيارية والمجموعات",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "نمذجة البيانات والتحقق",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "عداد قراءة الصفحات",
      "brief": "عرّف بنية تحوي إجمالي الصفحات، واقرأ قيمًا نصية اختيارية، وأضف الموجب فقط.",
      "check": "بعد إدخال 12 وbad و8 يكون الإجمالي 20 دون تغيير عند النص غير الرقمي."
    }
  },
  {
    "id": "dart",
    "name": "Dart",
    "mark": "Da",
    "color": "#80d4f6",
    "category": "mobile",
    "description": "تطبيقات متعددة المنصات مع Flutter",
    "lessons": [
      {
        "title": "القوائم المقيّدة بنوع",
        "body": "تخزّن List مجموعة مرتبة. يمكن تحديد أن عناصرها أعداد صحيحة باستخدام النوع int.",
        "code": "void main() {\n  final items = <int>[4, 9, 16];\n  print(items.first);\n}",
        "quiz": {
          "question": "ما أول عنصر في القائمة؟",
          "options": [
            "9",
            "16",
            "4"
          ],
          "correct": "4"
        }
      },
      {
        "title": "التعامل مع Future",
        "body": "تمثّل Future نتيجة ستصل لاحقًا. انتظر قيمتها بـ await داخل دالة معلّمة بـ async. يمكن إضافة try وcatch لمعالجة فشل العملية.",
        "code": "Future<int> loadCount() async {\n  await Future<void>.delayed(const Duration(milliseconds: 50));\n  return 4;\n}\nFuture<void> main() async {\n  print(await loadCount());\n}",
        "exercise": "غيّر الدالة لتعيد نصًا وحدث نوع Future بما يناسبه."
      },
      {
        "title": "المعاملات المسمّاة والقيم الافتراضية",
        "body": "تُكتب المعاملات المسماة داخل الأقواس المعقوفة بتعريف الدالة. تتيح كلمة required تعيين اسم يجب تمريره، وتوفر = قيمة افتراضية لغيره.",
        "code": "String caption({required String title, int minutes = 5}) {\n  return '$title ($minutes min)';\n}\nvoid main() {\n  print(caption(title: 'Dart'));\n}",
        "exercise": "استدعِ الدالة بمدة مختلفة، ثم جرّب حذف المعامل title في محرّر يدعم التحقق."
      },
      {
        "title": "كائنات بسيطة مع final",
        "body": "تُعطي final الحقل قيمة مرة واحدة. يسمح this في الباني بتهيئة الخصائص من وسائطه بصياغة مختصرة.",
        "code": "class Lesson {\n  final String title;\n  final int minutes;\n  const Lesson(this.title, this.minutes);\n}\nvoid main() {\n  const lesson = Lesson('Collections', 25);\n  print(lesson.title);\n}",
        "exercise": "أضف دالة في الصنف تُرجع عنوان الدرس مع مدته."
      }
    ],
    "units": [
      {
        "title": "القوائم والعمليات المؤجلة",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "الدوال والأصناف",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "مخطط بدايات الدروس",
      "brief": "أنشئ قائمة بأصناف Lesson، واعرض العنوان والمدة. حمّل قائمة تجريبية داخل Future، وحدد مدة افتراضية في دالة العرض.",
      "check": "يظهر درس بعنوان Dart ومدته خمس دقائق عند ترك المدة الافتراضية."
    }
  },
  {
    "id": "r",
    "name": "R",
    "mark": "R",
    "color": "#93b8ff",
    "category": "data",
    "description": "إحصاء وتحليل البيانات",
    "lessons": [
      {
        "title": "المتجهات والمتوسط",
        "body": "تنشئ c متجهًا من القيم. تحسب mean المتوسط الحسابي بجمع القيم وقسمة المجموع على عددها.",
        "code": "times <- c(6, 12, 18)\nmean(times)",
        "quiz": {
          "question": "ما الناتج؟",
          "options": [
            "36",
            "12",
            "6"
          ],
          "correct": "12"
        }
      },
      {
        "title": "تصفية إطار البيانات",
        "body": "يجمع data.frame أعمدة متساوية الطول. يفصل الفاصل داخل [] بين الصفوف والأعمدة؛ يترك المثال موضع الأعمدة فارغًا للاحتفاظ بها كلها.",
        "code": "marks <- data.frame(name = c(\"A\", \"B\", \"C\"), score = c(6, 12, 15))\npassing <- marks[marks$score >= 10, ]\nprint(passing)",
        "exercise": "أضف عمودًا للصف الدراسي وصفِّ الطلاب حسب الدرجة والصف معًا."
      },
      {
        "title": "القيم الناقصة في المتجهات",
        "body": "يمكن أن تحتوي القيم العددية على NA. افحص الغياب بـis.na، واحذف الناقص أثناء الحساب إذا كان ذلك مناسبًا لبياناتك باستخدام na.rm.",
        "code": "scores <- c(8, NA, 12, 19)\nprint(sum(is.na(scores)))\nprint(mean(scores, na.rm = TRUE))",
        "exercise": "أضف قيمة NA أخرى واذكر سبب بقاء المتوسط كما كان."
      },
      {
        "title": "دمج البيانات وفق معرّف",
        "body": "تجمع merge إطارين بمفتاح مشترك. عند all.x=TRUE تبقى صفوف الإطار الأيسر حتى عندما يغيب المعرّف من الإطار الآخر.",
        "code": "students <- data.frame(id = c(1, 2), name = c(\"Nour\", \"Omar\"))\nscores <- data.frame(id = 2, score = 15)\nprint(merge(students, scores, by = \"id\", all.x = TRUE))",
        "exercise": "أضف نتيجة للطالبة الأولى واعرض الفرق في الخانة المفقودة."
      }
    ],
    "units": [
      {
        "title": "المتجهات وإطارات البيانات",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "تنظيف البيانات ودمجها",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "متوسط الدرجات لكل مجموعة",
      "brief": "كوّن إطارين بأسماء المتدربين والنتائج، وادمجهما حسب المعرّف، واحسب المتوسط لكل مجموعة مع إظهار القيم الناقصة.",
      "check": "يبقى المتدرب بلا نتيجة في الجدول ويظهر NA، ويُحسب المتوسط من النتائج المتوفرة."
    }
  },
  {
    "id": "mysql",
    "name": "MySQL",
    "mark": "My",
    "color": "#89c2fc",
    "category": "data",
    "description": "قواعد بيانات علائقية",
    "lessons": [
      {
        "title": "مفاتيح الجداول",
        "body": "يعرّف المفتاح الأساسي صفًا واحدًا بصورة فريدة. أنشئ جدولًا تُميّز فيه كل بطاقة بمعرّف مستقل.",
        "code": "CREATE TABLE members (\n  id INT PRIMARY KEY,\n  name VARCHAR(80) NOT NULL\n);",
        "quiz": {
          "question": "أي عمود هو المفتاح الأساسي؟",
          "options": [
            "id",
            "name",
            "كلاهما"
          ],
          "correct": "id"
        }
      },
      {
        "title": "الفهارس على أعمدة البحث",
        "body": "يساعد الفهرس القاعدة على الوصول إلى السجلات دون المرور على كل صف عندما يختار مخطط التنفيذ استخدامه. افحصه بـ EXPLAIN، وراعِ تكلفة تحديثه عند الكتابة.",
        "code": "CREATE INDEX members_name_idx ON members(name);\nEXPLAIN SELECT id FROM members WHERE name = 'Nour';",
        "exercise": "قارن خطة استعلام يقارن الاسم كاملًا بخطة بحث تبدأ علامته بـ %."
      },
      {
        "title": "المفاتيح الخارجية وتكامل العلاقات",
        "body": "يطلب FOREIGN KEY أن يشير معرّف الإعارة إلى عضو موجود. استخدم InnoDB للجداول في MySQL، وميّز مفتاح الصف عن مفتاح الربط.",
        "code": "CREATE TABLE loans (\n  id INT PRIMARY KEY,\n  member_id INT NOT NULL,\n  FOREIGN KEY (member_id) REFERENCES members(id)\n) ENGINE=InnoDB;",
        "exercise": "جرّب إضافة member_id غير موجود في جدول members بعد إنشاء الجدولين."
      },
      {
        "title": "اختيار مجموعات ذات عدة شروط",
        "body": "تحدد WHERE نطاق الصفوف التي تُحسب، ثم تقارن HAVING القيمة المجمعة. استعمل شروطًا منطقية واضحة عند اختبار حجم المجموعة ومتوسطها.",
        "code": "SELECT category, COUNT(*) AS total, AVG(price) AS avg_price\nFROM books WHERE available = 1\nGROUP BY category\nHAVING COUNT(*) >= 2 AND AVG(price) < 40;",
        "exercise": "غيّر حد المتوسط وافحص المجموعات التي تختفي."
      }
    ],
    "units": [
      {
        "title": "المفاتيح وقواعد البيانات",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "الفهارس والتجميع",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "استعلام جرد المخزون",
      "brief": "أنشئ جدولًا للمنتجات وآخر للتصنيفات واربطهما بمفتاح خارجي. اجمع المنتجات المتاحة لكل تصنيف.",
      "check": "عندما يضم تصنيف «كتب» منتجين متاحين وثالثًا غير متاح، يكون العدد 2."
    }
  },
  {
    "id": "postgresql",
    "name": "PostgreSQL",
    "mark": "Pg",
    "color": "#92c6ff",
    "category": "data",
    "description": "قواعد بيانات علائقية واستعلامات متقدمة",
    "lessons": [
      {
        "title": "التجميع وعدّ الصفوف",
        "body": "تجمع GROUP BY الصفوف التي تتشارك القيمة نفسها في العمود. تحسب COUNT(*) عدد الصفوف داخل كل مجموعة.",
        "code": "SELECT category, COUNT(*) AS total\nFROM books\nGROUP BY category;",
        "quiz": {
          "question": "ماذا تمثّل total في كل صف؟",
          "options": [
            "عدد التصنيفات",
            "آخر عنوان كتاب",
            "عدد الكتب في التصنيف"
          ],
          "correct": "عدد الكتب في التصنيف"
        }
      },
      {
        "title": "المدخلات ذات التعارض",
        "body": "يسمح INSERT ... ON CONFLICT بتحديد ما سيحدث إذا تعارض الصف مع قيد فريد. يشير EXCLUDED إلى القيم التي حاول الاستعلام إدخالها.",
        "code": "CREATE TABLE settings (key text PRIMARY KEY, value text NOT NULL);\nINSERT INTO settings (key, value) VALUES ('theme', 'dark')\nON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;",
        "exercise": "نفّذ المثال مرة ثانية بقيمة light وطالع عدد الصفوف وقيمة الصف."
      },
      {
        "title": "حقول JSONB والوصول إلى النص",
        "body": "يخزّن JSONB خصائص مرنة داخل عمود. يعيد العامل -> قيمة JSON، ويعيد ->> النص. استخدم الأعمدة العادية للخصائص التي تحتاج قيودًا وعلاقات واضحة.",
        "code": "CREATE TABLE notebooks (id integer PRIMARY KEY, meta jsonb NOT NULL);\nINSERT INTO notebooks VALUES (1, '{\"topic\": \"sql\", \"pages\": 12}');\nSELECT meta->>'topic' AS topic FROM notebooks WHERE id = 1;",
        "exercise": "استخرج pages كنص وحوّله إلى عدد صحيح."
      },
      {
        "title": "إرجاع السجل الذي أُضيف",
        "body": "تضيف RETURNING أعمدة من الصف الذي غيّره أمر الكتابة. يفيد ذلك في الحصول على مفتاح تولّده قاعدة البيانات ضمن الطلب نفسه.",
        "code": "CREATE TABLE notes (\n  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  title text NOT NULL\n);\nINSERT INTO notes (title) VALUES ('Indexes') RETURNING id, title;",
        "exercise": "أضف صفين بأمر INSERT واحد وتحقّق من المعرفين المعادين."
      }
    ],
    "units": [
      {
        "title": "التجميع ومعالجة التعارض",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "JSONB ونتائج الكتابة",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "قاعدة ملاحظات وبيانات وصفية",
      "brief": "أنشئ معرفًا يولّد تلقائيًا وخزّن بيانات التصنيف في JSONB. أعِد المعرف بعد الإدراج ثم استعمله لقراءة الملاحظة.",
      "check": "يظهر معرّف مستقل للسجل الجديد ويسترجع الاستعلام نص التصنيف الصحيح."
    }
  },
  {
    "id": "mongodb",
    "name": "MongoDB",
    "mark": "Mo",
    "color": "#86efad",
    "category": "data",
    "description": "قواعد البيانات الوثائقية",
    "lessons": [
      {
        "title": "إيجاد الوثائق",
        "body": "تخزّن MongoDB السجلات في وثائق داخل مجموعات. استعمل find مع شرط يصف الحقول المطلوبة.",
        "code": "db.books.find({ pages: { $gte: 200 } })",
        "quiz": {
          "question": "ماذا يختار الشرط؟",
          "options": [
            "كتابًا واحدًا دائمًا",
            "كتب من 200 صفحة فأكثر",
            "كتب أقل من 200 صفحة"
          ],
          "correct": "كتب من 200 صفحة فأكثر"
        }
      },
      {
        "title": "إسقاط الحقول وترتيبها",
        "body": "يحدد المعامل الثاني في find الحقول المُعادة. استبعد _id صراحة عندما لا تحتاج إليه، ورتّب النتائج قبل limit لاختيار أعلى الصفوف وفق القيمة.",
        "code": "db.books.find({}, { title: 1, pages: 1, _id: 0 })\n  .sort({ pages: -1, title: 1 })\n  .limit(3)",
        "exercise": "عدّل الاستعلام لعرض أقصر كتابين."
      },
      {
        "title": "خط تجميع للعدّ حسب التصنيف",
        "body": "تمر الوثائق عبر مراحل التجميع بالترتيب. تكوّن $group مجموعة لكل قيمة في الحقل category وتضيف $sum قيمة 1 لكل وثيقة، ثم ترتب $sort النتائج.",
        "code": "db.books.aggregate([\n  { $match: { available: true } },\n  { $group: { _id: \"$category\", total: { $sum: 1 } } },\n  { $sort: { total: -1, _id: 1 } }\n])",
        "exercise": "أضف مرحلة حدّ تعرض أكثر ثلاثة تصنيفات توافرًا."
      },
      {
        "title": "تعديل حقل دون استبدال الوثيقة",
        "body": "تختار updateOne وثيقة مطابقة وتستخدم $set لتعيين الحقول المحددة. افحص matchedCount لتحديد ما إذا طابقت العملية سجلًا.",
        "code": "const result = db.books.updateOne(\n  { slug: \"sql-basics\" },\n  { $set: { available: true } }\n);\nprint(result.matchedCount);",
        "exercise": "اختبر العملية بمعرّف موجود وآخر غائب داخل مجموعة تدريبية."
      }
    ],
    "units": [
      {
        "title": "قراءة الوثائق وترتيبها",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "التعديل والتجميع",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "ملخّص وثائق فهرس الكتب",
      "brief": "أضف وثائق قصيرة تحوي التصنيف والتوافر، وعدّل حقل التوافر عبر $set، ثم اجمع الكتب المتاحة بحسب التصنيف.",
      "check": "إذا ألغيت توافر كتاب من ثلاثة في تصنيف واحد، ينخفض تقرير العدد إلى 2."
    }
  },
  {
    "id": "sqlite",
    "name": "SQLite",
    "mark": "Sq",
    "color": "#8fd7fd",
    "category": "data",
    "description": "قاعدة بيانات محلية داخل ملف",
    "lessons": [
      {
        "title": "الترتيب وحدّ النتائج",
        "body": "تخزّن SQLite البيانات في ملف يمكن للتطبيق التعامل معه مباشرة. تحدّ LIMIT من عدد الصفوف المرجعة.",
        "code": "SELECT name, score\nFROM players\nORDER BY score DESC\nLIMIT 5;",
        "quiz": {
          "question": "ما أقصى عدد للنتائج؟",
          "options": [
            "5",
            "10",
            "عدد الصفوف دائمًا"
          ],
          "correct": "5"
        }
      },
      {
        "title": "المعاملات في عمليات الكتابة",
        "body": "تجمع المعاملة تغييرات مترابطة. تجعل COMMIT جميعها دائمة بعد نجاحها، بينما تتراجع ROLLBACK عن التغييرات داخل المعاملة قبل تثبيتها.",
        "code": "BEGIN;\nUPDATE players SET score = score - 2 WHERE id = 1;\nUPDATE players SET score = score + 2 WHERE id = 2;\nCOMMIT;",
        "exercise": "نفّذ على قاعدة تجريبية ثم أعد التجربة باستخدام ROLLBACK وقارن القيم."
      },
      {
        "title": "فرض قيود المفاتيح الخارجية",
        "body": "تُفعّل قيود العلاقات لكل اتصال في SQLite باستخدام PRAGMA foreign_keys. تأكد من تنفيذها قبل بدء المعاملة. يرفض المحرك إدخال سجل يعتمد على أب غير موجود.",
        "code": "PRAGMA foreign_keys = ON;\nCREATE TABLE students (id INTEGER PRIMARY KEY);\nCREATE TABLE badges (id INTEGER PRIMARY KEY, student_id INTEGER REFERENCES students(id));\nINSERT INTO students VALUES (1);\nINSERT INTO badges VALUES (10, 1);",
        "exercise": "جرّب معرّف طالب 2 ثم أضفه إلى جدول الطلاب وأعد الإدخال."
      }
    ],
    "units": [
      {
        "title": "الاستعلام والمعاملات",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "سلامة المفاتيح والبيانات",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "دفتر نقاط محلي",
      "brief": "اربط جدول لاعبين بجدول نقاط. انقل نقاطًا بين لاعبين في معاملة واحدة، وجرّب التراجع عند وجود خطأ.",
      "check": "يبقى إجمالي النقاط ثابتًا بعد النقل، ويرفض إدراج نتيجة لطالب غير موجود."
    }
  },
  {
    "id": "numpy",
    "name": "NumPy",
    "mark": "Np",
    "color": "#8bc9ff",
    "category": "data",
    "description": "حسابات رقمية بمصفوفات Python",
    "lessons": [
      {
        "title": "عمليات على عناصر المصفوفة",
        "body": "يسرّع ndarray التعامل مع المصفوفات. عند ضرب المصفوفة في عدد، تُضرب كل قيمة في هذا العدد.",
        "code": "import numpy as np\npoints = np.array([1, 3, 5])\nprint(points * 2)",
        "quiz": {
          "question": "ما القيم الناتجة؟",
          "options": [
            "1، 3، 5، 2",
            "9",
            "2، 6، 10"
          ],
          "correct": "2، 6، 10"
        }
      },
      {
        "title": "أبعاد المصفوفة وحساب المحاور",
        "body": "يعرض shape عدد العناصر على كل محور. في مصفوفة ثنائية الأبعاد تطوي sum على axis=0 الصفوف وتترك ناتجًا لكل عمود.",
        "code": "import numpy as np\nmarks = np.array([[2, 4], [5, 7], [1, 3]])\nprint(marks.shape)\nprint(marks.sum(axis=0))",
        "exercise": "احسب المجموع على axis=1 وفسّر عدد القيم في الناتج."
      },
      {
        "title": "بثّ القيم على المحاور",
        "body": "يمكن لـNumPy تمديد القيم افتراضيًا عندما تتوافق الأبعاد. يتطابق طول المتجه في المثال مع عدد الأعمدة، لذلك تضيف العملية قيمة لكل عمود في كل صف.",
        "code": "import numpy as np\nmarks = np.array([[4, 8, 7], [6, 9, 5]])\nbonus = np.array([1, 0, 2])\nprint(marks + bonus)",
        "exercise": "جرّب متجهًا بطول 2 واشرح سبب عدم توافقه مع الأبعاد."
      },
      {
        "title": "الأقنعة المنطقية والفهرسة",
        "body": "ينتج شرط المقارنة قناعًا منطقيًا له شكل المصفوفة. يختار arr[mask] العناصر التي تقابل True، وتصبح النتيجة قائمة قيم مطابقة.",
        "code": "import numpy as np\nscores = np.array([8, 11, 5, 16])\npassing = scores >= 10\nprint(passing)\nprint(scores[passing])",
        "exercise": "استعمل القناع لحساب نسبة الناجحين دون تحويل المصفوفة إلى قائمة."
      }
    ],
    "units": [
      {
        "title": "المصفوفات والمحاور",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "البث والتصفية",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "مصفوفة علامات صف",
      "brief": "ضع كل طالب في صف وكل مادة في عمود. أضف مكافآت مختلفة للأعمدة، واستخرج الدرجات التي تساوي 10 أو أعلى.",
      "check": "تبقى أبعاد المصفوفة 2×3، ويضم الناتج المنتقى كل القيم التي بلغت 10 فقط."
    }
  },
  {
    "id": "pandas",
    "name": "Pandas",
    "mark": "Pd",
    "color": "#cfacff",
    "category": "data",
    "description": "تنظيم البيانات الجدولية في Python",
    "lessons": [
      {
        "title": "تصفية الجدول",
        "body": "يمثّل DataFrame جدولًا بعناوين أعمدة. ينتج تعبير المقارنة شرطًا مستقلًا لكل صف، ويمكن استعماله لاختيار الصفوف المطلوبة.",
        "code": "import pandas as pd\nscores = pd.DataFrame({\"score\": [7, 11, 13]})\nprint(scores[scores[\"score\"] >= 10])",
        "quiz": {
          "question": "كم صفًا يبقى بعد التصفية؟",
          "options": [
            "ثلاثة صفوف",
            "صفّان",
            "صف واحد"
          ],
          "correct": "صفّان"
        }
      },
      {
        "title": "التجميع حسب التصنيف",
        "body": "تجمع groupby الصفوف ذات المفتاح نفسه. اختر عمودًا للحساب ثم طبّق mean لتحصل على متوسط مستقل لكل مجموعة.",
        "code": "import pandas as pd\nmarks = pd.DataFrame({\"group\": [\"A\", \"A\", \"B\"], \"score\": [6, 10, 12]})\nprint(marks.groupby(\"group\")[\"score\"].mean())",
        "exercise": "أضف صفًا جديدًا للمجموعة B وقارن متوسطها قبل الإضافة وبعدها."
      },
      {
        "title": "قراءة CSV وتحويل الأنواع",
        "body": "يقرأ read_csv الرؤوس وينظّم البيانات في إطار. تتيح dtype تحديد عمود نصّي بوضوح، وهو مفيد لمنع فقدان الأصفار في أرقام الرموز والمعرّفات.",
        "code": "from io import StringIO\nimport pandas as pd\nsource = StringIO(\"code,score\\n007,12\\n009,18\\n\")\nframe = pd.read_csv(source, dtype={\"code\": \"string\"})\nprint(frame.loc[0, \"code\"])",
        "exercise": "اقرأ البيانات دون ضبط dtype وقارن قيمة الرمز الأول."
      },
      {
        "title": "إضافة بيانات من جدول آخر",
        "body": "تربط merge الإطارين على عمود مشترك. يسمح validate بتأكيد افتراض عن تعدد السجلات، مثل وجود صف واحد لكل مفتاح في كل إطار.",
        "code": "import pandas as pd\na = pd.DataFrame({\"id\": [1, 2], \"name\": [\"Nour\", \"Omar\"]})\nb = pd.DataFrame({\"id\": [2], \"score\": [15]})\nprint(a.merge(b, on=\"id\", how=\"left\", validate=\"one_to_one\"))",
        "exercise": "كرّر المعرّف 2 في الإطار الثاني وانظر كيف يكشف validate المشكلة."
      }
    ],
    "units": [
      {
        "title": "القراءة والتصفية",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "التجميع والربط",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "تقرير حضور ورشة",
      "brief": "اقرأ ملفين للسجل والحضور، وادمجهما بمعرّف نصّي يحافظ على الأصفار، واجمع عدد الحاضرين لكل ورشة.",
      "check": "يبقى المعرف 007 دون تغيير، ويظهر فقط العدد المنتمي لكل ورشة."
    }
  },
  {
    "id": "scipy",
    "name": "SciPy",
    "mark": "Sc",
    "color": "#a0bcff",
    "category": "data",
    "description": "أدوات Python للحساب العلمي",
    "lessons": [
      {
        "title": "حساب البعد الإقليدي",
        "body": "تقدّم scipy.spatial أدوات للمسافات. المسافة الإقليدية في بُعدين هي طول الخط المستقيم بين النقطتين.",
        "code": "from scipy.spatial.distance import euclidean\nprint(euclidean([0, 0], [3, 4]))",
        "quiz": {
          "question": "ما المسافة الناتجة؟",
          "options": [
            "5",
            "7",
            "25"
          ],
          "correct": "5"
        }
      },
      {
        "title": "اختبار المتوسط",
        "body": "يختبر ttest_1samp فرضية أن متوسط مجتمع العينة يساوي قيمة معيّنة. استخدمه لعينة مستقلة واستعن بسياق الدراسة لتفسير قيمة p وحجم الفرق.",
        "code": "from scipy.stats import ttest_1samp\nresult = ttest_1samp([9, 10, 11, 12, 13], popmean=10)\nprint(result.statistic, result.pvalue)",
        "exercise": "بدّل المتوسط المرجعي بـ 11 ولاحظ تغير إحصائية الاختبار."
      },
      {
        "title": "ملاءمة خط بسيط مع بيانات",
        "body": "تعيد linregress ميل خط وانطلاقه مع مقاييس إضافية. افحص مدى ملاءمة النموذج قبل استعماله للتنبؤ خارج قيم العينة.",
        "code": "from scipy.stats import linregress\nhours = [1, 2, 3, 4]\nscores = [5, 7, 9, 11]\nfit = linregress(hours, scores)\nprint(fit.slope, fit.intercept)",
        "exercise": "غيّر النقطة الأخيرة وحدّد كيف تغيّر الميل."
      }
    ],
    "units": [
      {
        "title": "المسافات والاختبار الإحصائي",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "التقدير الخطي",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "نموذج مبسّط لتغيّر الدرجات",
      "brief": "جرّب linregress على أربع نقاط معلومة، واحسب الفرق بين النتيجة المتوقعة والمقاسة عند إحداثي جديد.",
      "check": "إذا كانت القيم 5 و7 و9 و11 للساعات 1 إلى 4، فالميل 2 والتنبؤ عند 5 يساوي 13."
    }
  },
  {
    "id": "nodejs",
    "name": "Node.js",
    "mark": "Nd",
    "color": "#91eaa5",
    "category": "web",
    "description": "تشغيل JavaScript خارج المتصفح",
    "lessons": [
      {
        "title": "قراءة ملف محلي",
        "body": "يوفّر Node.js وحدات لنظام الملفات. تُعيد readFile محتوى الملف، ويسمح اختيار utf8 بالتعامل معه كنص.",
        "code": "import { readFile } from \"node:fs/promises\";\nconst notes = await readFile(\"notes.txt\", \"utf8\");\nconsole.log(notes);",
        "quiz": {
          "question": "ما وظيفة utf8 هنا؟",
          "options": [
            "تحديد حجم الملف",
            "إنشاء ملف جديد",
            "فك ترميز الملف كنص"
          ],
          "correct": "فك ترميز الملف كنص"
        }
      },
      {
        "title": "إنشاء خادم محلي بسيط",
        "body": "تعالج createServer كل طلب باستخدام دالة. تحدد الترويسة نوع المحتوى. اربط الخادم بـ 127.0.0.1 لاختبار المسار محليًا.",
        "code": "import { createServer } from \"node:http\";\ncreateServer((request, response) => {\n  response.setHeader(\"Content-Type\", \"application/json\");\n  response.end(JSON.stringify({ path: request.url }));\n}).listen(3000, \"127.0.0.1\");",
        "exercise": "افتح الخادم عبر المتصفح بمسارين مختلفين وقارن قيمة path."
      },
      {
        "title": "تحديد مسارات الخادم وحالة الرد",
        "body": "افحص طريقة الطلب والمسار لاختيار الرد. يُظهر الرمز 404 غياب المسار، ويمكن وضع عنوان أساسي ثابت عند تحليل عنوان الطلب المحلي.",
        "code": "import { createServer } from \"node:http\";\ncreateServer((req, res) => {\n  const path = new URL(req.url, \"http://localhost\").pathname;\n  const found = req.method === \"GET\" && path === \"/health\";\n  res.writeHead(found ? 200 : 404, { \"Content-Type\": \"application/json\" });\n  res.end(JSON.stringify({ ok: found }));\n}).listen(3000, \"127.0.0.1\");",
        "exercise": "جرّب /health مع معامل في العنوان ثم جرّب /unknown وقارن حالتي الرد."
      },
      {
        "title": "تيارات قراءة الملفات",
        "body": "يتيح createReadStream قراءة الملف على دفعات بدل تحميله كاملًا. يدير pipeline إغلاق الأطراف ونقل الأخطاء. تُرسل البيانات هنا إلى المخرج النصي للطرفية.",
        "code": "import { createReadStream } from \"node:fs\";\nimport { pipeline } from \"node:stream/promises\";\nawait pipeline(createReadStream(\"notes.txt\"), process.stdout);",
        "exercise": "شغّل المثال بملف موجود ثم غيّر اسمه وتحقّق من الخطأ."
      }
    ],
    "units": [
      {
        "title": "الملفات والخادم",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "المسارات والتيارات",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "واجهة محلية لقائمة الدروس",
      "brief": "ابنِ مسار /health يعيد حالة الخدمة ومسار /lessons يقرأ ملف JSON. اختبر ملفًا غائبًا ومسارًا غير معروف.",
      "check": "يعيد /health الحالة 200، والمسار الغائب 404، ويظل الخادم قادرًا على الرد بعد خطأ قراءة الملف."
    }
  },
  {
    "id": "django",
    "name": "Django",
    "mark": "Dj",
    "color": "#8de9b0",
    "category": "web",
    "description": "إطار Python لبناء تطبيقات الويب",
    "lessons": [
      {
        "title": "العروض والاستجابات",
        "body": "يستقبل العرض الطلب ويعيد استجابة HTTP. يمكن ربطه بمسار محدد في إعدادات عناوين التطبيق.",
        "code": "from django.http import HttpResponse\n\ndef welcome(request):\n    return HttpResponse(\"Welcome!\")",
        "quiz": {
          "question": "ما الذي يعيده العرض؟",
          "options": [
            "مصفوفة بيانات",
            "استجابة HTTP",
            "مسار الطلب"
          ],
          "correct": "استجابة HTTP"
        }
      },
      {
        "title": "ربط مسار بعرض",
        "body": "تضع urlpatterns علاقة بين مسار ودالة عرض. تسمية المسار تفيد في توليد الرابط داخل القوالب. يفترض المثال وجود welcome في views.py.",
        "code": "from django.urls import path\nfrom .views import welcome\n\nurlpatterns = [path(\"welcome/\", welcome, name=\"welcome\")]",
        "exercise": "أنشئ عرضًا ثانيًا واربطه بعنوان مختلف."
      },
      {
        "title": "إنشاء نموذج بيانات وترحيله",
        "body": "يصف Model بنية السجلات. دوّن تغييرات الجداول باستخدام makemigrations ثم طبّقها بـmigrate قبل إنشاء السجلات. ضع التعريف في models.py داخل تطبيق مسجل.",
        "code": "from django.db import models\n\nclass Lesson(models.Model):\n    title = models.CharField(max_length=100)\n    published = models.BooleanField(default=False)\n\n# python manage.py makemigrations\n# python manage.py migrate",
        "exercise": "أنشئ سجلين في shell واستخدم filter لعرض الدروس المنشورة."
      },
      {
        "title": "قالب يستقبل بيانات من العرض",
        "body": "تربط render بين الطلب واسم القالب وقاموس السياق. اكتب المتغيّر داخل الأقواس المزدوجة. في القوالب العادية، ينسّق Django النص المُدرج بما يناسب HTML.",
        "code": "# views.py\nfrom django.shortcuts import render\n\ndef catalog(request):\n    return render(request, \"catalog.html\", {\"title\": \"المسارات\"})\n# templates/catalog.html\n# <h1>{{ title }}</h1>",
        "exercise": "مرّر قائمة مسارات واستخدم حلقة القالب لعرضها."
      }
    ],
    "units": [
      {
        "title": "العروض والمسارات",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "النماذج والقوالب",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "دليل دروس منشورة",
      "brief": "أنشئ نموذج Lesson مع حقل published، واكتب عرضًا يمرّر الدروس المنشورة إلى قالب مرتب حسب العنوان.",
      "check": "إذا كانت لديك ثلاثة سجلات، اثنان منشوران، يظهر الاثنان المنشوران فقط في القالب."
    }
  },
  {
    "id": "vue",
    "name": "Vue",
    "mark": "Vu",
    "color": "#7fe5ba",
    "category": "web",
    "description": "بناء واجهات تفاعلية",
    "lessons": [
      {
        "title": "الحالة التفاعلية",
        "body": "تُنشئ ref قيمة تفاعلية. يعرض القالب القيمة ويحدّثها عند النقر باستخدام توجيه ‎@click.",
        "code": "<script setup>\nimport { ref } from \"vue\";\nconst count = ref(0);\n</script>\n<template>\n  <button @click=\"count++\">{{ count }}</button>\n</template>",
        "quiz": {
          "question": "ما قيمة count بعد نقرتين؟",
          "options": [
            "2",
            "0",
            "1"
          ],
          "correct": "2"
        }
      },
      {
        "title": "القيم المشتقة باستخدام computed",
        "body": "تُعيد computed حساب القيمة المشتقة وفق الاعتماديات التفاعلية عند الحاجة. استخدمها للعرض بدل تغيير البيانات داخل الحساب نفسه.",
        "code": "<script setup>\nimport { ref, computed } from \"vue\";\nconst items = ref([6, 4, 8]);\nconst total = computed(() => items.value.reduce((sum, n) => sum + n, 0));\n</script>\n<template><p>{{ total }}</p></template>",
        "exercise": "أضف زرًّا يدخل قيمة جديدة في القائمة وراقب تحديث المجموع."
      },
      {
        "title": "المكوّنات وتمرير خصائص من الأب",
        "body": "تعلن defineProps القيم التي يتلقاها المكوّن من الأب. اربط القيم الديناميكية عند استدعاء المكوّن في قالب الأب باستعمال النقطتين قبل اسم الخاصية.",
        "code": "<script setup>\ndefineProps({ title: { type: String, required: true }, minutes: Number });\n</script>\n<template><article><h2>{{ title }}</h2><p>{{ minutes }} min</p></article></template>",
        "exercise": "استدعِ المكوّن مرتين من الأب بمدتين مختلفتين باستخدام :minutes."
      },
      {
        "title": "ربط حقول الإدخال بالحالة",
        "body": "يجمع v-model قراءة قيمة الحقل وتحديث المرجع عند تغيّره. تفيد المعدّلة .trim في تجاوز المسافات على طرفي النص.",
        "code": "<script setup>\nimport { ref } from \"vue\";\nconst query = ref(\"\");\n</script>\n<template>\n  <label>البحث <input v-model.trim=\"query\"></label>\n  <p v-if=\"query\">{{ query }}</p>\n</template>",
        "exercise": "أضف زرًا لمسح الحقل عن طريق تعديل query من القالب."
      }
    ],
    "units": [
      {
        "title": "الحالة والاشتقاق",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "المكوّنات والنماذج",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "بطاقة بحث متفاعلة",
      "brief": "صمّم قائمة موضوعات مع حقل v-model وحساب computed للنتائج، وقدّم كل موضوع في مكوّن فرعي.",
      "check": "يتحدّث عداد النتائج مع الكتابة، وتعود جميع النتائج عندما يمسح المستخدم النص."
    }
  },
  {
    "id": "angular",
    "name": "Angular",
    "mark": "Ng",
    "color": "#faa3bb",
    "category": "web",
    "description": "إطار لتطبيقات الويب",
    "lessons": [
      {
        "title": "قوالب المكوّنات",
        "body": "يربط المكوّن قالب العرض بحالته. تضع الأقواس المزدوجة قيمة الحقل داخل نص القالب.",
        "code": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-welcome\",\n  template: \"<h1>{{ title }}</h1>\"\n})\nexport class Welcome {\n  title = \"Welcome\";\n}",
        "quiz": {
          "question": "ماذا يظهر داخل h1؟",
          "options": [
            "title",
            "app-welcome",
            "Welcome"
          ],
          "correct": "Welcome"
        }
      },
      {
        "title": "الأحداث في القالب",
        "body": "يربط (click) حدث النقر بتعبير أو دالة على المكوّن. بعد تحديث الحقل يعرض القالب قيمته من خلال الاستيفاء.",
        "code": "import { Component } from \"@angular/core\";\n@Component({ selector: \"app-count\", template: '<button (click)=\"count = count + 1\">{{ count }}</button>' })\nexport class Counter { count = 0; }",
        "exercise": "أضف زرًا يصفر العداد."
      },
      {
        "title": "الإشارات والقيم المحسوبة",
        "body": "تخزّن signal حالة قابلة للقراءة والتحديث. تتتبّع computed الإشارات التي تقرؤها أثناء الحساب وتعيد قيمة مشتقة عند الحاجة.",
        "code": "import { Component, computed, signal } from \"@angular/core\";\n@Component({ selector: \"app-cart\", template: '<button (click)=\"add()\">{{ total() }}</button>' })\nexport class Cart {\n  quantity = signal(1);\n  total = computed(() => this.quantity() * 7);\n  add() { this.quantity.update(n => n + 1); }\n}",
        "exercise": "حوّل السعر إلى إشارة وعدّل السعر والكمية بشكل مستقل."
      },
      {
        "title": "تمرير الخصائص للمكوّن",
        "body": "يتيح @Input استقبال قيمة من القالب الأب، وتستخدم الأقواس المربعة لربط تعبير مثل متغيّر أو حساب. يحافظ هذا على قيمة واحدة للمعلومة في المكوّن الأب.",
        "code": "import { Component, Input } from \"@angular/core\";\n@Component({ selector: \"app-score\", template: '<p>{{ value }} نقطة</p>' })\nexport class Score {\n  @Input({ required: true }) value!: number;\n}\n// قالب الأب: <app-score [value]=\"points\"></app-score>",
        "exercise": "في قالب الأب، اربط قيمة ثابتة عددية ثم بدّلها بقيمة من كائن الطالب."
      }
    ],
    "units": [
      {
        "title": "القوالب والأحداث",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "الإشارات وتمرير الخصائص",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "بطاقة عداد تقدم",
      "brief": "حافظ على عدد الدروس المكتملة في signal، واحسب النسبة بمكوّن أب، واعرضها داخل مكوّن يعرض قيمة Input.",
      "check": "عند إكمال درس واحد من أربعة تظهر 25٪، وعند إتمام الرابع يظهر 100٪."
    }
  },
  {
    "id": "bootstrap",
    "name": "Bootstrap",
    "mark": "Bs",
    "color": "#cdaeff",
    "category": "web",
    "description": "مكوّنات وتنسيقات جاهزة للويب",
    "lessons": [
      {
        "title": "شبكة متجاوبة",
        "body": "تتكوّن شبكة Bootstrap من 12 وحدة. يحتل col-md-6 نصف الصف عند عرض md فأكبر، بينما يسمح col-12 بملء الصف على الهاتف.",
        "code": "<div class=\"row\">\n  <div class=\"col-12 col-md-6\">A</div>\n  <div class=\"col-12 col-md-6\">B</div>\n</div>",
        "quiz": {
          "question": "كم عمودًا يظهر بجوار بعضه عند عرض md؟",
          "options": [
            "اثنا عشر",
            "اثنان",
            "واحد"
          ],
          "correct": "اثنان"
        }
      },
      {
        "title": "أدوات الهوامش والمسافات",
        "body": "تكتب Bootstrap أدوات مثل p-3 للحشو وgap-2 للفجوة. استعمل d-flex لتمكين توزيع العناصر مع فجوة داخل شريط الأزرار.",
        "code": "<div class=\"d-flex flex-wrap gap-2 p-3\">\n  <button class=\"btn btn-primary\">حفظ</button>\n  <button class=\"btn btn-outline-secondary\">إلغاء</button>\n</div>",
        "exercise": "اضبط قيمة gap وشاهد اختلاف المسافة بين الزرين."
      },
      {
        "title": "تنظيم نموذج باستخدام أصناف Bootstrap",
        "body": "يوفّر form-label وform-control قواعد للتسمية والحقل. يربط for وid الحقل بتسميته، ويصل aria-describedby الحقل بالنص التوضيحي.",
        "code": "<label for=\"alias\" class=\"form-label\">الاسم الظاهر</label>\n<input id=\"alias\" class=\"form-control\" aria-describedby=\"alias-help\">\n<p id=\"alias-help\" class=\"form-text\">يظهر الاسم بجوار التعليقات.</p>",
        "exercise": "أضف حقلًا ثانيًا وزر حفظ مع مسافات مناسبة."
      }
    ],
    "units": [
      {
        "title": "الشبكة والمسافات",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "مواءمة النماذج",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "بطاقة تسجيل متجاوبة",
      "brief": "استخدم شبكة Bootstrap لتنظيم نموذج الاسم والمدة مع تسميات ورسالة توضيح. افصل الأزرار بفراغ واضح.",
      "check": "تظهر الحقول عموديًا على الهاتف، ويمكن الوصول إلى الحقلين والزر بلوحة المفاتيح."
    }
  },
  {
    "id": "jquery",
    "name": "jQuery",
    "mark": "Jq",
    "color": "#83bdff",
    "category": "web",
    "description": "مكتبة للتعامل مع عناصر الصفحة",
    "lessons": [
      {
        "title": "اختيار العناصر",
        "body": "تختار دالة $ العناصر باستخدام محددات CSS. تغيّر text محتوى العنصر النصّي المطابق.",
        "code": "$(\"#status\").text(\"Saved\");",
        "quiz": {
          "question": "ما الذي يستهدفه #status؟",
          "options": [
            "عنصر معرّفه status",
            "أي فقرة",
            "جميع عناصر الصنف status"
          ],
          "correct": "عنصر معرّفه status"
        }
      },
      {
        "title": "الاشتراك في حدث",
        "body": "يُرفق on معالجًا بأحداث العنصر المحدد. استخدم prop لتعديل الخصائص المنطقية لعناصر النموذج مثل checked وdisabled.",
        "code": "$(\"#toggle\").on(\"click\", function () {\n  const isDisabled = $(\"#save\").prop(\"disabled\");\n  $(\"#save\").prop(\"disabled\", !isDisabled);\n});",
        "exercise": "أضف زرّين بالمعرّفين toggle وsave واختبر تشغيل وإيقاف زر الحفظ."
      },
      {
        "title": "تفويض الأحداث لعناصر ديناميكية",
        "body": "تستطيع on إتاحة معالج يستهدف عناصر ستضاف إلى الحاوية لاحقًا. اقرأ this باستخدام دالة عادية، لأنه يشير حينها إلى العنصر المطابق.",
        "code": "$(\"#topics\").on(\"click\", \"button[data-topic]\", function () {\n    $(\"#active-topic\").text($(this).attr(\"data-topic\"));\n});",
        "exercise": "أضف زرًا جديدًا بعد تنفيذ الشفرة وتحقق من استجابة النقر."
      }
    ],
    "units": [
      {
        "title": "الاختيار والأحداث",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "التعامل مع العناصر الديناميكية",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "شريط اختيار الموضوع",
      "brief": "اربط حدثًا واحدًا بطبقة أزرار، وأضف زرًا بعد تحميل الصفحة، ثم اعرض اسم الموضوع النشط كنص.",
      "check": "يعمل الزر الجديد مثل الزرين الأصليين وتظهر التسمية الصحيحة في عنصر الحالة."
    }
  },
  {
    "id": "sass",
    "name": "Sass",
    "mark": "Sa",
    "color": "#faa9d1",
    "category": "web",
    "description": "كتابة أنماط CSS قابلة لإعادة الاستخدام",
    "lessons": [
      {
        "title": "المتغيرات",
        "body": "احفظ القيم المتكررة في متغير يبدأ اسمه بعلامة الدولار. يحوّل Sass الملف إلى CSS بعد استبدال المتغير بقيمته.",
        "code": "$spacing: 1rem;\n.panel {\n  padding: $spacing;\n  gap: $spacing;\n}",
        "quiz": {
          "question": "ما قيمة gap بعد التحويل؟",
          "options": [
            "0",
            "$spacing",
            "1rem"
          ],
          "correct": "1rem"
        }
      },
      {
        "title": "المزج وإعادة استخدام الأنماط",
        "body": "يتيح @mixin مشاركة قواعد تقبل معاملات. يولد @include القواعد داخل المحدد المطلوب. أعطِ المعامل قيمة افتراضية عندما تستخدمها كثيرًا.",
        "code": "@mixin panel($gap: 1rem) {\n  display: grid;\n  gap: $gap;\n}\n.cards { @include panel(2rem); }\n.sidebar { @include panel; }",
        "exercise": "أضف محددًا ثالثًا بقيمة فجوة مختلفة واختبر CSS الناتج."
      },
      {
        "title": "تقسيم ملفات الأنماط عبر use",
        "body": "يجلب @use المتغيرات والدوال تحت مساحة اسم. ضع إعدادات اللون في وحدة صغيرة واستخدم القيمة عبر بادئة الوحدة.",
        "code": "// _theme.scss\n$accent: #72ecc2;\n// app.scss\n@use \"theme\";\n.primary { background: theme.$accent; }",
        "exercise": "قسّم المثال إلى الملفين وأضف متغيّرًا للحشو من الوحدة نفسها."
      }
    ],
    "units": [
      {
        "title": "المتغيرات والقواعد المشتركة",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "الوحدات وإعادة الاستخدام",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "سمات لواجهتين",
      "brief": "ضع الألوان والمسافات في ملف وحدة واحد، واكتب mixin يتيح ضبط فجوة البطاقات بين صفحتين.",
      "check": "عند تغيير لون الوحدة يتغير لون كل الصفحات التي تستوردها بعد توليد CSS."
    }
  },
  {
    "id": "xml",
    "name": "XML",
    "mark": "Xml",
    "color": "#f5a888",
    "category": "tools",
    "description": "وصف البيانات بصيغة نصية منظمة",
    "lessons": [
      {
        "title": "العنصر الجذر",
        "body": "تحتاج وثيقة XML إلى عنصر جذر واحد يحتوي بقية العناصر. أغلق الوسوم بترتيب معاكس لترتيب فتحها.",
        "code": "<library>\n  <book><title>Algebra</title></book>\n</library>",
        "quiz": {
          "question": "ما اسم العنصر الجذر؟",
          "options": [
            "title",
            "library",
            "book"
          ],
          "correct": "library"
        }
      },
      {
        "title": "السمات والرموز المحجوزة",
        "body": "ضع قيمة السمة بين علامتي اقتباس. داخل النص يُكتب & على هيئة &amp; ويُكتب < على هيئة &lt; حتى يميزه القارئ من حدود الوسوم.",
        "code": "<course id=\"web\">\n  <title>HTML &amp; CSS</title>\n  <example>2 &lt; 3</example>\n</course>",
        "exercise": "أضف عنوانًا فيه علامة & وتحقّق من إمكان قراءة الملف."
      },
      {
        "title": "مساحات الأسماء لتمييز عناصر متشابهة",
        "body": "تربط xmlns بادئةً بعنوان يميّز مجموعة من العناصر. يمكن وضع عنصرين بالاسم المحلي نفسه إذا كانت البادئتان تنتميان إلى نطاقين مختلفين.",
        "code": "<catalog xmlns:web=\"urn:academy:web\" xmlns:data=\"urn:academy:data\">\n  <web:topic>HTML</web:topic>\n  <data:topic>SQL</data:topic>\n</catalog>",
        "exercise": "أضف نطاقًا خاصًا بأدوات التطوير وأدرج عنصر topic تحته."
      }
    ],
    "units": [
      {
        "title": "العناصر والبنية",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "الترميز ومساحات الأسماء",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "فهرس دورات XML",
      "brief": "جهّز كتالوجًا بجذر واحد، وضع موضوعات الويب والبيانات في نطاقين منفصلين. جرّب عنوانًا يحتوي &.",
      "check": "يستطيع قارئ XML فتح الملف، ويجد عنصرَي topic مختلفين في فضاءين منفصلين."
    }
  },
  {
    "id": "js_json",
    "name": "JSON",
    "mark": "{ }",
    "color": "#f3cf78",
    "category": "tools",
    "description": "تبادل البيانات بين التطبيقات",
    "lessons": [
      {
        "title": "الكائنات والمصفوفات",
        "body": "يستخدم JSON علامات اقتباس مزدوجة حول مفاتيح الكائن والنصوص. يمكن أن تحمل المصفوفة عدة قيم مرتبة.",
        "code": "{\n  \"name\": \"Nour\",\n  \"topics\": [\"HTML\", \"CSS\"],\n  \"active\": true\n}",
        "quiz": {
          "question": "ما نوع قيمة topics؟",
          "options": [
            "مصفوفة",
            "نص",
            "رقم"
          ],
          "correct": "مصفوفة"
        }
      },
      {
        "title": "تحويل الكائن والنص",
        "body": "تعيد JSON.stringify نص JSON من القيمة، وتعيد JSON.parse قيمة من النص. تحقّق من شكل الحقول بعد التحويل قبل استعمال كائن جاء من الخارج.",
        "code": "const raw = JSON.stringify({ topics: [\"HTML\", \"CSS\"] });\nconst saved = JSON.parse(raw);\nconsole.log(Array.isArray(saved.topics));",
        "exercise": "غيّر قيمة topics إلى نص واختبر نتيجة Array.isArray."
      },
      {
        "title": "التعامل مع JSON غير صالح",
        "body": "تطرح JSON.parse خطأ عند وجود فاصلة زائدة أو صيغة غير سليمة. افصل صحة البنية عن التحقق من نوع الحقول والقيم التي يحتاجها التطبيق.",
        "code": "function parseLesson(raw) {\n  try {\n    const value = JSON.parse(raw);\n    return typeof value?.title === \"string\" ? value.title : null;\n  } catch {\n    return null;\n  }\n}\nconsole.log(parseLesson('{\"title\":\"CSS\"}'));",
        "exercise": "جرّب فاصلة زائدة وقيمة رقمية للعنوان وبيانات سليمة."
      }
    ],
    "units": [
      {
        "title": "بناء البيانات وتحويلها",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "التحقق من النصوص المدخلة",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "مستورد قائمة دروس",
      "brief": "عرّف صيغة JSON لقائمة دروس تحتوي title وminutes. اقرأ النص، وتحقق من نوع كل عنصر قبل عرضه.",
      "check": "تُقبل قائمة بعناوين نصية ومدد رقمية، وتُرفض البيانات التالفة أو ذات رقم عنوان."
    }
  },
  {
    "id": "git",
    "name": "Git",
    "mark": "Gt",
    "color": "#ff9e8c",
    "category": "tools",
    "description": "تتبّع إصدارات الشفرة",
    "lessons": [
      {
        "title": "فحص الحالة والاختلافات",
        "body": "يعرض git status الملفات المعدّلة أو غير المتتبعة. يعرض git diff التغييرات التي لم تُضف إلى منطقة التجهيز.",
        "code": "git status --short\ngit diff",
        "quiz": {
          "question": "أي أمر يعرض تفاصيل تعديلات الأسطر؟",
          "options": [
            "git status --short",
            "git init",
            "git diff"
          ],
          "correct": "git diff"
        }
      },
      {
        "title": "التجهيز وتثبيت التغيير",
        "body": "تضيف git add نسخة الملف الحالية إلى مساحة التجهيز. اعرض الفرق المجهّز ثم ثبّت مجموعة تغييرات متماسكة برسالة تصف غرضها. جرّب الأوامر داخل مستودع التدريب.",
        "code": "git add index.html\ngit diff --staged\ngit commit -m \"Add course index\"",
        "exercise": "حرّر ملفين وجهّز واحدًا فقط ثم اعرض الفرق لمعرفة ما سيدخل في التثبيت."
      },
      {
        "title": "عزل التغييرات في فرع",
        "body": "أنشئ فرعًا للتعديل قبل تغيير الملفات. تستمر الإشارة إلى الفرع الأساسي عند موضعها حتى تدمج العمل. نظّف مجلد العمل أو ثبّت تعديلاته قبل التبديل إذا أثرت في الفرع الآخر.",
        "code": "git switch -c lesson-search\ngit add app.js\ngit commit -m \"Add lesson search filter\"\ngit log --oneline -3",
        "exercise": "تحقق من اسم الفرع الحالي باستخدام git branch --show-current."
      },
      {
        "title": "قراءة السجل وإظهار محتوى نسخة",
        "body": "يعرض git log مجموعة التثبيتات وأوصافها. يسمح git show بمعرفة الملفات والأسطر في تثبيت محدد، وHEAD يشير إلى التثبيت الحالي.",
        "code": "git log --oneline -5\ngit show --stat HEAD\ngit show HEAD:index.html",
        "exercise": "استبدل HEAD بمعرّف تثبيت أقدم وقارن محتوى الملف."
      },
      {
        "title": "دمج فرع وفهم التعارض",
        "body": "يضم merge عمل الفرع المطلوب إلى الفرع الحالي. عند تعارض السطور يضع Git علامات داخل الملف؛ اختر المحتوى المناسب وتحقق من عمله ثم جهّزه قبل إكمال الدمج.",
        "code": "git switch main\ngit merge lesson-search\ngit status\n# بعد إصلاح التعارض في محرر النصوص:\n# git add app.js\n# git commit",
        "exercise": "في مستودع تدريب، عدّل السطر نفسه على فرعين وجرّب حله بدون فقدان أي تغيير مقصود."
      }
    ],
    "units": [
      {
        "title": "حالة الملفات والتثبيت",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "الفروع وقراءة السجل",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          3,
          4
        ]
      }
    ],
    "capstone": {
      "title": "سجل تغييرات صفحة تدريب",
      "brief": "أنشئ مستودعًا محليًا وصفحة، وثبّت النسخة الأولى، ثم استخدم فرعًا لتطوير البحث وادمجه بعد المراجعة.",
      "check": "يعرض السجل التغيير في الفرع، وتظهر الصفحة المحدثة عند العودة إلى main بعد الدمج."
    }
  },
  {
    "id": "bash",
    "name": "Bash",
    "mark": "$_",
    "color": "#94edb3",
    "category": "tools",
    "description": "أتمتة المهام في الطرفية",
    "lessons": [
      {
        "title": "المتغيرات والاقتباس",
        "body": "يُكتب الإسناد دون مسافات حول علامة المساواة. تسمح علامات الاقتباس المزدوجة بتوسيع المتغير مع حماية المسافات داخله.",
        "code": "project=\"My Notes\"\nprintf '%s\\n' \"$project\"",
        "quiz": {
          "question": "ما النص الذي يظهر؟",
          "options": [
            "project",
            "My Notes",
            "$project"
          ],
          "correct": "My Notes"
        }
      },
      {
        "title": "القراءة سطرًا بسطر",
        "body": "تقرأ read سطرًا وتعيد حالة فشل عند نهاية الملف. يحافظ IFS= على الفراغات الطرفية، وتمنع ‎-r تفسير الشرطة المائلة العكسية. جرّب المثال بملف topics.txt ينتهي بسطر جديد.",
        "code": "while IFS= read -r topic; do\n    printf 'Topic: %s\\n' \"$topic\"\ndone < topics.txt",
        "exercise": "أضف مسافات وعلامة مائلة إلى أحد الأسطر وتحقق من حفظهما."
      },
      {
        "title": "معاملات أمر ومعالجة القيم الغائبة",
        "body": "يشير $1 للمعامل الأول و$# إلى عدد المعاملات. يفحص المثال وجود مدخل قبل استعماله ويعيد حالة خروج غير صفرية عند الخطأ.",
        "code": "#!/usr/bin/env bash\nif [ \"$#\" -eq 0 ]; then\n    printf '%s\\n' \"Usage: topic.sh NAME\" >&2\n    exit 2\nfi\nprintf 'Course: %s\\n' \"$1\"",
        "exercise": "شغّل السكربت بوسيط فيه مسافات وبدونه، وافحص حالة الخروج."
      }
    ],
    "units": [
      {
        "title": "المتغيرات والقراءة",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "وسائط الأوامر والتحقق",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "عداد موضوعات ملف",
      "brief": "اقرأ اسم ملف كوسيط، وتحقق من إمكانية القراءة، ثم عدّ الأسطر غير الفارغة مع الحفاظ على المسافات.",
      "check": "يعطي ملف من أربعة أسطر فيها سطر فارغ العدد 3، ويعيد السكربت حالة خطأ عند غياب الملف."
    }
  },
  {
    "id": "dsa",
    "name": "الخوارزميات",
    "mark": "DS",
    "color": "#9bebca",
    "category": "tools",
    "description": "هياكل البيانات والخوارزميات",
    "lessons": [
      {
        "title": "البحث الثنائي",
        "body": "ابدأ بمنتصف قائمة مرتبة. قارن القيمة المطلوبة بعنصر المنتصف لتستبعد نصف مجال البحث في كل خطوة.",
        "code": "values = [2, 5, 8, 12, 18]\ntarget = 12\nmid = len(values) // 2\nprint(values[mid])",
        "quiz": {
          "question": "في أي نصف تتابع البحث عن 12؟",
          "options": [
            "النصف الأيمن",
            "النصف الأيسر",
            "عنصر المنتصف نفسه"
          ],
          "correct": "النصف الأيمن"
        }
      },
      {
        "title": "المكدّس ومطابقة الأقواس",
        "body": "يدخل آخر عنصر إلى المكدس ويخرج أولًا. عند فتح قوس خزّنه؛ وعند غلقه قارن رأس المكدس. يبقى التعبير صالحًا إذا فرغ المكدّس بعد المرور عليه.",
        "code": "def balanced(text):\n    stack = []\n    for char in text:\n        if char == \"(\":\n            stack.append(char)\n        elif char == \")\":\n            if not stack:\n                return False\n            stack.pop()\n    return not stack\n\nprint(balanced(\"a(b(c))\"))",
        "exercise": "وسّع الدالة لتتأكد من مطابقة الأقواس المربعة أيضًا."
      },
      {
        "title": "الطابور ومعالجة المهام بالترتيب",
        "body": "يخرج من الطابور أول عنصر دخل إليه. في Python يوفّر deque إضافة وإزالة فعالتين من الطرفين، وتزيل popleft العنصر الأقدم.",
        "code": "from collections import deque\npending = deque([\"أولاً\", \"ثانيًا\"])\npending.append(\"ثالثًا\")\nwhile pending:\n    print(pending.popleft())",
        "exercise": "أضف مهمة بعد معالجة الأولى وتوقّع ترتيب خروج المهام."
      },
      {
        "title": "فهم التعقيد الخطي",
        "body": "يزور البحث الخطي كل عنصر حتى يعثر على المطلوب أو تنتهي القائمة. في أسوأ الحالات يزداد عدد الفحوص بنسبة طول القائمة، فنكتب O(n).",
        "code": "def position(values, target):\n    for index, item in enumerate(values):\n        if target == item:\n            return index\n    return None\n\nprint(position([8, 4, 7], 7))",
        "exercise": "أضف عدادًا للمقارنات وقارن البحث عن أول وآخر وعنصر غائب."
      }
    ],
    "units": [
      {
        "title": "طرق البحث والمكدس",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "الطابور وتحليل التعقيد",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "محاكي قائمة الانتظار",
      "brief": "أضف مجموعة طلبات إلى طابور وأخرجها بالترتيب، ثم سجّل عدد المقارنات عند البحث عن طلب داخل الطابور.",
      "check": "يُعالج الطلب الأول قبل الأخير. يحتاج البحث الخطي عن عنصر غائب إلى فحص جميع العناصر."
    }
  },
  {
    "id": "accessibility",
    "name": "إمكانية الوصول",
    "mark": "Aa",
    "color": "#97eac0",
    "category": "web",
    "description": "واجهات قابلة للاستخدام بلوحة المفاتيح وقارئ الشاشة",
    "lessons": [
      {
        "title": "تسمية الحقول والأزرار",
        "body": "اربط التسمية بحقلها باستخدام for وid. اجعل نص الزر يشرح الإجراء. يتيح ذلك التشغيل بلوحة المفاتيح ويمنح التقنيات المساعدة اسمًا واضحًا لكل عنصر.",
        "code": "<label for=\"name\">اسم الطالب</label>\n<input id=\"name\" name=\"name\">\n<button type=\"button\">حفظ اسم الطالب</button>",
        "exercise": "تنقّل باستخدام Tab وتأكد من أن لكل عنصر قابل للتفاعل اسمًا مفهومًا."
      },
      {
        "title": "نقل التركيز إلى المحتوى الرئيسي",
        "body": "يسمح رابط التخطي بتجاوز عناصر التنقل المتكررة. اجعل الوجهة واضحة ومهيأة لتلقي التركيز، وأظهر الرابط بصريًا عندما يصبح مركّزًا.",
        "code": "<a class=\"skip-link\" href=\"#main\">انتقل إلى المحتوى</a>\n<nav aria-label=\"التنقل الرئيسي\">...</nav>\n<main id=\"main\" tabindex=\"-1\"><h1>الدروس</h1></main>",
        "exercise": "ضع الرابط أولًا في ترتيب الصفحة واختبره قبل الدخول إلى القائمة."
      },
      {
        "title": "عرض الخطأ وربطه بالحقل",
        "body": "يبيّن aria-invalid أن قيمة الحقل غير صالحة. يتيح aria-describedby نصًا يصف المشكلة. فعّل المؤشر بعد التحقق وأزله عند تصحيح المدخل.",
        "code": "<label for=\"units\">عدد الوحدات</label>\n<input id=\"units\" type=\"number\" aria-invalid=\"true\" aria-describedby=\"units-error\">\n<p id=\"units-error\">أدخل عددًا أكبر من صفر.</p>",
        "exercise": "أضف حالة نجاح وتأكد من إزالة aria-invalid عند قبول القيمة."
      },
      {
        "title": "إعلان تغيّر الحالة دون نقل التركيز",
        "body": "يتيح role=status إعلان تغييرات مهمة بصورة غير مقاطِعة عادةً. أبقِ عنصر الإعلان موجودًا ثم حدّث نصه عند نجاح الإجراء. أظهر الرسالة أيضًا بصريًا.",
        "code": "<button id=\"save\" type=\"button\">حفظ</button>\n<p id=\"status\" role=\"status\"></p>\n<script>\ndocument.querySelector(\"#save\").addEventListener(\"click\", () => {\n  document.querySelector(\"#status\").textContent = \"تم حفظ التغييرات\";\n});\n</script>",
        "exercise": "شغّل الاستماع بقارئ الشاشة واختبر حفظًا ناجحًا ورسالة تعذر."
      }
    ],
    "units": [
      {
        "title": "التسميات وترتيب التركيز",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "أخطاء المدخل ورسائل الحالة",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "مراجعة نموذج بلوحة المفاتيح",
      "brief": "ابنِ نموذج حجز بحقلين، واجعل لكل حقل اسمًا ورسالة خطأ مرتبطة. أعلن النجاح عبر role=status.",
      "check": "يمكن إكمال النموذج بالـTab وEnter، وتشير رسالة الخطأ إلى الحقل الذي يحتاج تعديلًا."
    }
  },
  {
    "id": "svg",
    "name": "SVG",
    "mark": "Sg",
    "color": "#ffad81",
    "category": "web",
    "description": "رسومات متجهية قابلة للتكبير",
    "lessons": [
      {
        "title": "رسم الأشكال وتحديد مساحة الإحداثيات",
        "body": "تُعرّف viewBox نظام الإحداثيات الداخلي. تحدد cx وcy مركز الدائرة وr نصف قطرها. يتيح title اسمًا للصورة عندما تؤدي وظيفة مفيدة.",
        "code": "<svg viewBox=\"0 0 100 50\" role=\"img\" aria-labelledby=\"drawing-title\">\n  <title id=\"drawing-title\">دائرتان متداخلتان</title>\n  <circle cx=\"38\" cy=\"25\" r=\"16\" fill=\"#67d5a8\"/>\n  <circle cx=\"60\" cy=\"25\" r=\"16\" fill=\"#698cf6\" opacity=\".7\"/>\n</svg>",
        "exercise": "حرّك الدائرة الثانية حتى تلامس الأولى دون تداخل."
      },
      {
        "title": "المسارات والخطوط",
        "body": "تبدأ M مسارًا عند نقطة، وترسم L خطًا إليها، وتغلق Z المسار باتجاه نقطة البداية. يعمل stroke على حدود الشكل بينما يلون fill داخله.",
        "code": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\">\n  <path d=\"M 10 85 L 50 15 L 90 85 Z\" fill=\"#72ecc2\" stroke=\"#202d3e\" stroke-width=\"4\"/>\n</svg>",
        "exercise": "حوّل المثلث إلى معيّن بإضافة نقطة رابعة."
      },
      {
        "title": "إعادة استخدام شكل مع use",
        "body": "تعرّف defs أشكالًا مرجعية بلا رسم مباشر. يرسم use نسخة من الشكل مع الاحتفاظ بإمكانية تغيير موقعها أو لونها.",
        "code": "<svg viewBox=\"0 0 90 35\" aria-hidden=\"true\">\n  <defs><circle id=\"dot\" cx=\"10\" cy=\"15\" r=\"8\"/></defs>\n  <use href=\"#dot\" fill=\"#72ecc2\"/>\n  <use href=\"#dot\" x=\"22\" fill=\"#8fa9ff\"/>\n</svg>",
        "exercise": "أضف نسخة ثالثة للشكل وغيّر x لتوزيع الدوائر بالتساوي."
      }
    ],
    "units": [
      {
        "title": "الإحداثيات والأشكال",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "المسارات وإعادة الاستخدام",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "رسم شارة لتقدّم الطالب",
      "brief": "ارسم ثلاثة أشكال متساوية واستعمل use لإعادة الشكل. حدّد viewBox واسمًا يُقرأ عند استعمال الرسم كمعلومة.",
      "check": "تكبّر الشارة دون تشويه، ويمكن تمييز عدد المراحل المكتملة من وصف واضح."
    }
  },
  {
    "id": "canvas",
    "name": "Canvas",
    "mark": "Cv",
    "color": "#ecabfb",
    "category": "web",
    "description": "رسم الأشكال في المتصفح",
    "lessons": [
      {
        "title": "رسم المستطيلات",
        "body": "يقدّم سياق 2d أدوات الرسم. تحدد خصائص width وheight في عنصر canvas مساحة الإحداثيات، وتبدأ النقطة صفرًا من أعلى اليسار.",
        "code": "<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\nconst ctx = document.querySelector(\"#board\").getContext(\"2d\");\nctx.fillStyle = \"#42b68d\";\nctx.fillRect(20, 10, 100, 60);\n</script>",
        "exercise": "أضف مستطيلًا ثانيًا بلون آخر بجانب الأول."
      },
      {
        "title": "رسم المسارات",
        "body": "تبدأ beginPath مسارًا جديدًا. تضبط moveTo نقطة القلم دون الرسم، وتضيف lineTo قطعة مستقيمة. يرسم stroke الحدود باللون الحالي.",
        "code": "const ctx = document.querySelector(\"canvas\").getContext(\"2d\");\nctx.beginPath();\nctx.moveTo(10, 70);\nctx.lineTo(75, 30);\nctx.lineTo(140, 60);\nctx.strokeStyle = \"#369d7d\";\nctx.stroke();",
        "exercise": "أضف نقطتين وغير سماكة الخط باستخدام lineWidth."
      },
      {
        "title": "مسح الرسم وإعادة العرض",
        "body": "تزيل clearRect محتوى مستطيل من اللوحة. في الرسوم المتحركة كرّر المسح والرسم مع requestAnimationFrame لكي يتزامن التحديث مع إطار المتصفح.",
        "code": "const canvas = document.querySelector(\"canvas\");\nconst ctx = canvas.getContext(\"2d\");\nfunction frame(time) {\n  const x = (time / 12) % canvas.width;\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n  ctx.fillRect(x, 10, 10, 10);\n  requestAnimationFrame(frame);\n}\nrequestAnimationFrame(frame);",
        "exercise": "غيّر سرعة المربع وأضف تفضيلًا لإيقاف الحركة في إعدادات الواجهة."
      }
    ],
    "units": [
      {
        "title": "السياق والمسارات",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "التحديث والرسم المتكرر",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "رسم عداد متحرك",
      "brief": "ارسم مسارًا لخلفية شريط، وحرك مستطيلًا في مساحة اللوحة. اربط زرًا بإيقاف تحديث المشهد.",
      "check": "لا يترك الجسم أثرًا بعد انتقاله، ويتوقف التحديث عند ضغط الزر ثم يستأنف منه."
    }
  },
  {
    "id": "playwright",
    "name": "Playwright",
    "mark": "Pw",
    "color": "#8dedb8",
    "category": "tools",
    "description": "اختبار صفحات الويب داخل المتصفح",
    "lessons": [
      {
        "title": "أول اختبار للصفحة",
        "body": "ينتقل page.goto إلى الصفحة. ابحث عن العناصر حسب الدور والاسم، ثم تحقق من النتيجة التي يراها الزائر. عدّل الرابط ليطابق موقعك التجريبي المحلي.",
        "code": "import { test, expect } from \"@playwright/test\";\ntest(\"يفتح الدليل\", async ({ page }) => {\n  await page.goto(\"http://127.0.0.1:3000/\");\n  await expect(page.getByRole(\"heading\", { name: \"الدروس\" })).toBeVisible();\n});",
        "exercise": "عدّل نص العنوان مؤقتًا وتحقق من أن الاختبار يفشل بسبب التوقع المناسب."
      },
      {
        "title": "اختبار تعبئة حقل",
        "body": "تضبط fill قيمة الحقل وتطلق الحدث المناسب. بعد الضغط على الزر، تحقّق من ظهور رسالة يفهمها المستخدم. يفترض المثال إعداد baseURL في المشروع.",
        "code": "import { test, expect } from \"@playwright/test\";\ntest(\"يضيف مهمة\", async ({ page }) => {\n  await page.goto(\"/\");\n  await page.getByLabel(\"المهمة\").fill(\"قراءة فصل\");\n  await page.getByRole(\"button\", { name: \"إضافة\" }).click();\n  await expect(page.getByText(\"قراءة فصل\", { exact: true })).toBeVisible();\n});",
        "exercise": "أضف اختبارًا يثبت أن الضغط على الزر بحقل فارغ لا يضيف صفًا."
      },
      {
        "title": "اختبار حالات متعددة بالمدخلات المختلفة",
        "body": "اكتب اختبارًا لكل حالة بنفس البنية عندما تختلف المدخلات. اختر حالات حدودية واضحة. يفترض المثال صفحة محلية فيها حقل ورسالة نتيجة.",
        "code": "import { test, expect } from \"@playwright/test\";\nfor (const count of [\"0\", \"6\"]) {\n  test(\"valid count \" + count, async ({ page }) => {\n    await page.goto(\"/counter\");\n    await page.getByLabel(\"العدد\").fill(count);\n    await page.getByRole(\"button\", { name: \"حفظ\" }).click();\n    await expect(page.getByRole(\"status\")).toContainText(\"تم الحفظ\");\n  });\n}",
        "exercise": "أضف اختبارًا مستقلًا لعدد سالب، وتأكد من ظهور رسالة مفهومة بدل الحفظ."
      }
    ],
    "units": [
      {
        "title": "تحديد العناصر وإجراءات الصفحة",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "التحقق والحالات الحدودية",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "اختبار نموذج صغير",
      "brief": "اكتب اختبارات لنموذج يرفض الكمية السالبة ويقبل الصفر والستة. استخدم أسماء الحقول والأزرار بدل موقع العنصر.",
      "check": "تنتهي الحالات الصحيحة برسالة حفظ، وتفشل حالة الكمية السالبة بطريقة متوقعة."
    }
  },
  {
    "id": "data-science",
    "name": "علم البيانات",
    "mark": "DS",
    "color": "#78b9ff",
    "category": "data",
    "description": "قراءة البيانات وتفسير المقاييس والنتائج",
    "lessons": [
      {
        "title": "المتوسط والوسيط",
        "body": "يتأثر المتوسط بالقيم الكبيرة المعزولة. يقع الوسيط في منتصف القيم بعد ترتيبها، لذلك قد يصف مركز مجموعة غير متوازنة بصورة أوضح.",
        "code": "from statistics import mean, median\nprices = [12, 14, 14, 18, 120]\nprint(\"mean:\", mean(prices))\nprint(\"median:\", median(prices))",
        "exercise": "استبدل 120 بـ18 وقارن مقدار تغير المتوسط والوسيط."
      },
      {
        "title": "القيم الناقصة والتحقق من الأعداد",
        "body": "احسب عدد القيم المفقودة قبل إسقاطها. اختيار طريقة التعامل معها يعتمد على سبب الغياب. عند حساب متوسط، اعرض أيضًا عدد القياسات التي اعتمدت عليها.",
        "code": "measurements = [5.1, None, 5.0, 4.9, None]\nknown = [x for x in measurements if x is not None]\nprint(\"total:\", len(measurements), \"known:\", len(known))\nif known:\n    print(\"mean:\", sum(known) / len(known))",
        "exercise": "أضف دفعة لا تحتوي قياسات وتأكد من أن الشفرة تتجنب القسمة على صفر."
      },
      {
        "title": "عينات التدريب والتقييم",
        "body": "قسّم البيانات إلى مجموعتين قبل تقييم نتيجة التعلّم. استخدم بذرة عشوائية عند التدريب لتستطيع تكرار التقسيم، وانتبه إلى توزيع الفئات إن كانت العينات غير متوازنة.",
        "code": "from random import Random\nrows = list(range(30))\nRandom(42).shuffle(rows)\ncut = int(len(rows) * .8)\ntrain, evaluate = rows[:cut], rows[cut:]\nprint(len(train), len(evaluate))",
        "exercise": "جرّب بذرة أخرى وتحقق من اختلاف العناصر مع بقاء نفس الأحجام."
      },
      {
        "title": "قراءة الدقة والاسترجاع",
        "body": "تحسب precision نسبة النتائج الإيجابية الصحيحة بين التوقعات الإيجابية، ويحسب recall نسبة الحالات الإيجابية الفعلية التي جرى اكتشافها. اعرض المقاسين معًا عند ندرة الفئة المطلوبة.",
        "code": "tp, fp, fn = 12, 3, 8\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nprint(f\"{precision:.1%} {recall:.1%}\")",
        "exercise": "عدّل عدد الحالات الفائتة وانظر أي مقياس يتأثر."
      }
    ],
    "units": [
      {
        "title": "قراءة البيانات والمقاييس",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "التقسيم وتقييم النماذج",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "مذكرة تقييم نموذج",
      "brief": "ابدأ بأعداد TP وFP وFN، واحسب الدقة والاسترجاع، ثم كرّر الحساب عندما يزداد عدد الإيجابيات الفائتة.",
      "check": "مع TP=12 وFP=3 وFN=8 تكون الدقة 80٪ والاسترجاع 60٪."
    }
  },
  {
    "id": "excel",
    "name": "Excel",
    "mark": "Ex",
    "color": "#83e1a5",
    "category": "data",
    "description": "تنظيم الجداول والصيغ والتحليل",
    "lessons": [
      {
        "title": "المراجع النسبية والثابتة",
        "body": "يتغير المرجع النسبي عند نسخ الصيغة إلى صف جديد. تثبّت $ العمود أو الصف. في المثال تتغيّر خانة المبلغ بينما يبقى سعر التحويل في E1 ثابتًا.",
        "code": "=A2*$E$1",
        "exercise": "ضع معامل تحويل في E1 واملأ صفين بالقيم ثم انسخ الصيغة للأسفل."
      },
      {
        "title": "الجمع وفق شرط",
        "body": "تجمع SUMIF الأرقام المرتبطة بصفوف تحقق شرطًا. في المثال تحتوي A على أسماء الأقسام، وB على القيم، وD2 على القسم المطلوب. قد تستخدم إعداداتك فاصلة منقوطة بين الوسائط.",
        "code": "=SUMIF(A2:A20,D2,B2:B20)",
        "exercise": "غيّر اسم القسم في D2 وتحقق من أن النتيجة تتوافق مع الصفوف المطلوبة."
      },
      {
        "title": "البحث عن قيمة باستخدام XLOOKUP",
        "body": "يبحث XLOOKUP عن مفتاح في نطاق ويعيد القيمة من نطاق مقابل. يمكنك وضع بديل واضح عندما يغيب المفتاح. قد تختلف الفواصل حسب إعدادات Excel.",
        "code": "=XLOOKUP(D2,A2:A20,B2:B20,\"غير موجود\")",
        "exercise": "اكتب رمزًا موجودًا في D2 ثم غيّره إلى رمز جديد غير موجود."
      },
      {
        "title": "الحساب الشرطي وحالة الفراغ",
        "body": "تختبر IF شرطًا وتعيد قيمة عند تحققه وأخرى عند فشله. افحص الخلية الفارغة أولًا حتى لا تُعرض على أنها درجة صفر أو نتيجة راسبة.",
        "code": "=IF(A2=\"\",\"\",IF(A2>=60,\"ناجح\",\"إعادة\"))",
        "exercise": "جرّب خلية فارغة وصفرًا و60 وتحقق من اختلاف الحالات."
      }
    ],
    "units": [
      {
        "title": "المراجع والتجميع",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "البحث والتصنيف",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "ورقة نفقات صغيرة",
      "brief": "أضف ست نفقات بعمود تصنيف، واحسب مجموع تصنيف باستخدام SUMIF. اختبر البحث عن رمز باستخدام XLOOKUP.",
      "check": "تجمع الصيغة مبالغ التصنيف المطلوب فقط، ويظهر «غير موجود» للرمز الغائب."
    }
  },
  {
    "id": "programming",
    "name": "مقدمة إلى البرمجة",
    "mark": "{ }",
    "color": "#e5abff",
    "category": "tools",
    "description": "المتغيرات والشروط وتقسيم المسائل",
    "lessons": [
      {
        "title": "المتغيرات وترتيب التنفيذ",
        "body": "يمثّل المتغير اسمًا نستخدمه للرجوع إلى قيمة. ينفّذ البرنامج التعليمات بالتسلسل عادة؛ تُقرأ القيمة الحالية عند حساب تعبير ثم تُخزّن نتيجته عند الإسناد.",
        "code": "points = 5\nbonus = 3\npoints = points + bonus\nprint(points)",
        "exercise": "بدّل ترتيب سطرَي الإسناد وانظر كيف يؤثر في البرنامج."
      },
      {
        "title": "تقسيم المسألة إلى دوال",
        "body": "صِف مُدخل كل جزء وناتجه. في المثال تفصل الدالة الحساب عن الطباعة، فتستطيع اختبار القيمة دون الاعتماد على ما يظهر في الشاشة.",
        "code": "def rectangle_area(width, height):\n    return width * height\n\nassert rectangle_area(3, 4) == 12\nprint(rectangle_area(6, 2))",
        "exercise": "اكتب دالة لمحيط المستطيل وتحقق منها بمثالين."
      },
      {
        "title": "اختبار حالات الحدود",
        "body": "ينبغي اختبار أول وآخر قيمة في كل حالة متوقعة، لأن كثيرًا من أخطاء الشروط تظهر عندها. قارن 59 و60 لاختبار عبور حد النجاح.",
        "code": "def accepted(score):\n    return 60 <= score <= 100\n\nassert not accepted(59)\nassert accepted(60)\nassert accepted(100)\nassert not accepted(101)",
        "exercise": "أضف اختبارين يبيّنان أثر تغيير <= إلى <."
      }
    ],
    "units": [
      {
        "title": "القيم وتقسيم العمل",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "تدقيق حالات الحدود",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2
        ]
      }
    ],
    "capstone": {
      "title": "مخطط حساب سعر الطلب",
      "brief": "قسّم حساب الطلب إلى دالة لكمية السلع ودالة للتوصيل، وحدد ماذا يحدث إذا كانت الكمية صفرًا أو سالبة.",
      "check": "تثبت الاختبارات أن الطلب المكوّن من وحدتين بسعر 7 وتوصيل 5 يكلف 19."
    }
  },
  {
    "id": "http",
    "name": "HTTP",
    "mark": "Http",
    "color": "#93c2ff",
    "category": "web",
    "description": "الطلبات والاستجابات في تطبيقات الويب",
    "lessons": [
      {
        "title": "طرق الطلب ورموز الاستجابة",
        "body": "يطلب GET قراءة مورد. يمكن للخادم إرجاع 200 عند توفره، أو 404 عندما لا يجده. تصف Content-Type تمثيل جسم الاستجابة.",
        "code": "GET /catalog.json HTTP/1.1\nHost: example.test\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"courses\": []}",
        "exercise": "اكتب تصورًا لاستجابة 404 لمورد قصير غير موجود."
      },
      {
        "title": "معاملات الاستعلام والترميز",
        "body": "تأتي المعاملات بعد علامة الاستفهام في الرابط. يرمّز URLSearchParams المسافات والحروف التي تحتاج تمثيلًا آمنًا، ويمكن قراءة المعامل بالاسم عند استقبال الرابط.",
        "code": "const query = new URLSearchParams({ topic: \"قواعد بيانات\", page: \"2\" });\nconst url = new URL(\"/search?\" + query, \"https://example.test\");\nconsole.log(url.href, url.searchParams.get(\"topic\"));",
        "exercise": "أضف معاملًا له قيمتان باستخدام append ثم اقرأهما جميعًا بـ getAll."
      },
      {
        "title": "أنواع المحتوى في الطلب والرد",
        "body": "توضح Content-Type تنسيق الجسم المرسل. تخبر Accept الخادم بالتنسيق المفضل لدى العميل. افصل بين الترويسة التي تصف الجسم والأخرى التي تطلب شكل الرد.",
        "code": "POST /notes HTTP/1.1\nHost: example.test\nContent-Type: application/json\nAccept: application/json\n\n{\"title\":\"تجربة\"}",
        "exercise": "اكتب ترويسات طلب يرسل JSON ويتوقع نصًا عاديًا."
      },
      {
        "title": "التخزين المؤقت والتحقق من حداثة الرد",
        "body": "يحدد Cache-Control طريقة التخزين. يرسل الخادم ETag لتمييز نسخة من المورد، ويمكن للعميل إرسال If-None-Match للحصول على 304 عند بقاء النسخة كما هي.",
        "code": "GET /catalog.json HTTP/1.1\nHost: example.test\nIf-None-Match: \"catalog-v2\"\n\nHTTP/1.1 304 Not Modified\nETag: \"catalog-v2\"",
        "exercise": "وضّح متى يرجع الخادم 200 مع جسم بدل 304."
      }
    ],
    "units": [
      {
        "title": "بنية الطلب والرد",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "صيغة البيانات والتخزين",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "خريطة طلبات مشروع ملاحظات",
      "brief": "صِف طلب GET يقرأ الملاحظات وطلب POST ينشئ سجلًا. أضف Content-Type الصحيح وقرار التخزين المؤقت.",
      "check": "يظهر 200 للقراءة و201 للإنشاء، ويُمكن تفسير 304 عندما لم يتغير المحتوى."
    }
  },
  {
    "id": "ruby",
    "name": "Ruby",
    "mark": "Rb",
    "color": "#ff9a9a",
    "category": "languages",
    "description": "لغة برمجة عامة لكتابة نصوص وتطبيقات ويب",
    "lessons": [
      {
        "title": "المصفوفات والتحويل",
        "body": "يختار select العناصر التي تحقق شرط الكتلة وتحوّل map كل عنصر مختار. تشير المتغيرات بين الشرطتين العموديتين إلى العنصر الحالي.",
        "code": "hours = [1, 3, 4, 2]\nminutes = hours.select { |h| h >= 3 }.map { |h| h * 60 }\np minutes",
        "exercise": "عدّل الشرط لاختيار أوقات الدراسة الأقصر."
      },
      {
        "title": "القواميس والقيم الافتراضية",
        "body": "تربط Hash المفاتيح بالقيم. يضبط Hash.new(0) القيمة المرجعة للمفتاح الغائب؛ ويكتب الإسناد اللاحق العدد الجديد داخل القاموس.",
        "code": "topics = [\"web\", \"data\", \"web\"]\ncounts = Hash.new(0)\ntopics.each { |topic| counts[topic] += 1 }\np counts",
        "exercise": "رتّب الناتج تنازليًا حسب تكرار كل قيمة."
      },
      {
        "title": "معاملات الكلمات المفتاحية",
        "body": "تجعل المعاملات المسمّاة استدعاء الدالة واضحًا عندما تتشابه أنواع القيم. في المثال يتطلب name قيمة وللمدة قيمة افتراضية.",
        "code": "def label(name:, minutes: 10)\n  \"#{name} (#{minutes} min)\"\nend\nputs label(name: \"Ruby\", minutes: 25)",
        "exercise": "استدعِ الدالة دون minutes ثم جرّب تمرير الاسم بدون كلمة name."
      },
      {
        "title": "الأصناف والمُنشئ",
        "body": "يُستدعى initialize عند إنشاء كائن. تُخزّن متغيّرات المثال الخاصة بالكائن باستخدام @، ويولّد attr_reader دالة للقراءة فقط.",
        "code": "class Lesson\n  attr_reader :title\n  def initialize(title)\n    @title = title.strip\n  end\nend\nputs Lesson.new(\"  Arrays  \").title",
        "exercise": "أضف حقلًا للمدة واجعل قراءته متاحة أيضًا."
      }
    ],
    "units": [
      {
        "title": "المصفوفات والقواميس",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "الدوال والأصناف",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "دليل حصص قصيرة",
      "brief": "عرّف صنف Lesson، وأنشئ مجموعة من الدروس، ثم رشّح حسب الحد الأدنى للمدة ورتّبها.",
      "check": "تظهر الدروس الطويلة فقط بالمدة المتوقعة، ويظل ترتيب المجموعة الأصلية واضحًا."
    }
  },
  {
    "id": "lua",
    "name": "Lua",
    "mark": "Lu",
    "color": "#a4b5ff",
    "category": "languages",
    "description": "لغة خفيفة للبرامج النصية وتضمينها في التطبيقات",
    "lessons": [
      {
        "title": "الجداول والتكرار",
        "body": "تستخدم Lua الجداول لقوائم القيم والقواميس. يبدأ فهرس القائمة من 1 في هذا المثال. تمر ipairs على العناصر المتتابعة إلى أن تصل إلى موضع فارغ.",
        "code": "local scores = {8, 10, 15}\nfor index, score in ipairs(scores) do\n  print(index, score)\nend",
        "exercise": "أضف علامة رابعة واطبع فقط العناصر التي تساوي 10 أو تتجاوزها."
      },
      {
        "title": "الدوال والقيم المتعددة",
        "body": "يمكن لدالة Lua إرجاع أكثر من قيمة. في المثال يستقبل المتغيّران نتيجة القسمة الصحيحة والباقي، ويبدأ الإسناد من نتيجة الدالة الأولى.",
        "code": "local function splitMinutes(total)\n  return math.floor(total / 60), total % 60\nend\nlocal hours, minutes = splitMinutes(135)\nprint(hours, minutes)",
        "exercise": "اختبر 59 و60 و120 دقيقة ولاحظ الباقي."
      },
      {
        "title": "الجداول كمفاتيح وقيم",
        "body": "تدعم الجداول مفاتيح نصية. تتيح pairs المرور على أزواج المفاتيح والقيم، ويشير nil لقيمة مفتاح غائب. إذا أردت ترتيبًا محددًا، جهّز قائمة مفاتيح مرتبة أولًا.",
        "code": "local hours = { html = 3, css = 5 }\nfor topic, count in pairs(hours) do\n    print(topic, count)\nend\nprint(hours[\"git\"] or 0)",
        "exercise": "أضف مفتاح git واختبر القراءة قبل الإضافة وبعدها."
      },
      {
        "title": "الوحدات والقيم المحلية",
        "body": "تستطيع وحدة Lua إرجاع جدول دوال. استخدم local لحصر الأسماء داخل الوحدة، ثم استورد جدولها بواسطة require من ملف آخر.",
        "code": "-- format.lua\nlocal module = {}\nfunction module.label(name) return \"Topic: \" .. name end\nreturn module\n-- في ملف تشغيل منفصل: print(require(\"format\").label(\"Lua\"))",
        "exercise": "أنشئ الملفين في المجلد نفسه وأضف دالة ثانية لحساب طول الاسم."
      }
    ],
    "units": [
      {
        "title": "الجداول والحلقات",
        "goal": "طبّق مفاهيم هذه الوحدة على الأمثلة المرفقة، ثم غيّر المدخلات لتتأكد من فهم النتيجة.",
        "lessons": [
          0,
          1
        ]
      },
      {
        "title": "الدوال والوحدات",
        "goal": "اجمع ما تعلّمته في تطبيق المسار الموجود بعد آخر درس، واختبر الناتج وفق معيار المراجعة.",
        "lessons": [
          2,
          3
        ]
      }
    ],
    "capstone": {
      "title": "تعقّب نقاط تمرين",
      "brief": "ضع النقاط في جدول وافصل دالة التجميع إلى وحدة. استورد الوحدة واستخرج أول عنصر وإجمالي القائمة.",
      "check": "يكون مجموع 4 و6 و8 هو 18، ويظل استدعاء الدالة ممكنًا من ملف تدريب ثانٍ."
    }
  },
  {
    "id": "scala",
    "name": "Scala 3",
    "mark": "Sc",
    "color": "#fa8f93",
    "category": "languages",
    "description": "برمجة كائنية ودالية على JVM",
    "lessons": [
      {
        "title": "تشغيل Scala 3 وتعريف القيم",
        "body": "احفظ المثال باسم Main.scala وشغّله باستخدام scala run Main.scala بعد تثبيت Scala CLI. يعرّف @main نقطة الدخول، ويحتفظ val بقيمة ثابتة الارتباط، بينما يسمح var بإعادة الإسناد.",
        "code": "@main def academy(): Unit =\n  val course = \"Scala\"\n  var lessons = 2\n  lessons += 1\n  println(s\"$course: $lessons\")",
        "exercise": "غيّر lessons إلى val وحاول الترجمة. أعدها إلى var وتحقق من النتيجة 3."
      },
      {
        "title": "القوائم والتحويل والتصفية",
        "body": "تصف List تسلسلًا غير قابل للتعديل مباشرةً. تعيد filter قائمة جديدة بعناصر تحقق الشرط، ثم تعيد map قائمة بالقيم المحوّلة.",
        "code": "@main def listDemo(): Unit =\n  val values = List(3, 10, 7, 12)\n  val result = values.filter(_ >= 10).map(_ * 2)\n  println(result)",
        "exercise": "غيّر الشرط للاحتفاظ بالأعداد الفردية وتوقّع ترتيب الناتج."
      },
      {
        "title": "دوال عامة وسجلات بيانات",
        "body": "ينشئ case class نوعًا مناسبًا لسجلات البيانات مع وظائف مقارنة ونسخ. تدعم الدوال معاملات أنواع عامة حتى تحافظ على نوع عنصر المجموعة.",
        "code": "case class Lesson(title: String, minutes: Int)\n\ndef count[A](items: List[A]): Int = items.size\n\n@main def lessonsDemo(): Unit =\n  val original = Lesson(\"Lists\", 12)\n  val updated = original.copy(minutes = 18)\n  println(count(List(original, updated)))",
        "exercise": "اختبر count مع List فارغة وقائمة أعداد. ثم اطبع النوعين من سجلات الدرس."
      },
      {
        "title": "Option والبحث الذي قد يفشل",
        "body": "يمثل Option إما Some بقيمة أو None. تعيد find عنصرًا اختياريًا بدل الاعتماد على فهرس قد يتجاوز حدود القائمة.",
        "code": "@main def lookup(): Unit =\n  val topics = List(\"HTML\", \"Scala\")\n  topics.find(_.startsWith(\"S\")) match\n    case Some(value) => println(value)\n    case None => println(\"Missing\")",
        "exercise": "ابحث عن كلمة تبدأ بـZ ثم أضف لغة جديدة تحقق الشرط."
      },
      {
        "title": "تمثيل الخطأ باستخدام Either",
        "body": "يسمح Either بفصل رسالة الخطأ عن نتيجة النجاح. يمثّل Left الخطأ في هذا المثال، ويمكن استخدام map لتحويل Right دون تغيير Left.",
        "code": "def parseScore(raw: String): Either[String, Int] =\n  raw.toIntOption.filter(n => n >= 0 && n <= 100).toRight(\"Invalid score\")\n\n@main def grade(): Unit =\n  println(parseScore(\"92\").map(_ >= 60))\n  println(parseScore(\"bad\"))",
        "exercise": "اختبر 0 و100 و101، وقارن شكل النتيجة في الحالات الثلاث."
      },
      {
        "title": "التجميع واختبار نتيجة الدالة",
        "body": "يجمع groupMapReduce مفاتيح مستخرجة من العناصر، ثم يحوّل قيمها ويختزل القيم المتشاركة في المفتاح. تفيد assert في التحقق المحلي من مثال صغير.",
        "code": "def totals(rows: List[(String, Int)]): Map[String, Int] =\n  rows.groupMapReduce(_._1)(_._2)(_ + _)\n\n@main def verify(): Unit =\n  val rows = List((\"Scala\", 15), (\"SQL\", 8), (\"Scala\", 5))\n  assert(totals(rows) == Map(\"Scala\" -> 20, \"SQL\" -> 8))",
        "exercise": "أضف اختبار القائمة الفارغة وحالة تكرار المفتاح ثلاث مرات."
      },
      {
        "title": "مشروع Scala: تقرير دقائق الدراسة",
        "body": "تجمع في هذا التطبيق جلسات متكررة حسب الموضوع، وتتحقق من صحة النتائج قبل عرض التقرير.",
        "code": "case class Session(topic: String, minutes: Int)\n\ndef totals(entries: List[Session]): Map[String, Int] =\n  entries.filter(_.minutes > 0).groupMapReduce(_.topic)(_.minutes)(_ + _)\n\n@main def report(): Unit =\n  val rows = List(Session(\"Scala\", 20), Session(\"SQL\", 15), Session(\"Scala\", 10), Session(\"Scala\", 0))\n  val result = totals(rows)\n  assert(result(\"Scala\") == 30)\n  result.toList.sortBy(_._1).foreach { case (name, minutes) =>\n    println(s\"$name: $minutes\")\n  }",
        "exercise": "أضف جلسة لدورة أخرى وتحقق من ترتيب التقرير. جرّب أيضًا قائمة فارغة.",
        "project": {
          "steps": [
            "عرّف Session بسجل يحمل موضوعًا ودقائق.",
            "صفِّ الجلسات ذات المدة غير الموجبة.",
            "اجمع الجلسات حسب الموضوع ورتّب مفاتيح النتيجة.",
            "استعمل assert للتأكد من مجموع موضوع ظهر مرتين."
          ],
          "launch": "احفظ باسم Study.scala وشغّل scala run Study.scala باستخدام Scala 3.",
          "expected": "يظهر SQL: 15 ثم Scala: 30، وتُستبعد جلسة Scala ذات المدة 0.",
          "filename": "Study.scala"
        }
      }
    ],
    "units": [
      {
        "title": "البدء وبناء البيانات",
        "goal": "شغّل المثال الأول وتعرّف على القيم والدوال وتكوين البيانات.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "تنظيم البرنامج ومعالجة النتائج",
        "goal": "جرّب الحالات الحدّية والأخطاء وجهّز منطقًا يمكن التحقق منه.",
        "lessons": [
          3,
          4,
          5
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "يظهر SQL: 15 ثم Scala: 30، وتُستبعد جلسة Scala ذات المدة 0.",
        "lessons": [
          6
        ]
      }
    ]
  },
  {
    "id": "elixir",
    "name": "Elixir",
    "mark": "Ex",
    "color": "#cdaaff",
    "category": "languages",
    "description": "برمجة دالية وعمليات متزامنة على BEAM",
    "lessons": [
      {
        "title": "أول برنامج في Elixir",
        "body": "شغّل elixir --version للتحقق من تثبيت Elixir وErlang/OTP. احفظ الشفرة باسم demo.exs وشغّل elixir demo.exs. تكتب الذرات بالنقطتين، وتعرض IO.inspect بنية البيانات.",
        "code": "course = :elixir\nminutes = 15\nIO.inspect({course, minutes}, label: \"session\")",
        "exercise": "غيّر المدة واعرض مجموع مدتين داخل زوج."
      },
      {
        "title": "المطابقة وتفكيك البيانات",
        "body": "تربط المطابقة العناصر بأسماء بحسب شكلها. تشير الأقواس المعقوفة إلى tuple. ترفض المطابقة الشكل المختلف، ويمكن استعمال case للتعامل مع عدة أشكال.",
        "code": "case {:ok, 18} do\n  {:ok, minutes} -> IO.puts(minutes)\n  {:error, reason} -> IO.inspect(reason)\nend",
        "exercise": "غيّر القيمة إلى {:error, :invalid} وحدّد الفرع الذي ينفّذ."
      },
      {
        "title": "الوحدات والدوال ذات الشروط",
        "body": "تجمع defmodule دوالًا مرتبطة. تحدد حراسة when الحالات المقبولة للفرع، وتنفّذ دالة ذات فرع بديل للمدخلات التي لا تحقق الحراسة.",
        "code": "defmodule Lesson do\n  def classify(minutes) when is_integer(minutes) and minutes > 0, do: {:ok, minutes}\n  def classify(_), do: {:error, :invalid_duration}\nend\nIO.inspect(Lesson.classify(12))\nIO.inspect(Lesson.classify(0))",
        "exercise": "أضف حدًا أقصى للمدة واختبر القيم على طرفيه."
      },
      {
        "title": "القوائم وسلسلة التحويلات",
        "body": "يمرر ",
        "code": "> نتيجة التعبير السابق كأول وسيط للدالة التالية. ترشّح Enum.filter العناصر وتحوّل Enum.map كل عنصر مقبول.|[4, 9, 12, 5]\n|> Enum.filter(fn item -> item >= 8 end)\n|> Enum.map(fn item -> item * 2 end)\n|> IO.inspect()",
        "exercise": "أضف Enum.sum لحساب مجموع القائمة قبل طباعتها."
      },
      {
        "title": "معالجة العمليات المترابطة باستخدام with",
        "body": "ينتقل with إلى التعبير التالي عندما تنجح المطابقة. يعبّر النمط {:ok, value} عن نجاح خطوة بعينها وelse يعالج نتيجة لا تطابق النمط.",
        "code": "result = with {count, \"\"} <- Integer.parse(\"16\"),\n              true <- count > 0 do\n  {:ok, count}\nelse\n  _ -> {:error, :invalid}\nend\nIO.inspect(result)",
        "exercise": "جرّب الأرقام السالبة واللاحقة النصية \"16kg\"."
      },
      {
        "title": "تشغيل مهمة مستقلة واستقبال النتيجة",
        "body": "تبدأ Task.async عملية مستقلة وتربطها بالمستدعي. تنتظر Task.await نتيجة المهمة. يمكن حساب بيانات مستقلة في مهمتين قبل جمع النتيجتين.",
        "code": "first = Task.async(fn -> Enum.sum([3, 5]) end)\nsecond = Task.async(fn -> Enum.sum([7, 2]) end)\nIO.puts(Task.await(first) + Task.await(second))",
        "exercise": "أضف مهمة ثالثة واعرض مجموع المهام فقط بعد وصول نتائجها."
      },
      {
        "title": "مشروع Elixir: تقرير حضور ورشتين",
        "body": "تحسب عدد حضور كل ورشة في مهمة مستقلة، ثم تجمع تقاريرها بنفس ترتيب الإدخال.",
        "code": "defmodule Attendance do\n  def report(workshops) do\n    workshops\n    |> Enum.map(fn {name, students} ->\n      Task.async(fn -> {name, students |> Enum.uniq() |> length()} end)\n    end)\n    |> Enum.map(&Task.await/1)\n  end\nend\n\nreport = Attendance.report([{\"web\", [\"Nour\", \"Omar\", \"Nour\"]}, {\"data\", [\"Mona\"]}])\nunless report == [{\"web\", 2}, {\"data\", 1}], do: raise(\"incorrect attendance\")\nEnum.each(report, fn {name, count} -> IO.puts(\"#{name}: #{count}\") end)",
        "exercise": "اختبر ورشة فارغة، وغيّر التقرير ليجمع عدد الحاضرين الإجمالي مع الاحتفاظ بالنتائج الفردية.",
        "project": {
          "steps": [
            "مثّل الحضور بمجموعات مستقلة من أسماء الطلاب.",
            "احسب عدد الأسماء المميّزة في مهمة Task لكل ورشة.",
            "انتظر نتائج جميع المهام واعرض أسماء الورش والنتائج."
          ],
          "launch": "احفظ باسم workshop.exs ثم شغّل elixir workshop.exs.",
          "expected": "يعرض التقرير web: 2 ثم data: 1. الاسم المتكرر يُحسب مرة واحدة في الورشة نفسها.",
          "filename": "workshop.exs"
        }
      }
    ],
    "units": [
      {
        "title": "البدء وبناء البيانات",
        "goal": "شغّل المثال الأول وتعرّف على القيم والدوال وتكوين البيانات.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "تنظيم البرنامج ومعالجة النتائج",
        "goal": "جرّب الحالات الحدّية والأخطاء وجهّز منطقًا يمكن التحقق منه.",
        "lessons": [
          3,
          4,
          5
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "يعرض التقرير web: 2 ثم data: 1. الاسم المتكرر يُحسب مرة واحدة في الورشة نفسها.",
        "lessons": [
          6
        ]
      }
    ]
  },
  {
    "id": "haskell",
    "name": "Haskell",
    "mark": "Hs",
    "color": "#c6b2ff",
    "category": "languages",
    "description": "البرمجة الدالية والأنواع الجبرية",
    "lessons": [
      {
        "title": "تشغيل ملف وفصل الإدخال والإخراج",
        "body": "بعد تثبيت GHC شغّل runghc Main.hs لملف المثال. يوضح main :: IO () أن نقطة الدخول تنفّذ آثارًا خارجية مثل الطباعة. الدوال الحسابية يمكن أن تبقى نقية.",
        "code": "double :: Int -> Int\ndouble n = n * 2\n\nmain :: IO ()\nmain = print (double 9)",
        "exercise": "غيّر الدالة لحساب مربع عدد وتحقّق من النتيجة."
      },
      {
        "title": "القوائم والحراس",
        "body": "تتكوّن القائمة من عناصر في النوع نفسه. تقسم المطابقة (x:xs) القائمة إلى الرأس والذيل. يختار guard الفرع حسب شرط منطقي.",
        "code": "positives :: [Int] -> [Int]\npositives [] = []\npositives (x:xs)\n  | x > 0 = x : positives xs\n  | otherwise = positives xs\n\nmain = print (positives [0, 4, -2, 8])",
        "exercise": "جرّب القائمة الفارغة ثم بدّل الشرط لضم الصفر."
      },
      {
        "title": "التحويل والتجميع بالدوال العامة",
        "body": "تطبّق map دالة على كل عنصر. تعيد filter العناصر الموافقة للشرط. تجمع foldr العناصر مع قيمة ابتدائية وفق عامل مناسب.",
        "code": "total :: [Int] -> Int\ntotal = foldr (+) 0 . filter (> 0)\n\nmain :: IO ()\nmain = print (total [8, -2, 5])",
        "exercise": "افصل filter وfoldr في تعبيرين واطبع الناتج الوسيط."
      },
      {
        "title": "الأنواع الجبرية ووصف الحالة",
        "body": "يعرّف data أنواع بيانات بحالات محددة. تحمل كل حالة فقط البيانات الخاصة بها. توضح المطابقة استجابة مستقلة لكل حالة.",
        "code": "data Lesson = Planned String | Finished String Int\n\nduration :: Lesson -> Int\nduration (Planned _) = 0\nduration (Finished _ minutes) = minutes\n\nmain = print (sum (map duration [Planned \"IO\", Finished \"Types\" 25]))",
        "exercise": "أضف حالة Skipped ثم غطّها في دالة duration."
      },
      {
        "title": "Maybe وتحويل النص بأمان",
        "body": "تعيد readMaybe قيمة Just عند نجاح التحويل أو Nothing عند الخطأ. اجعل النوع المستهدف واضحًا حتى يعرف المترجم طريقة القراءة.",
        "code": "import Text.Read (readMaybe)\n\nparse :: String -> Maybe Int\nparse = readMaybe\n\nmain = print (map parse [\"8\", \"oops\", \"12\"])",
        "exercise": "جرّب نصًا بفاصلة عشرية وقارن النتيجة عند تغيير النوع إلى Double."
      },
      {
        "title": "الوحدات والاختبارات البسيطة",
        "body": "تعلن module اسم الوحدة ومجموعة التصدير. ضع دوال الحساب في وحدة مستقلة وشغّل برنامج اختبار يستوردها. يستخدم المثال محرف تعليق لتمييز الملفين.",
        "code": "-- Totals.hs\nmodule Totals (total) where\ntotal :: [Int] -> Int\ntotal = sum\n-- Main.hs (ملف منفصل)\n-- import Totals\n-- main = if total [3, 5] == 8 then putStrLn \"OK\" else fail \"wrong total\"",
        "exercise": "احفظ الملفين وشغّل Main.hs، ثم أضف اختبارًا للمصفوفة الفارغة."
      },
      {
        "title": "مشروع Haskell: ملخّص مدخلات عددية",
        "body": "تربط تحويل المدخلات الآمن بحساب العدد والمجموع، مع دالة حساب منفصلة واختبار صريح.",
        "code": "import Data.Maybe (mapMaybe)\nimport Text.Read (readMaybe)\n\nsummary :: [String] -> (Int, Int)\nsummary raw =\n  let values = mapMaybe readMaybe raw :: [Int]\n  in (length values, sum values)\n\nmain :: IO ()\nmain = do\n  let result = summary [\"7\", \"bad\", \"5\"]\n  if result == (2, 12) then print result else fail \"unexpected result\"",
        "exercise": "أضف عدد القيم المرفوضة إلى التقرير، واختبر قائمة لا تحتوي إلا على نصوص غير رقمية.",
        "project": {
          "steps": [
            "حوّل القيم النصية إلى Maybe Int وقسّم حالات النجاح والغياب.",
            "اجمع النتائج المقبولة باستخدام دالة نقية.",
            "اطبع العدد والمجموع داخل main."
          ],
          "launch": "احفظ باسم Main.hs ثم شغّل runghc Main.hs.",
          "expected": "تعيد المدخلات 7 وbad و5 نتيجة (2,12).",
          "filename": "Main.hs"
        }
      }
    ],
    "units": [
      {
        "title": "البدء وبناء البيانات",
        "goal": "شغّل المثال الأول وتعرّف على القيم والدوال وتكوين البيانات.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "تنظيم البرنامج ومعالجة النتائج",
        "goal": "جرّب الحالات الحدّية والأخطاء وجهّز منطقًا يمكن التحقق منه.",
        "lessons": [
          3,
          4,
          5
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "تعيد المدخلات 7 وbad و5 نتيجة (2,12).",
        "lessons": [
          6
        ]
      }
    ]
  },
  {
    "id": "julia",
    "name": "Julia",
    "mark": "Jl",
    "color": "#8ce9ac",
    "category": "languages",
    "description": "الحوسبة العددية وتحليل البيانات",
    "lessons": [
      {
        "title": "تشغيل Julia واستعمال الأنواع العددية",
        "body": "بعد تثبيت Julia شغّل julia ثم اكتب التعبيرات، أو احفظ المثال في demo.jl وشغّل julia demo.jl. تحافظ Rational على نسبة عددية دقيقة باستخدام العامل //.",
        "code": "x = 2 // 3\ny = 1 // 6\nprintln(x + y)\nprintln(typeof(x + y))",
        "exercise": "احسب 1//3 + 1//3 ثم قارن عرض الناتج مع 1/3 + 1/3."
      },
      {
        "title": "المصفوفات والبث",
        "body": "تبدأ فهارس المصفوفة المعتادة من 1. تتيح النقطة قبل العملية تطبيقها على كل عنصر. تظل أبعاد المصفوفة كما هي عند ضربها بعدد.",
        "code": "marks = [4, 9, 12]\ndoubled = marks .* 2\nprintln(doubled[1])\nprintln(doubled)",
        "exercise": "احسب مربع كل قيمة وبعدها مجموع العناصر."
      },
      {
        "title": "الاستدعاء المتعدد للطرق",
        "body": "يمكن للدالة أن تملك عدة طرق يختار Julia بينها حسب أنواع المعاملات. يساعد ذلك على مشاركة اسم دالة عندما يختلف التنفيذ لكل نوع.",
        "code": "describe(value::Int) = \"integer: \" * string(value)\ndescribe(value::AbstractString) = \"text: \" * value\nprintln(describe(7))\nprintln(describe(\"seven\"))",
        "exercise": "أضف طريقة لنوع AbstractFloat وجرّب 7.5."
      },
      {
        "title": "القيم المفقودة والتجميع",
        "body": "تسمح القيمة missing بتمييز القيم الغائبة. يتيح skipmissing المرور على القيم المتوفرة عند حساب مقياس، بينما يبقى مصدر البيانات بلا تغيير.",
        "code": "using Statistics\nvalues = [7, missing, 11, 12]\nprintln(mean(skipmissing(values)))",
        "exercise": "أضف قياسًا غائبًا وبيّن لماذا لا يتغير المتوسط."
      },
      {
        "title": "تعريف نوع غير قابل للتغيير",
        "body": "يجمّع struct حقولًا ذات أنواع واضحة. يمكن وضع منطق الحساب في دالة خارج البنية لها وسيط مضبوط النوع.",
        "code": "struct Session\n    topic::String\n    minutes::Int\nend\nhours(session::Session) = session.minutes / 60\nprintln(hours(Session(\"Julia\", 45)))",
        "exercise": "أنشئ قائمة جلسات واحسب مجموع مدتها بالساعات."
      },
      {
        "title": "الاختبارات والبيئة البرمجية",
        "body": "تتيح Test كتابة توقعات قابلة للتكرار. شغّل julia --project=. test.jl داخل مشروعك ليحل الاعتماديات من البيئة الحالية.",
        "code": "using Test\npositive_total(values) = sum(filter(>(0), values))\n@testset \"totals\" begin\n    @test positive_total([5, -2, 9]) == 14\n    @test positive_total(Int[]) == 0\nend",
        "exercise": "أضف حالة تحتوي صفرًا فقط وراجع النتيجة."
      },
      {
        "title": "مشروع Julia: تلخيص قياسات ناقصة",
        "body": "تُصدر ملخصًا بسيطًا لقياسات تضم قيمًا مفقودة، وتعالج المصفوفة التي لا تحتوي على أي قياس.",
        "code": "using Test\n\nfunction report(values)\n    known = collect(skipmissing(values))\n    count = length(known)\n    count == 0 && return (; count = 0, total = 0, mean = missing)\n    total = sum(known)\n    return (; count, total, mean = total / count)\nend\n\nstats = report([12, missing, 18, 30])\n@test stats.count == 3\n@test stats.total == 60\n@test stats.mean == 20\n@test ismissing(report([missing]).mean)\nprintln(stats)",
        "exercise": "أضف أقل وأعلى قياس واضبط النتيجة عندما تكون القائمة فارغة.",
        "project": {
          "steps": [
            "مثّل ذهاب القياس بقيمة missing.",
            "اقرأ القيم المتاحة عبر skipmissing.",
            "أعد مجموع القياسات وعددها ومتوسطها، وغطِّ حالة عدم وجود قياس."
          ],
          "launch": "احفظ باسم report.jl وشغّل julia report.jl.",
          "expected": "للقيم [12, missing, 18, 30] العدد 3 والمجموع 60 والمتوسط 20.",
          "filename": "report.jl"
        }
      }
    ],
    "units": [
      {
        "title": "البدء وبناء البيانات",
        "goal": "شغّل المثال الأول وتعرّف على القيم والدوال وتكوين البيانات.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "تنظيم البرنامج ومعالجة النتائج",
        "goal": "جرّب الحالات الحدّية والأخطاء وجهّز منطقًا يمكن التحقق منه.",
        "lessons": [
          3,
          4,
          5
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "للقيم [12, missing, 18, 30] العدد 3 والمجموع 60 والمتوسط 20.",
        "lessons": [
          6
        ]
      }
    ]
  },
  {
    "id": "ocaml",
    "name": "OCaml",
    "mark": "ML",
    "color": "#ffb481",
    "category": "languages",
    "description": "البرمجة الدالية مع أنواع ووحدات",
    "lessons": [
      {
        "title": "أول برنامج وتجهيز أدوات OCaml",
        "body": "بعد تثبيت OCaml مع opam استخدم ocaml -version. يمكنك تشغيل هذه الشفرة في ملف demo.ml باستخدام ocaml demo.ml. يعرّف let اسمًا لقيمة وتحوّل string_of_int العدد إلى نص.",
        "code": "let lessons = 4\nlet () = print_endline (\"Lessons: \" ^ string_of_int lessons)",
        "exercise": "احسب مجموع مدتين واطبعه بدل عدد الدروس."
      },
      {
        "title": "القوائم والدوال ذات الأنواع",
        "body": "تكتب القائمة بفواصل منقوطة بين القيم. تعيد List.map قيمًا محوّلة، ويتحدد نوع معامل الدالة من العمليات التي تستعملها.",
        "code": "let scores = [4; 9; 12]\nlet doubled = List.map (fun score -> score * 2) scores\nlet () = List.iter (fun n -> Printf.printf \"%d\\n\" n) doubled",
        "exercise": "أضف List.filter للاحتفاظ بالدرجات التي تبدأ من ثمانية."
      },
      {
        "title": "الأنواع المتغيرة والمطابقة",
        "body": "يعرّف type حالات لبيانات محدّدة. يختار match الفرع الذي يطابق الحالة، ويتيح لكل حالة حمل نوع مختلف من البيانات.",
        "code": "type status = Planned | Finished of int\nlet minutes state =\n  match state with\n  | Planned -> 0\n  | Finished total -> total\nlet () = Printf.printf \"%d\\n\" (minutes (Finished 20))",
        "exercise": "أضف الحالة Cancelled مع سبب نصّي وحدد كيف ستتعامل معها دالة minutes."
      },
      {
        "title": "Option بدون استثناء عند الإدخال",
        "body": "تعيد int_of_string_opt نتيجة Some عندما يقبل التحويل، وNone عند الرفض. تسمح مطابقة الأنماط بالتحقق من شرط إضافي على القيمة في فرع النجاح.",
        "code": "let positive text =\n  match int_of_string_opt text with\n  | Some number when number > 0 -> Some number\n  | _ -> None\nlet () = assert (positive \"12\" = Some 12 && positive \"no\" = None)",
        "exercise": "جرّب 0 و1 وأضف حدًا أعلى."
      },
      {
        "title": "السجلات والتجميع",
        "body": "يجمع record حقولًا تحت اسم نوع واحد. استخدم List.fold_left لتمرير المجموع الحالي إلى حساب الجلسة التالية.",
        "code": "type session = { topic : string; minutes : int }\nlet total sessions = List.fold_left (fun acc entry -> acc + entry.minutes) 0 sessions\nlet () = assert (total [{ topic = \"Types\"; minutes = 12 }] = 12)",
        "exercise": "أضف جلسة ثانية واختبر أن total [] يعيد صفرًا."
      },
      {
        "title": "الوحدات وإخفاء تفاصيل التنفيذ",
        "body": "تتيح module تجميع أسماء تحت نطاق واحد. تضبط sig ما يمكن استعماله من خارج الوحدة، حتى لو احتوى التنفيذ على دوال إضافية.",
        "code": "module Counter : sig val next : int -> int end = struct\n  let offset = 1\n  let next n = n + offset\nend\nlet () = assert (Counter.next 4 = 5)",
        "exercise": "جرّب استدعاء Counter.offset. أضف دالة أخرى وصدّرها من التوقيع إن كنت تريد استخدامها خارج الوحدة."
      },
      {
        "title": "مشروع OCaml: سجل القراءة للأيام",
        "body": "تسجل قراءات نصية مختلطة وتحول الصالح منها إلى سجلات، ثم تختبر حساب الصفحات.",
        "code": "type entry = { topic : string; pages : int }\n\nlet parse (topic, raw) =\n  match int_of_string_opt raw with\n  | Some pages when pages > 0 -> Some { topic; pages }\n  | _ -> None\n\nlet summarize inputs =\n  inputs |> List.filter_map parse\n  |> List.fold_left (fun total entry -> total + entry.pages) 0\n\nlet () =\n  let total = summarize [(\"OCaml\", \"12\"); (\"Other\", \"bad\"); (\"OCaml\", \"8\")] in\n  assert (total = 20);\n  Printf.printf \"%d\\n\" total",
        "exercise": "أضف دالة تعرض مجموع الصفحات لموضوع واحد، واختبر موضوعًا لا يظهر في المدخلات.",
        "project": {
          "steps": [
            "عرّف السجل من موضوع وعدد صفحات.",
            "اكتب دالة تقبل المدخل العددي الموجب فقط وترجع Option.",
            "احسب مجموع الصفحات لحالات اختبار مختلفة."
          ],
          "launch": "احفظ باسم reading.ml وشغّل ocaml reading.ml.",
          "expected": "للمدخلات 12 وbad و8 يرجع المجموع 20.",
          "filename": "reading.ml"
        }
      }
    ],
    "units": [
      {
        "title": "البدء وبناء البيانات",
        "goal": "شغّل المثال الأول وتعرّف على القيم والدوال وتكوين البيانات.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "تنظيم البرنامج ومعالجة النتائج",
        "goal": "جرّب الحالات الحدّية والأخطاء وجهّز منطقًا يمكن التحقق منه.",
        "lessons": [
          3,
          4,
          5
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "للمدخلات 12 وbad و8 يرجع المجموع 20.",
        "lessons": [
          6
        ]
      }
    ]
  },
  {
    "id": "zig",
    "name": "Zig",
    "mark": "Zg",
    "color": "#f3b75b",
    "category": "languages",
    "description": "برمجة الأنظمة والتحكم في الذاكرة",
    "lessons": [
      {
        "title": "أول برنامج باستخدام Zig",
        "body": "تحقق من تثبيت Zig باستخدام zig version. احفظ هذا المثال باسم main.zig وشغّله عبر zig run main.zig. يعمل باستخدام واجهات Zig الأساسية في الإصدار 0.15 وما بعده.",
        "code": "const std = @import(\"std\");\npub fn main() void {\n    const lessons: u32 = 4;\n    std.debug.print(\"Lessons: {d}\\n\", .{lessons});\n}",
        "exercise": "غيّر العدد وتحقق من أن استبدال قيمة u32 بعدد سالب يرفض أثناء الترجمة."
      },
      {
        "title": "المصفوفات والشرائح",
        "body": "تحتوي المصفوفة عددًا معروفًا من العناصر. تعرّف الشريحة نافذة للقراءة أو التعديل بحسب النوع. يمكنك تمرير مصفوفة إلى دالة تقبل []const عندما تريد القراءة.",
        "code": "const std = @import(\"std\");\nfn sum(values: []const u32) u32 {\n    var result: u32 = 0;\n    for (values) |value| result += value;\n    return result;\n}\npub fn main() void {\n    const sample = [_]u32{ 3, 8, 5 };\n    std.debug.print(\"{d}\\n\", .{sum(&sample)});\n}",
        "exercise": "مرّر جزءًا يبدأ من العنصر الثاني ولاحظ فرق المجموع."
      },
      {
        "title": "القيم الاختيارية",
        "body": "يعبّر ?u32 عن عدد صحيح قد يغيب. تتيح if الالتقاط باسم value عندما يوجد عدد. يوفّر orelse بديلًا عند غياب القيمة.",
        "code": "const std = @import(\"std\");\nfn first(values: []const u32) ?u32 {\n    return if (values.len == 0) null else values[0];\n}\npub fn main() void {\n    const none = [_]u32{};\n    std.debug.print(\"{d}\\n\", .{first(&none) orelse 0});\n}",
        "exercise": "مرّر مصفوفة تحتوي 5 كأول عنصر وتحقق من اختيارها بدل الصفر."
      },
      {
        "title": "اتحاد الخطأ ونقل الخطأ إلى المستدعي",
        "body": "تعبّر !u32 عن نتيجة قد تكون خطأ أو قيمة. تنقل try قيمة الخطأ إلى المستدعي، وتسمح catch باستبدال الخطأ بقيمة معلومة أو تنفيذ فرع بديل.",
        "code": "const std = @import(\"std\");\nfn divide(a: u32, b: u32) !u32 {\n    if (b == 0) return error.ZeroDivisor;\n    return a / b;\n}\npub fn main() void {\n    const result = divide(12, 0) catch 0;\n    std.debug.print(\"{d}\\n\", .{result});\n}",
        "exercise": "استبدل المقسوم عليه بـ3 وتوقّع الناتج قبل التنفيذ."
      },
      {
        "title": "تنظيف الموارد باستخدام defer",
        "body": "تُنفّذ defer في نهاية النطاق الذي تظهر فيه، حتى عندما يخرج التنفيذ مبكرًا بسبب خطأ. ضع تحرير الذاكرة بعد نجاح الحصول على المورد.",
        "code": "const std = @import(\"std\");\npub fn main() !void {\n    const allocator = std.heap.page_allocator;\n    const slots = try allocator.alloc(u32, 2);\n    defer allocator.free(slots);\n    slots[0] = 7;\n    slots[1] = 8;\n    std.debug.print(\"{d}\\n\", .{slots[0] + slots[1]});\n}",
        "exercise": "أضف خانة ثالثة وعدّل حجم التخصيص. تحقّق من تهيئة جميع الخانات قبل قراءتها."
      },
      {
        "title": "كتابة اختبار باستخدام zig test",
        "body": "تسمح كتلة test بعزل تحقق صغير قرب المنطق. يفحص expectEqual نوع القيمة وتساويها، وتعيد try الخطأ عندما يفشل التوقع.",
        "code": "const std = @import(\"std\");\nfn square(n: u32) u32 { return n * n; }\ntest \"square of a nonzero number\" {\n    try std.testing.expectEqual(@as(u32, 16), square(4));\n}",
        "exercise": "شغّل zig test main.zig ثم أضف اختبارًا لقيمة الصفر."
      },
      {
        "title": "مشروع Zig: درجة متوسطة مع فحص الحدود",
        "body": "تكتب دالة معالجة للمجموعات الملموسة ذات أنواع صريحة. تميز الأخطاء بلغة الأنواع وتتحقق منها بالاختبارات.",
        "code": "const std = @import(\"std\");\n\nfn average(marks: []const u32) !u64 {\n    if (marks.len == 0) return error.Empty;\n    var total: u64 = 0;\n    for (marks) |mark| {\n        if (mark > 100) return error.InvalidMark;\n        total += mark;\n    }\n    return total / @as(u64, @intCast(marks.len));\n}\n\ntest \"averages and rejects invalid marks\" {\n    try std.testing.expectEqual(@as(u64, 20), try average(&.{ 18, 21, 21 }));\n    try std.testing.expectError(error.InvalidMark, average(&.{101}));\n    try std.testing.expectError(error.Empty, average(&.{}));\n}\n\npub fn main() !void {\n    std.debug.print(\"{d}\\n\", .{try average(&.{ 18, 21, 21 })});\n}",
        "exercise": "أضف نتيجة تحتوي الباقي لتوضح متى يقرّب الحساب الصحيح المتوسط إلى الأسفل.",
        "project": {
          "steps": [
            "استقبل شريحة درجات من u32 عوضًا عن عدد ثابت من المعاملات.",
            "أعد خطأ إذا كانت الشريحة فارغة أو تجاوزت درجة 100.",
            "احسب الناتج في u64، ثم جرّب حالة ناجحة وأخرى خاطئة."
          ],
          "launch": "احفظ باسم marks.zig. شغّل zig test marks.zig للاختبار أو zig run marks.zig للعرض.",
          "expected": "القيم 18 و21 و21 تعطي المتوسط الصحيح 20، والدرجة 101 تنتج InvalidMark.",
          "filename": "marks.zig"
        }
      }
    ],
    "units": [
      {
        "title": "البدء وبناء البيانات",
        "goal": "شغّل المثال الأول وتعرّف على القيم والدوال وتكوين البيانات.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "تنظيم البرنامج ومعالجة النتائج",
        "goal": "جرّب الحالات الحدّية والأخطاء وجهّز منطقًا يمكن التحقق منه.",
        "lessons": [
          3,
          4,
          5
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "القيم 18 و21 و21 تعطي المتوسط الصحيح 20، والدرجة 101 تنتج InvalidMark.",
        "lessons": [
          6
        ]
      }
    ]
  },
  {
    "id": "perl",
    "name": "Perl",
    "mark": "Pl",
    "color": "#9ebcff",
    "category": "languages",
    "description": "معالجة النصوص والملفات",
    "lessons": [
      {
        "title": "أول برنامج وتفعيل التحقق",
        "body": "بعد تثبيت Perl شغّل perl -v ثم احفظ المثال في study.pl وشغّله باستخدام perl study.pl. تفرض strict تعريف المتغيرات، وتُظهر warnings تحذيرات تساعدك على كشف مشكلات الإدخال.",
        "code": "use strict;\nuse warnings;\nmy $topic = \"Perl\";\nmy $minutes = 15;\nprint \"$topic: $minutes\\n\";",
        "exercise": "حاول قراءة متغيّر غير معرّف وشاهد أثر strict."
      },
      {
        "title": "القوائم وتجميع البيانات في خريطة",
        "body": "تستخدم المصفوفة @ للمجموعة، ويبدأ فهرسها من صفر. تخزّن الخريطة % قيمة لكل مفتاح نصّي. يقرأ $seen{$topic} قيمة المفتاح الحالي.",
        "code": "use strict;\nuse warnings;\nmy @topics = (\"web\", \"data\", \"web\");\nmy %seen;\nfor my $topic (@topics) { $seen{$topic}++; }\nprint \"$seen{web}\\n\";",
        "exercise": "أضف web مرة أخرى واطبع المفاتيح مرتبة بواسطة sort."
      },
      {
        "title": "دوال تنقّي المدخل",
        "body": "تعرف sub دالة، وتحتوي @_ معاملات الاستدعاء. تعيد الدالة undef لتمييز غياب نتيجة صالحة. يتحقق التعبير النمطي من شكل النص قبل تحويله.",
        "code": "use strict;\nuse warnings;\nsub positive {\n    my ($text) = @_;\n    return undef unless $text =~ /\\A[0-9]+\\z/ && $text > 0;\n    return 0 + $text;\n}\nprint (positive(\"15\") // \"invalid\");",
        "exercise": "اختبر النص الفارغ و\"1kg\" والقيمة 0."
      },
      {
        "title": "قراءة نص من ملف ومعالجة الفشل",
        "body": "يستخدم open بالصيغة ذات الوسائط الثلاثة اسم ملف منفصلًا عن أسلوب القراءة. يتحقق المثال من النجاح ويفتح بترميز UTF-8 عند قراءة المحتوى العربي.",
        "code": "use strict;\nuse warnings;\nopen my $file, \"<:encoding(UTF-8)\", \"topics.txt\" or die \"Cannot open topics.txt: $!\";\nwhile (my $line = <$file>) { chomp $line; print \"$line\\n\"; }\nclose $file or die \"Cannot close file: $!\";",
        "exercise": "أنشئ topics.txt في مجلد التدريب وأضف سطرًا عربيًا، ثم اختبر غياب الملف."
      },
      {
        "title": "المراجع وبناء قوائم السجلات",
        "body": "تخزّن المصفوفة مراجع إلى خرائط عندما تضع كل سجل بين الأقواس المعقوفة. يتيح السهم قراءة حقل من المرجع.",
        "code": "use strict;\nuse warnings;\nmy @sessions = ({ topic => \"Perl\", minutes => 15 }, { topic => \"SQL\", minutes => 20 });\nmy $total = 0;\nfor my $session (@sessions) { $total += $session->{minutes}; }\nprint \"$total\\n\";",
        "exercise": "استخرج مجموع دقائق موضوع واحد بدل جمع كل السجلات."
      },
      {
        "title": "اختبارات بدوال Test::More",
        "body": "تستخدم is للتحقق من مساواة القيمة الفعلية للمتوقعة. يخبر done_testing الأداة أن البرنامج انتهى من تعريف كل الاختبارات. احفظ الملف باسم total.t وشغّله بـ prove total.t.",
        "code": "use strict;\nuse warnings;\nuse Test::More;\nsub total { my $sum = 0; $sum += $_ for @_; return $sum; }\nis(total(4, 8, 3), 15, \"sums values\");\nis(total(), 0, \"empty input\");\ndone_testing();",
        "exercise": "أضف اختبارًا فيه عدد سالب واكتب القيمة المتوقعة."
      },
      {
        "title": "مشروع Perl: تجميع ساعات ورشتين",
        "body": "تجمع سجلات جلسات مرتبطة بأسماء موضوعات، وتطبع تقريرًا مرتبًا بعد اختبار القيمة المتوقعة.",
        "code": "use strict;\nuse warnings;\n\nmy @entries = (\n    { topic => \"Perl\", minutes => 12 },\n    { topic => \"SQL\", minutes => 15 },\n    { topic => \"Perl\", minutes => 18 }\n);\nmy %total;\nfor my $entry (@entries) {\n    next unless $entry->{minutes} > 0;\n    $total{$entry->{topic}} += $entry->{minutes};\n}\ndie \"wrong total\" if ($total{Perl} // 0) != 30;\nfor my $topic (sort keys %total) {\n    print \"$topic: $total{$topic}\\n\";\n}",
        "exercise": "أضف جلسة بمدة صفر وتحقق من تجاوزها، ثم استخرج مجموع الدقائق لكل الورش.",
        "project": {
          "steps": [
            "مثّل كل جلسة بمرجع إلى خريطة.",
            "استخدم خريطة إحصاءات لتجميع الدقائق لكل موضوع.",
            "رتّب المفاتيح واختبر المجموع قبل الطباعة."
          ],
          "launch": "احفظ باسم report.pl ثم شغّل perl report.pl.",
          "expected": "تظهر Perl: 30 وSQL: 15 بترتيب أبجدي.",
          "filename": "report.pl"
        }
      }
    ],
    "units": [
      {
        "title": "البدء وبناء البيانات",
        "goal": "شغّل المثال الأول وتعرّف على القيم والدوال وتكوين البيانات.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "تنظيم البرنامج ومعالجة النتائج",
        "goal": "جرّب الحالات الحدّية والأخطاء وجهّز منطقًا يمكن التحقق منه.",
        "lessons": [
          3,
          4,
          5
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "تظهر Perl: 30 وSQL: 15 بترتيب أبجدي.",
        "lessons": [
          6
        ]
      }
    ]
  },
  {
    "id": "powershell",
    "name": "PowerShell",
    "mark": "PS",
    "color": "#88baff",
    "category": "languages",
    "description": "أتمتة المهام بسلاسل من الكائنات",
    "lessons": [
      {
        "title": "تشغيل سكربت والقيم والكائنات",
        "body": "استعمل pwsh لتشغيل PowerShell 7. تحقّق بـ$PSVersionTable.PSVersion، واحفظ المثال باسم lesson.ps1. يشير pscustomobject إلى كائن يملك خصائص قابلة للتسمية.",
        "code": "$lesson = [pscustomobject]@{ Topic = 'PowerShell'; Minutes = 15 }\n$lesson.Topic\n$lesson.Minutes",
        "exercise": "أضف خاصية Status واطبعها."
      },
      {
        "title": "التصفية والتحويل بأنبوب الكائنات",
        "body": "يمرّر الأنبوب كائنات للدالة التالية. يختبر Where-Object خصائص كل عنصر، وتعيد Select-Object خصائص محددة.",
        "code": "$sessions = @(\n  [pscustomobject]@{ Topic = 'SQL'; Minutes = 10 },\n  [pscustomobject]@{ Topic = 'PowerShell'; Minutes = 25 }\n)\n$sessions | Where-Object { $_.Minutes -ge 15 } | Select-Object Topic, Minutes",
        "exercise": "وسّع القائمة ثم بدّل الشرط لاختيار الجلسات الأقصر."
      },
      {
        "title": "الدوال والتحقق من المعاملات",
        "body": "تحدّد كتلة param المعاملات وأنواعها. تضبط ValidateRange الحدود قبل تنفيذ جسم الدالة وتكتب الاستجابة على مجرى النجاح.",
        "code": "function Get-Points {\n  param([ValidateRange(1, 100)][int]$Minutes)\n  $Minutes * 2\n}\nGet-Points -Minutes 25",
        "exercise": "جرّب 0 و100 وتحقق من الفرق بين خطأ التحقق والنتيجة."
      },
      {
        "title": "إيقاف الخطأ ومعالجته",
        "body": "يضمن -ErrorAction Stop تحويل الخطأ غير المنهي إلى خطأ يلتقطه catch. استخدم Test-Path عند الحاجة إلى فحص عنصر قبل محاولة قراءته.",
        "code": "try {\n  Get-Content -LiteralPath './topics.txt' -ErrorAction Stop\n} catch {\n  Write-Warning 'تعذّرت قراءة ملف الموضوعات.'\n}",
        "exercise": "أنشئ الملف وشغّل المثال مجددًا للتأكد من نجاح القراءة."
      },
      {
        "title": "تحويل السجلات من JSON وإليه",
        "body": "تحوّل ConvertFrom-Json النص إلى كائن يمكن قراءة خصائصه. تحوّل ConvertTo-Json الكائن مرة أخرى إلى نص، وتحدد Depth عمق تمثيل الكائنات المتداخلة.",
        "code": "$raw = '{\"topic\":\"SQL\",\"minutes\":20}'\n$entry = $raw | ConvertFrom-Json\n$entry.minutes += 5\n$entry | ConvertTo-Json -Depth 4 -Compress",
        "exercise": "غيّر نوع minutes في JSON إلى نص ثم افحص النوع بـ GetType وناقش أثره على الجمع."
      },
      {
        "title": "كتابة تحقق برمجي وقراءة النتيجة",
        "body": "تُرجع الدالة قيمة إلى مجرى النجاح. قارن القيمة المتوقعَة بالفعلية ثم استخدم throw لإيقاف اختبار فاشل، مما يجعل الخطأ واضحًا في الطرفية.",
        "code": "function Get-Total([int[]]$Values) {\n  $sum = 0\n  foreach ($value in $Values) { $sum += $value }\n  $sum\n}\nif ((Get-Total -Values @(4, 7, 9)) -ne 20) { throw 'Wrong total' }\n'OK'",
        "exercise": "أضف اختبار مصفوفة فارغة وقيمة سالبة، ثم اجعل اختبارًا يفشل عمدًا."
      },
      {
        "title": "مشروع PowerShell: تقرير جلسات من CSV",
        "body": "تنتقل بين كائنات CSV والتصفية والتجميع وتعرض النتيجة في جدول الطرفية.",
        "code": "$sessions = @'\nTopic,Minutes\nPowerShell,20\nSQL,15\nPowerShell,10\nPowerShell,0\n'@ | ConvertFrom-Csv\n\n$result = $sessions |\n  Where-Object { $_.Minutes -as [int] -gt 0 } |\n  Group-Object Topic |\n  ForEach-Object {\n    $minutes = ($_.Group | Measure-Object -Property Minutes -Sum).Sum\n    [pscustomobject]@{ Topic = $_.Name; Minutes = $minutes }\n  } |\n  Sort-Object Topic\n\nif (($result | Where-Object Topic -eq 'PowerShell').Minutes -ne 30) {\n  throw 'Unexpected result'\n}\n$result | Format-Table -AutoSize",
        "exercise": "أضف سجلًا بمدة غير رقمية وتأكد من تجاوزه قبل حساب مجموع المجموعة.",
        "project": {
          "steps": [
            "أنشئ كائنات تمثّل بيانات CSV مضمّنة للتدريب.",
            "حوّل دقائق كل جلسة إلى عدد صحيح وصَفِّ القيم غير الموجبة.",
            "جمّع الجلسات بحسب الموضوع واعرض مجموع كل مجموعة."
          ],
          "launch": "الصق المثال في PowerShell 7، أو احفظه باسم study.ps1 وشغّل pwsh -File study.ps1 حيث يسمح إعداد تشغيل السكربتات.",
          "expected": "يعرض التقرير PowerShell ومجموع 30، إلى جانب SQL ومجموع 15.",
          "filename": "study.ps1"
        }
      }
    ],
    "units": [
      {
        "title": "البدء وبناء البيانات",
        "goal": "شغّل المثال الأول وتعرّف على القيم والدوال وتكوين البيانات.",
        "lessons": [
          0,
          1,
          2
        ]
      },
      {
        "title": "تنظيم البرنامج ومعالجة النتائج",
        "goal": "جرّب الحالات الحدّية والأخطاء وجهّز منطقًا يمكن التحقق منه.",
        "lessons": [
          3,
          4,
          5
        ]
      },
      {
        "title": "المشروع الختامي",
        "goal": "يعرض التقرير PowerShell ومجموع 30، إلى جانب SQL ومجموع 15.",
        "lessons": [
          6
        ]
      }
    ]
  }
];
