"use strict";

const groups = [
  ["Nền tảng", ["khai-niem", "phan-loai"]],
  ["Danh sách liên kết đơn", ["duyet", "them-dau", "them-cuoi", "them-giua"]],
  ["Tìm kiếm", ["tim-khoa", "tim-truoc"]],
  ["Xóa phần tử", ["xoa-dau", "xoa-cuoi", "xoa-khoa", "xoa-het"]],
  ["Sắp xếp và kích thước", ["sap-xep", "kich-thuoc"]],
  ["Tra cứu", ["khung-code", "bai-tap-kien-hang"]]
];
const overview = {
  "khai-niem": "Khái niệm danh sách",
  "phan-loai": "Phân loại danh sách",
  "khung-code": "Khung code C++",
  "bai-tap-kien-hang": "Bài tập kiện hàng"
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
  '<article><h3>Danh sách</h3><p>Một dãy hữu hạn các phần tử cùng kiểu, được sắp theo thứ tự tuyến tính theo vị trí. Ví dụ <code>(4, 15, 7)</code>.</p></article>' +
  '<article><h3>Chiều dài</h3><p>Số phần tử hiện có trong danh sách. Danh sách <code>(4, 15, 7)</code> có chiều dài 3.</p></article>' +
  '<article><h3>Danh sách rỗng</h3><p>Danh sách không có phần tử nào, ký hiệu <code>()</code>, có chiều dài 0.</p></article>' +
  '</div></section>';
const nodeExample = `class Node {
private:
    int _data;
    Node* _pNext;

public:
    Node(int data) : _data(data), _pNext(nullptr) {}
};

Node* pNew = new Node(4);`;
const classification = '<div class="page-intro"><p class="kicker">Nền tảng</p><h1>Phân loại danh sách</h1>' +
  '<p class="lead">Phân biệt theo cách lưu các phần tử và cách chuyển từ phần tử này sang phần tử kế tiếp.</p></div>' +
  '<section class="panel"><h2>Cách tổ chức danh sách</h2><div class="table-wrap"><table><thead><tr>' +
  '<th scope="col">Loại</th><th scope="col">Cách lưu trữ</th><th scope="col">Ví dụ</th></tr></thead><tbody>' +
  '<tr><th scope="row">Danh sách đặc</th><td>Các phần tử nằm liền nhau trong một mảng. Có thể truy cập theo chỉ số.</td><td><code>A[0], A[1], A[2]</code></td></tr>' +
  '<tr><th scope="row">Danh sách liên kết đơn</th><td>Mỗi node chứa dữ liệu và một con trỏ đến node kế tiếp.</td><td><code>4 → 15 → 7 → NULL</code></td></tr>' +
  '<tr><th scope="row">Danh sách liên kết đôi</th><td>Mỗi node có liên kết đến node trước và node sau.</td><td><code>4 ⇄ 15 ⇄ 7</code></td></tr>' +
  '</tbody></table></div></section>' +
  '<section class="panel"><h2>Cách đọc sơ đồ liên kết đơn</h2><div class="grid">' +
  '<article><h3>Node</h3><p><code>_data</code> chứa giá trị. <code>_pNext</code> trỏ tới node kế tiếp hoặc <code>NULL</code> ở node cuối.</p></article>' +
  '<article><h3>Hai đầu danh sách</h3><p><code>_pHead</code> trỏ tới node đầu. <code>_pTail</code> trỏ tới node cuối. Danh sách rỗng có cả hai bằng <code>NULL</code>.</p></article>' +
  '<article><h3>Số phần tử</h3><p><code>_iSize</code> thuộc danh sách và được cập nhật khi thêm hoặc xóa node.</p></article></div>' +
  '<p class="source">Giáo trình Cấu trúc dữ liệu, mục 3.4.1, trang 60–63.</p></section>' +
  codePanel(nodeExample, "Code C++ · Một node");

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
    '<button type="button" class="action copy-code">Sao chép code</button></div></div>' +
    '<pre tabindex="0"><code>' + renderCode(cpp) + '</code></pre></section>';
}

const helperLessons = {
  "them-giua": ["them-dau"],
  "xoa-cuoi": ["tim-truoc"],
  "xoa-khoa": ["xoa-dau"],
  "xoa-het": ["xoa-dau"]
};

function codeForLesson(id, showOriginal = false) {
  const helpers = (helperLessons[id] ?? []).map(helperId =>
    '// Hàm hỗ trợ ' + lessons[helperId].method + '\n' + lessons[helperId].cpp
  );
  const lesson = lessons[id];
  const primary = showOriginal ? lesson.original : lesson.cpp;
  return [...helpers, '// Thao tác ' + lesson.method + '\n' + primary].join('\n\n');
}

function lessonPage(lesson, group, id) {
  return '<div class="page-intro"><p class="kicker">' + group + '</p><h1>' + lesson.title +
    '</h1><p class="lead">' + lesson.intro + '</p></div>' +
    '<section class="panel theory"><h2>Lý thuyết</h2><ol>' + lesson.steps.map(step => '<li>' + step + '</li>').join("") +
    '</ol>' + (lesson.note ? '<p class="note">' + lesson.note + '</p>' : '') + '</section>' +
    '<section class="panel"><h2>Minh họa từng bước</h2><div id="demo" class="demo-body" aria-live="polite"></div><div class="demo-tools">' +
    '<button type="button" id="play" class="action primary">Phát tự động</button>' +
    '<button type="button" id="back-step" class="action">Bước trước</button>' +
    '<button type="button" id="next-step" class="action">Bước sau</button>' +
    '<span class="frame-status" id="frame-status" aria-live="polite"></span></div></section>' +
    codePanel(codeForLesson(id), "Code C++ · " + lesson.method, lesson.original) +
    '<p class="source">Giáo trình Cấu trúc dữ liệu, ' + lesson.pages + '.</p>';
}

let demoTimer = null;

function renderDemoFrame(frame) {
  const [description, values, pointers, result, detail = {}] = frame;
  const head = detail.head ?? 0;
  const tail = detail.tail ?? values.length - 1;
  const detachedIndex = detail.skip ?? (head > 0 ? 0 : undefined);
  const listed = values.map((value, index) => ({ value, index }))
    .filter(node => node.index >= head && node.index !== detachedIndex);
  const nodeHTML = ({ value, index }) => {
    const labels = [index === head && '_pHead', index === tail && '_pTail']
      .filter(Boolean).map(label => '<span>' + label + '</span>').join('');
    const markers = Object.entries(pointers).filter(([, position]) => position === index)
      .map(([label]) => '<span>' + escapeHTML(label) + '</span>').join('');
    return '<div class="diagram-node-wrap"><div class="diagram-labels">' + labels + '</div>' +
      '<div class="diagram-node"><strong>' + escapeHTML(value) + '</strong><span>→</span></div>' +
      '<div class="diagram-labels marker">' + markers + '</div></div>';
  };
  const nullMarkers = Object.entries(pointers).filter(([, position]) => position >= values.length)
    .map(([label]) => '<small>' + escapeHTML(label) + '</small>').join('');
  const chain = listed.length
    ? listed.map(nodeHTML).join('<span class="diagram-arrow">→</span>') +
      '<div class="diagram-null">NULL' + nullMarkers + '</div>'
    : '<span class="diagram-null">_pHead = NULL &nbsp; _pTail = NULL</span>';
  let detached = '';
  if (detail.extra) {
    const [value, , target] = detail.extra;
    const link = target === undefined ? '_pNext = NULL' : 'pAdd->_pNext → ' + values[target];
    const incoming = detail.toExtra === undefined ? '' : '_pTail->_pNext → pAdd';
    detached = '<div class="diagram-detached"><span>pAdd</span>' + nodeHTML({ value, index: -1 }) +
      '<span>' + escapeHTML(incoming || link) + '</span></div>';
  } else if (detachedIndex !== undefined) {
    detached = '<div class="diagram-detached removing"><span>Node chuẩn bị xóa</span>' +
      nodeHTML({ value: values[detachedIndex], index: detachedIndex }) +
      '<span>' + (detail.skip === undefined ? '_pHead đã chuyển sang node kế tiếp' :
        'Node trước đã nối sang ' + escapeHTML(values[detachedIndex + 1])) + '</span></div>';
  }
  return '<p class="diagram-step">' + escapeHTML(description) + '</p>' +
    '<div class="diagram-scroll"><div class="diagram-chain">' + chain + '</div></div>' +
    detached + '<p class="diagram-result">' + escapeHTML(result) + '</p>';
}

function setupDemo(id, lesson) {
  const demo = document.getElementById("demo");
  const play = document.getElementById("play");
  const prev = document.getElementById("back-step");
  const next = document.getElementById("next-step");
  const status = document.getElementById("frame-status");
  let step = 0;
  function refresh() {
    demo.innerHTML = renderDemoFrame(lesson.frames[step]);
    play.textContent = demoTimer ? "Tạm dừng" : "Phát tự động";
    status.textContent = "Bước " + (step + 1) + "/" + lesson.frames.length;
    prev.disabled = step === 0;
    next.disabled = step === lesson.frames.length - 1;
  }
  function pause() {
    clearInterval(demoTimer);
    demoTimer = null;
  }
  play.addEventListener("click", () => {
    if (demoTimer) { pause(); refresh(); return; }
    if (step === lesson.frames.length - 1) step = 0;
    demoTimer = setInterval(() => {
      step++;
      if (step === lesson.frames.length - 1) pause();
      refresh();
    }, 1600);
    refresh();
  });
  prev.addEventListener("click", () => { pause(); step = Math.max(0, step - 1); refresh(); });
  next.addEventListener("click", () => { pause(); step = Math.min(lesson.frames.length - 1, step + 1); refresh(); });
  refresh();
}

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  sidebar.classList.toggle("open", open);
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", event => { if (event.key === "Escape") setMenu(false); });

function render(moveFocus = false) {
  clearInterval(demoTimer);
  demoTimer = null;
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
  else if (id === "bai-tap-kien-hang") main.innerHTML =
    '<div class="page-intro"><p class="kicker">Vận dụng · Câu 3</p><h1>Bài tập kiện hàng</h1>' +
    '<p class="lead">Đề thi kết thúc học phần Cấu trúc dữ liệu, học kỳ 1 năm học 2025–2026.</p></div>' +
    '<section class="panel"><h2>Đề bài</h2>' +
    '<p>Một công ty vận chuyển quản lý kiện hàng bằng danh sách liên kết đơn. Lớp <code>Date</code> lưu ngày, tháng, năm. Mỗi <code>KienHang</code> lưu mã kiện, tên khách gửi, khối lượng, ngày gửi và con trỏ <code>pNext</code>. Lớp <code>KhoVanChuyen</code> giữ <code>pHead</code> và <code>pTail</code>.</p>' +
    '<p>Danh sách được sắp tăng dần theo <code>sMaKien</code>, với <code>pHead</code> trỏ đến kiện đầu tiên.</p></section>' +
    codePanel(examSections.setup, "Khung lớp cho lời giải") +
    '<section class="panel"><h2>Câu a · 1,5 điểm</h2>' +
    '<p>Hãy viết hàm thêm một kiện hàng mới vào danh sách sao cho vẫn đảm bảo thứ tự tăng dần theo <code>sMaKien</code>. Hàm được mô tả như sau.</p>' +
    '<p><code>KienHang* KhoVanChuyen::ThemKienHang(KienHang k)</code></p>' +
    '<p>Ghi chú. Tham số <code>k</code> là kiện hàng cần thêm. Kết quả trả về của hàm là con trỏ đến kiện hàng vừa được thêm.</p>' +
    '<h3>Giải thích thuật toán</h3>' +
    '<p>Hàm tạo một nút mới <code>pAdd</code> từ kiện hàng <code>k</code>, rồi tìm vị trí chèn.</p><ul>' +
    '<li>Nếu danh sách rỗng hoặc mã của <code>pAdd</code> nhỏ hơn mã ở <code>pHead</code>, chèn vào đầu.</li>' +
    '<li>Nếu không, <code>pWalker</code> đi đến nút cuối cùng có mã nhỏ hơn hoặc bằng mã mới, rồi chèn <code>pAdd</code> sau nút đó. Vì dùng <code>&lt;=</code>, kiện có mã trùng sẽ được đặt sau các kiện trùng mã đã có.</li>' +
    '<li>Nếu nút mới nằm cuối danh sách, cập nhật <code>pTail</code>. Hàm trả về con trỏ đến nút vừa thêm.</li>' +
    '</ul><p><strong>Độ phức tạp</strong> <code>O(m)</code>, với <code>m</code> là số kiện trong danh sách.</p></section>' +
    codePanel(examSections.a, "Code câu a · ThemKienHang") +
    '<section class="panel"><h2>Câu b · 1 điểm</h2>' +
    '<p>Một kiện hàng được xem là quá tải nếu khối lượng của nó lớn hơn một ngưỡng cho trước. Hãy viết hàm liệt kê toàn bộ kiện hàng quá tải theo mẫu.</p>' +
    '<p><code>void KhoVanChuyen::LietKeQuaTai(int iNguongKhoiLuong)</code></p>' +
    '<p>Ghi chú. <code>iNguongKhoiLuong</code> là giới hạn khối lượng.</p>' +
    '<h3>Giải thích thuật toán</h3>' +
    '<p><code>pWalker</code> duyệt lần lượt từ <code>pHead</code> đến hết danh sách. Với mỗi kiện có <code>iKhoiLuong &gt; iNguongKhoiLuong</code>, hàm in mã kiện, tên khách, khối lượng và ngày gửi. Kiện có khối lượng bằng ngưỡng sẽ không được in.</p>' +
    '<p><strong>Độ phức tạp</strong> <code>O(m)</code>. Hàm không thay đổi danh sách.</p></section>' +
    codePanel(examSections.b, "Code câu b · LietKeQuaTai") +
    '<section class="panel"><h2>Câu c · 1,5 điểm</h2>' +
    '<p>Khi xuất kho người ta ưu tiên kiện hàng gửi sớm nhất. Hãy viết hàm lấy ra <code>n</code> kiện hàng có ngày gửi sớm nhất, theo đúng thứ tự FIFO theo ngày gửi.</p>' +
    '<p><code>void KhoVanChuyen::XuatKien(int n)</code></p>' +
    '<p>Ghi chú. Sau khi xuất, danh sách phải được cập nhật bằng cách loại bỏ <code>n</code> phần tử đầu tương ứng theo ngày gửi sớm nhất. Trong lời giải, mỗi lần tìm một kiện sớm nhất rồi xóa chính node đó.</p>' +
    '<h3>Giải thích thuật toán</h3><p>Nếu <code>n &lt;= 0</code> hoặc kho rỗng, hàm dừng. Trong mỗi lượt, hàm thực hiện các bước sau.</p><ol>' +
    '<li>Duyệt toàn bộ danh sách để tìm kiện có <code>dNgayGui</code> sớm nhất. Ngày được so sánh bằng giá trị năm × 10000 + tháng × 100 + ngày.</li>' +
    '<li>Lưu <code>Prev_Min</code> là nút đứng trước kiện sớm nhất, để có thể tháo kiện đó khỏi danh sách.</li>' +
    '<li>In thông tin kiện, cập nhật <code>pHead</code> hoặc liên kết của <code>Prev_Min</code>, cập nhật <code>pTail</code> nếu cần, rồi <code>delete Min</code>.</li>' +
    '</ol><p>Vòng lặp dừng sau <code>n</code> lượt hoặc khi kho hết kiện. Nếu nhiều kiện cùng ngày sớm nhất, điều kiện <code>&lt;</code> khiến hàm chọn kiện gặp đầu tiên trong danh sách ở lượt đó.</p>' +
    '<p><strong>Độ phức tạp</strong> <code>O(m × min(n,m))</code>, vì mỗi kiện được xuất đều cần một lượt duyệt để tìm ngày sớm nhất.</p></section>' +
    codePanel(examSections.c, "Code câu c · XuatKien") +
    '<section class="panel"><h2>Chạy thử</h2><p>Dữ liệu mẫu bên dưới kiểm tra danh sách ban đầu, các kiện quá tải, hai kiện gửi sớm nhất và danh sách còn lại.</p></section>' +
    codePanel(examSections.main, "Code chạy thử · main()") +
    '<p class="source">Bài tập vận dụng từ Câu 3 của đề thi kết thúc học phần Cấu trúc dữ liệu, học kỳ 1 năm học 2025–2026.</p>';
  else main.innerHTML = lessonPage(lesson, group, id);

  const previous = order[index - 1];
  const next = order[index + 1];
  main.insertAdjacentHTML("beforeend", '<nav class="section-nav" aria-label="Chuyển bài"><div>' +
    (previous ? '<a href="#' + previous + '">← Trước ' + titleOf(previous) + '</a>' : '') +
    '</div><div>' + (next ? '<a class="primary" href="#' + next + '">Tiếp ' + titleOf(next) + ' →</a>' : '') + '</div></nav>');
  if (lesson) setupDemo(id, lesson);
  const panels = [...main.querySelectorAll(".code-panel")];
  const copyButtons = panels.map(panel => panel.querySelector(".copy-code"));
  const version = document.getElementById("code-version");
  const contents = id === "bai-tap-kien-hang" ? Object.values(examSections) :
    [id === "phan-loai" ? nodeExample : lesson ? codeForLesson(id) : cppBase];
  version?.addEventListener("click", () => {
    const showOriginal = version.getAttribute("aria-pressed") === "false";
    version.setAttribute("aria-pressed", String(showOriginal));
    version.textContent = showOriginal ? "Về bản chạy được" : "Xem bản in";
    contents[0] = codeForLesson(id, showOriginal);
    panels[0].querySelector("pre code").innerHTML = renderCode(contents[0]);
    copyButtons[0].textContent = "Sao chép code";
  });
  copyButtons.forEach((copy, index) => copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(contents[index]);
      copy.textContent = "Đã sao chép";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(panels[index].querySelector("pre code"));
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = "Đã chọn code";
    }
  }));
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
