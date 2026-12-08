const tabs = document.getElementById("project-tabs");
const host = document.getElementById("project-demo");
const number = new Intl.NumberFormat("ar-EG", { maximumFractionDigits: 2 });
const format = (value) => number.format(value);

function make(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function rows(list, entries, cells) {
  list.replaceChildren(...entries.map((entry) => {
    const row = make("li");
    row.append(...cells(entry));
    return row;
  }));
}

function tasks() {
  host.innerHTML = '<form class="project-form"><label>المهمة<input required maxlength="60"></label><button class="primary">إضافة</button></form><p class="demo-summary" role="status"></p><ul class="project-demo-list"></ul>';
  const form = host.querySelector("form");
  const field = form.querySelector("input");
  const list = host.querySelector("ul");
  const summary = host.querySelector("p");
  let entries = [{ title: "اقرأ درسًا", done: true }, { title: "جرّب مثالًا", done: false }];
  function showCount() {
    summary.textContent = "المكتملة " + format(entries.filter((task) => task.done).length) + " من " + format(entries.length);
  }
  function render() {
    showCount();
    rows(list, entries, (task) => {
      const check = make("input");
      check.type = "checkbox";
      check.checked = task.done;
      check.addEventListener("change", () => { task.done = check.checked; showCount(); });
      const label = make("label");
      label.append(check, task.title);
      const remove = make("button", "حذف");
      remove.className = "demo-button";
      remove.setAttribute("aria-label", "حذف " + task.title);
      remove.addEventListener("click", () => {
        entries = entries.filter((item) => item !== task);
        render();
        field.focus();
      });
      return [label, remove];
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = field.value.trim();
    if (!title) { field.focus(); return; }
    entries.push({ title, done: false });
    form.reset();
    render();
    field.focus();
  });
  render();
}

function budget() {
  host.innerHTML = '<form class="project-form"><label>البند<input name="label" required maxlength="60"></label><label>القيمة<input name="amount" type="number" min=".01" max="1000000" step=".01" required></label><label>النوع<select name="kind"><option value="out">مصروف</option><option value="in">دخل</option></select></label><button class="primary">إضافة</button></form><p class="demo-summary" role="status"></p><ul class="project-demo-list"></ul>';
  const entries = [{ label: "ميزانية اليوم", cents: 10000 }, { label: "كتاب", cents: -2500 }];
  const form = host.querySelector("form");
  const summary = host.querySelector("p");
  const list = host.querySelector("ul");
  function render() {
    summary.textContent = "الرصيد " + format(entries.reduce((sum, item) => sum + item.cents, 0) / 100);
    rows(list, entries, (entry) => [make("span", entry.label), make("bdi", format(entry.cents / 100))]);
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = new FormData(form);
    const label = input.get("label").trim();
    const cents = Math.round(Number(input.get("amount")) * 100);
    if (!label || !Number.isFinite(cents) || cents <= 0) return;
    entries.push({ label, cents: input.get("kind") === "out" ? -cents : cents });
    form.reset();
    render();
  });
  render();
}

function books() {
  host.innerHTML = '<div class="project-form"><label>ابحث باسم الكتاب<input type="search"></label><label>التصنيف<select><option value="">كل التصنيفات</option><option>برمجة</option><option>تصميم</option><option>بيانات</option></select></label></div><p class="demo-summary" role="status"></p><ul class="project-demo-list"></ul>';
  const entries = [
    { title: "مفاهيم Python", category: "برمجة" }, { title: "دليل CSS", category: "تصميم" },
    { title: "قراءة الجداول", category: "بيانات" }, { title: "بناء الواجهات", category: "تصميم" },
    { title: "مدخل إلى JavaScript", category: "برمجة" }
  ];
  const query = host.querySelector("input");
  const category = host.querySelector("select");
  const list = host.querySelector("ul");
  const summary = host.querySelector("p");
  const normalize = (value) => value.toLowerCase().normalize("NFKD").replace(/\p{M}|ـ/gu, "").trim();
  function render() {
    const matches = entries.filter((entry) => (!category.value || entry.category === category.value) &&
      normalize(entry.title).includes(normalize(query.value)));
    summary.textContent = matches.length ? format(matches.length) + " نتيجة" : "لا توجد نتائج مطابقة.";
    rows(list, matches, (entry) => [make("bdi", entry.title), make("span", entry.category)]);
  }
  query.addEventListener("input", render);
  category.addEventListener("change", render);
  render();
}

function flashcards() {
  host.innerHTML = '<p class="demo-summary" aria-live="polite"></p><div class="demo-card"><h3></h3><p aria-live="polite" hidden></p></div><div class="project-actions"><button class="primary" data-flip>أظهر الإجابة</button><button class="demo-button" data-next>البطاقة التالية</button></div>';
  const cards = [
    ["كيف تنتقي صفوف SQL قبل التجميع؟", "أضف شرط WHERE قبل GROUP BY."],
    ["كيف تربط تسمية بحقل HTML؟", "ضع نص التسمية في label واربط for بمعرّف الحقل."],
    ["أي حاوية في Python تزيل التكرار؟", "تخزّن المجموعة set كل قيمة مميزة مرةً واحدة."]
  ];
  const summary = host.querySelector(".demo-summary");
  const question = host.querySelector("h3");
  const answer = host.querySelector(".demo-card p");
  const flip = host.querySelector("[data-flip]");
  let index = 0;
  function render() {
    summary.textContent = "البطاقة " + format(index + 1) + " من " + format(cards.length);
    [question.textContent, answer.textContent] = cards[index];
    answer.hidden = true;
    flip.textContent = "أظهر الإجابة";
  }
  host.querySelector("[data-next]").addEventListener("click", () => { index = (index + 1) % cards.length; render(); });
  flip.addEventListener("click", () => {
    answer.hidden = !answer.hidden;
    flip.textContent = answer.hidden ? "أظهر الإجابة" : "أخفِ الإجابة";
  });
  render();
}

const projects = [
  { title: "قائمة مهام", skill: "تغيير حالة عناصر القائمة وتحديث العداد فورًا.", challenge: "أضف مهمة، وأكملها، ثم احذف مهمة مختلفة. راقب العدد بعد كل خطوة.", mount: tasks },
  { title: "ميزانية يومية", skill: "التحقق من الأعداد وتجميع الدخل والمصروفات.", challenge: "أضف مصروفًا قدره 12 ودخلًا قدره 7. إذا بدأت بالرصيد 75 فالناتج 70.", mount: budget },
  { title: "فهرس كتب", skill: "الجمع بين البحث النصي وتصفية التصنيف وعرض حالة النتائج الفارغة.", challenge: "اختر «تصميم» وابحث عن CSS. جرّب بعدها كلمة غير موجودة، ثم امسح الحقل.", mount: books },
  { title: "بطاقات مراجعة", skill: "عرض عنصر من مجموعة وتبديل حالة الإجابة عند التنقّل.", challenge: "حاول الإجابة قبل كشف كل بطاقة. انتقل للأمام بعد البطاقة الثالثة وتحقّق من العودة للأولى.", mount: flashcards }
];

function show(project) {
  document.getElementById("demo-title").textContent = project.title;
  document.getElementById("project-skill").textContent = project.skill;
  document.getElementById("project-challenge").textContent = project.challenge;
  for (const button of tabs.children) button.setAttribute("aria-pressed", String(button.textContent === project.title));
  project.mount();
}

tabs.replaceChildren(...projects.map((project) => {
  const button = make("button", project.title);
  button.type = "button";
  button.addEventListener("click", () => show(project));
  return button;
}));
show(projects[0]);
