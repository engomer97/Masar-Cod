const courseSelect = document.getElementById("course-select");
const lessonSelect = document.getElementById("lesson-select");
const snippet = document.getElementById("snippet");
const statusLine = document.getElementById("copy-status");
const params = new URLSearchParams(location.search);

courseSelect.replaceChildren(...courses.map((course) => new Option(course.name, course.id)));
const requestedCourse = courses.find((course) => course.id === params.get("course"));
courseSelect.value = (requestedCourse ?? courses[0]).id;

function selectedCourse() {
  return courses.find((course) => course.id === courseSelect.value);
}

function showExample() {
  const course = selectedCourse();
  const index = Number(lessonSelect.value);
  const lesson = course.lessons[index];
  document.getElementById("snippet-title").textContent = course.name + " · " + lesson.title;
  snippet.textContent = lesson.code;
  statusLine.textContent = "";
  const query = new URLSearchParams({ course: course.id, lesson: String(index) });
  document.getElementById("back-to-lesson").href = "index.html?" + query;
  return lesson;
}

function listLessons(index) {
  const course = selectedCourse();
  const order = course.units?.flatMap((unit) => unit.lessons) ?? [...course.lessons.keys()];
  lessonSelect.replaceChildren(...order.map((position) => new Option(course.lessons[position].title, String(position))));
  lessonSelect.value = String(course.lessons[index] ? index : order[0]);
  showExample();
}

courseSelect.addEventListener("change", () => listLessons());
lessonSelect.addEventListener("change", showExample);
listLessons(requestedCourse && params.has("lesson") ? Number(params.get("lesson")) : undefined);

document.getElementById("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(snippet.textContent);
    statusLine.textContent = "نُسخ المثال.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(snippet);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    statusLine.textContent = "حُدّد المثال. اضغط Ctrl+C أو استخدم أمر النسخ.";
  }
});

document.getElementById("download").addEventListener("click", () => {
  const content = new Blob([snippet.textContent + "\n"], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(content);
  const link = document.createElement("a");
  link.href = url;
  const course = selectedCourse();
  const position = Number(lessonSelect.value);
  link.download = course.lessons[position].project?.filename ?? course.id + "-" + (position + 1) + ".txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
