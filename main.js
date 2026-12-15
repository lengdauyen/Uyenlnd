/* GIAO DIỆN TƯƠNG TÁC. Nội dung nằm ở thư mục data/. Thường không cần sửa file này. */
const { POSTS, NEEDS } = window.NOI_DUNG;

const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

// Menu điện thoại
const menu = $("menu"), menuBtn = $("menuBtn");
const setMenu = open => { menu.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); menuBtn.textContent = open ? "Đóng" : "Menu"; };
menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));
menu.addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
document.addEventListener("click", e => { if (!e.target.closest("header")) setMenu(false); });

// Đánh dấu mục đang xem
const links = [...menu.querySelectorAll("a")];
const spy = () => {
  let cur = "trang-chu";
  document.querySelectorAll("main section").forEach(s => { if (s.getBoundingClientRect().top < 140) cur = s.id; });
  links.forEach(a => a.setAttribute("aria-current", a.hash === "#" + cur));
};
addEventListener("scroll", spy, {passive:true}); spy();

// Tab thành tựu
["t1","t2"].forEach(id => $(id).onclick = () => ["t1","t2"].forEach(t => {
  $(t).setAttribute("aria-selected", t === id);
  $($(t).getAttribute("aria-controls")).hidden = t !== id;
}));

["t1","t2"].forEach((id, i) => $(id).onkeydown = e => {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const other = $(["t2","t1"][i]); other.focus(); other.click();
});

// Khách hàng tiêu biểu (dữ liệu lấy từ data/khach-hang.js)
const GROUPS = {"ban-le":"Bán lẻ","thoi-trang":"Thời trang, mỹ phẩm","fnb":"F&B","tmdt":"Thương mại điện tử","da-kenh":"Kinh doanh đa kênh","khac":"Mô hình khác"};
const STATUS = {"chua-xin":"Chưa xin phép công khai","da-dong-y":"Được phép công khai","an-danh":"Công khai ẩn danh"};
const EMPTY = () => el("span", "todo", "Chờ bổ sung");

// Áp quy tắc công khai trước khi hiển thị
const cases = (window.KHACH_HANG || []).filter(c => c.hienThi !== false && c.congKhai !== "khong-dong-y").map((c, i) => {
  const full = c.congKhai === "da-dong-y", story = full || c.congKhai === "an-danh";
  const pick = k => story ? String(c[k] || "").trim() : "";
  const v = {status: STATUS[c.congKhai] ? c.congKhai : "chua-xin", groups: (c.nhom || []).filter(g => GROUPS[g])};
  ["linhVuc","moHinh","quyMo","baiToan","giaiPhap","phamVi","ketQua","vaiTro"].forEach(k => v[k] = pick(k));
  v.name = (full && c.tenDoanhNghiep) || (c.congKhai === "an-danh" ? "Doanh nghiệp ẩn danh" : "Hồ sơ khách hàng " + (i + 1));
  v.logo = full ? c.logo : "";
  v.images = full ? (c.hinhAnh || []) : [];
  return v;
});

const logoInto = (box, c) => {
  box.className = "logo" + (c.logo ? " has" : "");
  if (!c.logo) return box.replaceChildren("Logo");
  const img = el("img"); img.src = c.logo; img.alt = "Logo " + c.name; box.replaceChildren(img);
};
const tagsInto = (box, c) => box.replaceChildren(...c.groups.map(g => el("span", "", GROUPS[g])));
const block = (title, value, cls) => {
  const d = el("div", cls); d.append(el("h4", "", title), value ? el("p", "", value) : EMPTY()); return d;
};

const openStory = c => {
  $("storyName").textContent = c.name;
  logoInto($("storyLogo"), c); tagsInto($("storyTags"), c);
  const facts = el("dl", "facts");
  [["Lĩnh vực kinh doanh",c.linhVuc],["Mô hình kinh doanh",c.moHinh],["Quy mô hoạt động",c.quyMo],["Trạng thái công khai",STATUS[c.status]]].forEach(([k, v]) => {
    const d = el("div"), dd = el("dd"); dd.append(v || EMPTY()); d.append(el("dt", "", k), dd); facts.append(d);
  });
  const pics = el("div"); pics.append(el("h4", "", "Hình ảnh dự án"));
  if (c.images.length) {
    const g = el("div", "gallery");
    c.images.forEach(p => { const f = el("figure"), img = el("img"); img.src = p.anh; img.alt = p.moTa || "Hình ảnh dự án"; f.append(img, el("figcaption", "", p.moTa)); g.append(f); });
    pics.append(g);
  } else pics.append(EMPTY());
  $("storyBody").replaceChildren(facts,
    block("Bài toán quản lý ban đầu", c.baiToan), block("Giải pháp Sapo đã tư vấn", c.giaiPhap),
    block("Phạm vi triển khai", c.phamVi), block("Kết quả thực tế", c.ketQua),
    block("Vai trò của tôi trong tư vấn và chốt giải pháp", c.vaiTro, "role-box"), pics);
  $("story").showModal();
  $("story").scrollTop = 0;
};
$("storyClose").onclick = () => $("story").close();
$("story").onclick = e => { if (e.target === $("story")) $("story").close(); };

const showCases = key => {
  const list = cases.filter(c => key === "all" || c.groups.includes(key));
  $("count").textContent = !window.KHACH_HANG ? "Không đọc được file data/khach-hang.js. Thường do thiếu dấu phẩy hoặc dấu ngoặc kép."
    : list.length ? list.length + " hồ sơ" : "Chưa có hồ sơ trong nhóm này.";
  $("clients").replaceChildren(...list.map(c => {
    const card = el("article", "item case"), top = el("div", "top-row"), logo = el("div"), tags = el("div", "tags");
    logoInto(logo, c); tagsInto(tags, c); top.append(logo, el("h3", "", c.name));
    const problem = el("div"); problem.append(el("span", "label", "Bài toán"), c.baiToan ? el("p", "clamp", c.baiToan) : EMPTY());
    const btn = el("button", "open", "Xem chi tiết"); btn.type = "button"; btn.onclick = () => openStory(c);
    card.append(top, tags, problem, btn); return card;
  }));
  [...$("filters").children].forEach(b => b.setAttribute("aria-pressed", b.dataset.key === key));
};
[["all","Tất cả"], ...Object.entries(GROUPS)].forEach(([key, label]) => {
  const b = el("button", "", label); b.type = "button"; b.dataset.key = key; b.onclick = () => showCases(key); $("filters").append(b);
});
showCases("all");

// Bài chia sẻ
POSTS.forEach((p, i) => {
  const card = el("article", "item post");
  const list = el("ul"); list.id = "post" + i; list.hidden = true;
  p.points.forEach(t => list.append(el("li", "", t)));
  const btn = el("button", "more", "Đọc dàn ý"); btn.type = "button";
  btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", list.id);
  btn.onclick = () => { list.hidden = !list.hidden; btn.setAttribute("aria-expanded", !list.hidden); btn.textContent = list.hidden ? "Đọc dàn ý" : "Thu gọn"; };
  card.append(el("span", "todo", p.topic + " · Bản nháp chờ duyệt"), el("h3", "", p.title), btn, list);
  $("posts").append(card);
});

// Soạn lời nhắn
let need = NEEDS[0];
const compose = () => {
  const n = $("name").value.trim(), b = $("biz").value.trim();
  $("msg").value = "Chào chị Uyên," + (n ? " mình là " + n + "." : "") + "\nMình muốn trao đổi về: " + need.toLowerCase() + "." + (b ? "\nThông tin: " + b + "." : "") + "\nChị phản hồi giúp mình thời gian phù hợp nhé.";
  $("status").textContent = "";
};
NEEDS.forEach(t => {
  const b = el("button", "", t); b.type = "button"; b.setAttribute("aria-pressed", t === need);
  b.onclick = () => { need = t; edited = false; [...$("needs").children].forEach(x => x.setAttribute("aria-pressed", x === b)); compose(); };
  $("needs").append(b);
});
let edited = false;
$("msg").oninput = () => { edited = true; };
$("name").oninput = $("biz").oninput = () => { if (!edited) compose(); };
$("form").onsubmit = e => e.preventDefault();
$("copy").onclick = () => {
  const fail = () => { $("msg").select(); $("status").textContent = "Chưa sao chép tự động được. Lời nhắn đã được bôi đen, bạn chọn Sao chép."; };
  if (!navigator.clipboard) return fail();
  navigator.clipboard.writeText($("msg").value).then(() => $("status").textContent = "Đã sao chép. Hãy dán vào email gửi uyenlnd@sapo.vn.", fail);
};
compose();
