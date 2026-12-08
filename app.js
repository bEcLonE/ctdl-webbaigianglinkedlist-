"use strict";

const groups = [
  ["Nền tảng", ["khai-niem", "phan-loai"]],
  ["Danh sách liên kết đơn", ["duyet", "them-dau", "them-cuoi", "them-giua"]],
  ["Tìm kiếm", ["tim-khoa", "tim-truoc"]],
  ["Xóa phần tử", ["xoa-dau", "xoa-cuoi", "xoa-khoa", "xoa-het"]],
  ["Sắp xếp và kích thước", ["sap-xep", "kich-thuoc"]],
  ["Tra cứu", ["khung-code"]]
];
const overview = {
  "khai-niem": "Khái niệm danh sách",
  "phan-loai": "Phân loại danh sách",
  "khung-code": "Khung code C++"
};
const order = groups.flatMap(([, ids]) => ids);
const titleOf = id => overview[id] ?? lessons[id].title;
const links = document.getElementById("navigation");
const main = document.getElementById("lesson");
const sidebar = document.getElementById("sidebar");
const menu = document.getElementById("menu-toggle");

links.innerHTML = groups.map(([name, ids]) => (
  '<section class="nav-group"><h2 class="nav-heading">' + name + '</h2>' +
  ids.map(id => '<a class="nav-link" href="#' + id + '">' + titleOf(id) + '</a>').join("") +
  '</section>'
)).join("");

const concepts = '<section class="hero">' +
  '<div><p class="kicker">Danh sách · C++</p><h1>Danh sách<br>liên kết đơn</h1>' +
  '<p>Khái niệm, phân loại và 12 thao tác. Theo dõi con trỏ qua từng bước rồi đối chiếu với code C++.</p></div>' +
  '<div class="visual" role="img" aria-label="pHead trỏ đến 4, rồi tới 15 và 7. pTail trỏ đến 7. Con trỏ kế tiếp của 7 là NULL.">' +
  '<span class="visual-node"><small>_pHead</small>4<b>●</b></span><span class="visual-line">→</span>' +
  '<span class="visual-node">15<b>●</b></span><span class="visual-line">→</span>' +
  '<span class="visual-node"><small>_pTail</small>7<b>●</b></span><span class="visual-line">→</span>' +
  '<span class="visual-null">NULL</span></div></section>' +
  '<section class="panel"><h2>Khái niệm danh sách</h2><div class="grid">' +
  '<article><h3>Danh sách</h3><p>Một dãy hữu hạn các phần tử cùng kiểu, được sắp theo thứ tự vị trí. Ví dụ <code>(4, 15, 7)</code>.</p></article>' +
  '<article><h3>Chiều dài</h3><p>Số phần tử hiện có trong danh sách. Danh sách <code>(4, 15, 7)</code> có chiều dài 3.</p></article>' +
  '<article><h3>Danh sách rỗng</h3><p>Danh sách không có phần tử nào, ký hiệu <code>()</code>, có chiều dài 0.</p></article>' +
  '</div></section>';
const classification = '<div class="page-intro"><p class="kicker">Nền tảng</p><h1>Phân loại danh sách</h1>' +
  '<p class="lead">Phân biệt theo cách lưu các phần tử và cách chuyển từ phần tử này sang phần tử kế tiếp.</p></div>' +
  '<section class="panel"><h2>Cách tổ chức danh sách</h2><div class="table-wrap"><table><thead><tr>' +
  '<th scope="col">Loại</th><th scope="col">Cách lưu trữ</th><th scope="col">Ví dụ</th></tr></thead><tbody>' +
  '<tr><th scope="row">Danh sách đặc</th><td>Các phần tử nằm liền nhau trong một mảng. Có thể truy cập theo chỉ số.</td><td><code>A[0], A[1], A[2]</code></td></tr>' +
  '<tr><th scope="row">Danh sách liên kết đơn</th><td>Mỗi node chứa dữ liệu và một con trỏ đến node kế tiếp.</td><td><code>4 → 15 → 7 → NULL</code></td></tr>' +
  '<tr><th scope="row">Danh sách liên kết đôi</th><td>Mỗi node có liên kết đến node trước và node sau.</td><td><code>4 ⇄ 15 ⇄ 7</code></td></tr>' +
  '</tbody></table></div><p class="note">Phần thực hành bắt đầu với thao tác duyệt trên danh sách liên kết đơn.</p></section>' +
  '<section class="panel"><h2>Cách đọc sơ đồ liên kết đơn</h2><div class="grid">' +
  '<article><h3>Node</h3><p><code>_data</code> chứa giá trị. <code>_pNext</code> trỏ tới node kế tiếp hoặc <code>NULL</code> ở node cuối.</p></article>' +
  '<article><h3>Hai đầu danh sách</h3><p><code>_pHead</code> trỏ tới node đầu. <code>_pTail</code> trỏ tới node cuối. Danh sách rỗng có cả hai bằng <code>NULL</code>.</p></article>' +
  '<article><h3>Số phần tử</h3><p><code>_iSize</code> được cập nhật khi thêm hoặc xóa node.</p></article></div>' +
  '<p class="source">Giáo trình Cấu trúc dữ liệu, mục 3.4.1, trang 60–63.</p></section>';

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[character]);
}

function highlight(line) {
  const tokens = /\/\/.*$|"(?:[^"\\]|\\.)*"|\b(?:template|class|void|int|private|public|friend|new|delete|return|if|else|while|for|throw|using)\b|\b(?:NULL|DataType|Node|LinkedList)\b|\b\d+\b/g;
  let last = 0;
  let html = "";
  for (const hit of line.matchAll(tokens)) {
    const value = hit[0];
    const style = value.startsWith("//") ? "comment" : value.startsWith('"') ? "string" :
      /^\d/.test(value) ? "num" : /^(NULL|DataType|Node|LinkedList)$/.test(value) ? "type" : "token";
    html += escapeHTML(line.slice(last, hit.index)) + '<span class="' + style + '">' + escapeHTML(value) + "</span>";
    last = hit.index + value.length;
  }
  return html + escapeHTML(line.slice(last));
}

function renderCode(cpp) {
  return cpp.split("\n").map((line, i) => (
    '<span class="code-line"><b aria-hidden="true">' + (i + 1) + "</b>" + highlight(line) + "</span>"
  )).join("");
}

function codePanel(cpp, label, original) {
  return '<section class="panel code-panel"><div class="code-bar"><h2>' + label +
    '</h2><div class="code-actions">' +
    (original ? '<button type="button" id="code-version" class="action" aria-pressed="false">Xem bản in</button>' : '') +
    '<button type="button" id="copy" class="action">Sao chép code</button></div></div>' +
    '<pre tabindex="0"><code>' + renderCode(cpp) + '</code></pre></section>';
}

function lessonPage(lesson, group) {
  return '<div class="page-intro"><p class="kicker">' + group + '</p><h1>' + lesson.title +
    '</h1><p class="lead">' + lesson.intro + '</p></div>' +
    '<section class="panel theory"><h2>Lý thuyết</h2><ol>' + lesson.steps.map(step => '<li>' + step + '</li>').join("") +
    '</ol>' + (lesson.note ? '<p class="note">' + lesson.note + '</p>' : '') + '</section>' +
    '<section class="panel"><h2>GIF minh họa</h2><div class="demo-body">' +
    '<img id="demo" width="900" height="232"></div><div class="demo-tools">' +
    '<button type="button" id="play" class="action primary">Phát GIF</button>' +
    '<button type="button" id="back-step" class="action">Bước trước</button>' +
    '<button type="button" id="next-step" class="action">Bước sau</button>' +
    '<span class="frame-status" id="frame-status" aria-live="polite"></span></div></section>' +
    codePanel(lesson.cpp, "Code C++ · " + lesson.method, lesson.original) +
    '<p class="source">Giáo trình Cấu trúc dữ liệu, ' + lesson.pages + '.</p>';
}

function setupDemo(id, lesson) {
  const demo = document.getElementById("demo");
  const play = document.getElementById("play");
  const prev = document.getElementById("back-step");
  const next = document.getElementById("next-step");
  const status = document.getElementById("frame-status");
  let step = 0;
  let playing = false;
  const media = path => typeof embeddedMedia === "undefined" ? path : embeddedMedia[path];
  function refresh() {
    demo.src = media(playing ? 'gif/' + id + '.gif' : 'gif/' + id + '-' + step + '.png');
    demo.alt = playing ? "GIF minh họa " + lesson.title.toLowerCase() : lesson.frames[step][0];
    play.textContent = playing ? "Về bước đang xem" : "Phát GIF";
    status.textContent = playing ? "Đang phát GIF" : "Bước " + (step + 1) + "/" + lesson.frames.length;
    prev.disabled = !playing && step === 0;
    next.disabled = !playing && step === lesson.frames.length - 1;
  }
  play.addEventListener("click", () => { playing = !playing; refresh(); });
  prev.addEventListener("click", () => { playing = false; step = Math.max(0, step - 1); refresh(); });
  next.addEventListener("click", () => { playing = false; step = Math.min(lesson.frames.length - 1, step + 1); refresh(); });
  refresh();
}

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  sidebar.classList.toggle("open", open);
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", event => { if (event.key === "Escape") setMenu(false); });

function render(moveFocus = false) {
  const key = location.hash.slice(1);
  const id = order.includes(key) ? key : order[0];
  const index = order.indexOf(id);
  const lesson = lessons[id];
  const group = groups.find(([, ids]) => ids.includes(id))[0];
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.hash === "#" + id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (id === "khai-niem") main.innerHTML = concepts;
  else if (id === "phan-loai") main.innerHTML = classification;
  else if (id === "khung-code") main.innerHTML =
    '<div class="page-intro"><p class="kicker">Tra cứu</p><h1>Khung code C++</h1>' +
    '<p class="lead">Dùng lớp mẫu <code>Node&lt;DataType&gt;</code> và <code>LinkedList&lt;DataType&gt;</code> để ghép các hàm trong bài. Constructor và destructor nối các thao tác với vòng đời của danh sách.</p></div>' +
    codePanel(cppBase, "Node và LinkedList") +
    '<p class="source">Giáo trình Cấu trúc dữ liệu, trang 61–64. Khung gộp chỉ gồm các hàm trong bài. Hai hàm khởi tạo và hủy được bổ sung theo thuộc tính và khai báo của lớp.</p>';
  else main.innerHTML = lessonPage(lesson, group);

  const previous = order[index - 1];
  const next = order[index + 1];
  main.insertAdjacentHTML("beforeend", '<nav class="section-nav" aria-label="Chuyển bài"><div>' +
    (previous ? '<a href="#' + previous + '">Trước · ' + titleOf(previous) + '</a>' : '') +
    '</div><div>' + (next ? '<a class="primary" href="#' + next + '">Tiếp · ' + titleOf(next) + '</a>' : '') + '</div></nav>');
  if (lesson) setupDemo(id, lesson);
  const copy = document.getElementById("copy");
  const version = document.getElementById("code-version");
  let content = lesson?.cpp ?? cppBase;
  version?.addEventListener("click", () => {
    const showOriginal = version.getAttribute("aria-pressed") === "false";
    version.setAttribute("aria-pressed", String(showOriginal));
    version.textContent = showOriginal ? "Về bản chạy được" : "Xem bản in";
    content = showOriginal ? lesson.original : lesson.cpp;
    main.querySelector("pre code").innerHTML = renderCode(content);
    copy.textContent = "Sao chép code";
  });
  copy?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(content);
      copy.textContent = "Đã sao chép";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(main.querySelector("pre code"));
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = "Đã chọn code";
    }
  });
  document.title = titleOf(id) + " · Bài giảng C++";
  setMenu(false);
  if (moveFocus) {
    window.scrollTo(0, 0);
    main.focus({preventScroll:true});
  }
}
window.addEventListener("hashchange", () => render(true));
links.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (link?.getAttribute("aria-current") === "page") setMenu(false);
});
render();
