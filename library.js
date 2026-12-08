const courseSelect = document.getElementById("reference-course");
const manualSelect = document.getElementById("document-filter");
const searchField = document.getElementById("reference-search");
const results = document.getElementById("section-results");
const more = document.getElementById("sections-more");
const numeric = new Intl.NumberFormat("ar-EG");
const labels = { go: "مواصفة Go", lua: "دليل Lua 5.4", rust: "مرجع Rust", zig: "مرجع Zig 0.15.2" };
const glossary = {
  "الجداول": ["table"], "جدول": ["table"], "انواع": ["type"], "الانواع": ["type"],
  "الدوال": ["function"], "دالة": ["function"], "الذاكرة": ["memory", "allocation"],
  "التزامن": ["concurrency", "goroutine", "channel", "thread"], "القنوات": ["channel"],
  "الملكية": ["ownership", "move"], "المتغيرات": ["variable"],
  "الاوامر": ["statement", "expression"], "الخيوط": ["thread"], "الحزم": ["package"],
  "السلاسل": ["string"], "الاخطاء": ["error"], "المكتبة": ["library"], "الفهرسة": ["index"],
  "اختبار": ["test"], "الاختبار": ["test"], "الاختبارات": ["test"]
};
const normalize = (value) => value.toLowerCase().normalize("NFKD").replace(/\p{M}|ـ/gu, "").replace(/ى/gu, "ي").trim();
const lessonCount = (count) => count === 1 ? "درس واحد" : count === 2 ? "درسان"
  : numeric.format(count) + (count <= 10 ? " دروس" : " درسًا");
let limit = 32;

function element(tag, content) {
  const node = document.createElement(tag);
  node.textContent = content;
  return node;
}

function documentLink(id, name, section) {
  const link = element("a", name);
  link.href = "reference/" + id + ".html" + (section ? "#" + encodeURIComponent(section) : "");
  return link;
}

function showCoverage() {
  const course = courses.find((item) => item.id === courseSelect.value);
  if (!course) return;
  const included = manuals.find((item) => item.id === course.id);
  const project = course.lessons.some((lesson) => lesson.project);
  const chapters = course.units ?? [];
  document.getElementById("coverage-note").textContent = lessonCount(course.lessons.length) + " · " +
    numeric.format(chapters.length) + " وحدات · " + (project ? "مشروع قابل للتشغيل" : "نشاط ختامي");
  document.getElementById("open-course").href = "index.html?course=" + encodeURIComponent(course.id);
  const reference = document.getElementById("official-reference");
  reference.replaceChildren(included ? documentLink(included.id, "اقرأ " + labels[included.id] + " داخل المنصة")
    : element("p", "المحتوى الداخلي لهذا المسار يتكوّن من الدروس والأمثلة والتطبيق. لم يُضمَّن مرجع رسمي مستقل له."));
  document.getElementById("coverage-units").replaceChildren(...chapters.map((unit) => {
    const row = element("li", unit.title);
    row.append(element("small", " · " + lessonCount(unit.lessons.length)));
    return row;
  }));
}

function sectionSearch() {
  const terms = normalize(searchField.value).split(/\s+/).filter(Boolean);
  const selected = manuals.filter((manual) => !manualSelect.value || manual.id === manualSelect.value);
  const matched = selected.flatMap((manual) => manual.sections.filter((section) => {
    const title = normalize(section.title);
    const id = normalize(section.id);
    return terms.every((term) => (glossary[term] ?? [term]).some((token) => title.includes(token) || id.includes(token)));
  }).map((section) => ({ ...section, manual: manual.id })));
  const shown = terms.length || manualSelect.value
    ? matched
    : selected.flatMap((manual) => matched.filter((section) => section.manual === manual.id).slice(0, 5));
  document.getElementById("section-count").textContent = terms.length || manualSelect.value
    ? matched.length ? numeric.format(matched.length) + " نتيجة" : "ما لقينا عناوين تطابق البحث."
    : "اختر دليلًا لتصفّح أقسامه، أو اكتب موضوعًا للبحث في " + numeric.format(matched.length) + " عنوانًا.";
  results.replaceChildren(...shown.slice(0, limit).map((section) => {
    const row = document.createElement("li");
    const link = documentLink(section.manual, section.title, section.id);
    link.lang = "en";
    link.dir = "ltr";
    row.append(link, element("small", labels[section.manual]));
    return row;
  }));
  more.hidden = shown.length <= limit;
}

courseSelect.replaceChildren(...courses.map((course) => new Option(course.name, course.id)));
const requested = new URLSearchParams(location.search).get("course");
if (courses.some((course) => course.id === requested)) courseSelect.value = requested;
manualSelect.append(...manuals.map((manual) => new Option(labels[manual.id], manual.id)));
if (manuals.some((manual) => manual.id === requested)) manualSelect.value = requested;
document.getElementById("manual-cards").append(...manuals.map((manual) => documentLink(manual.id, labels[manual.id])));

function startSearch() {
  limit = 32;
  sectionSearch();
}

courseSelect.addEventListener("change", showCoverage);
manualSelect.addEventListener("change", startSearch);
searchField.addEventListener("input", startSearch);
more.addEventListener("click", () => { limit += 32; sectionSearch(); });
showCoverage();
sectionSearch();
