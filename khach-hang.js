/* ================================================================
   DỮ LIỆU KHÁCH HÀNG TIÊU BIỂU
   Chỉ sửa file này. Không cần sửa giao diện.

   LƯU Ý: ai xem website cũng có thể mở được file này.
   Chỉ nhập tên, logo, số liệu khi khách hàng ĐÃ ĐỒNG Ý công khai.

   hienThi:    true = hiện hồ sơ, false = ẩn hồ sơ
   congKhai:   "chua-xin"      chưa xin phép  -> website chỉ hiện khung trống
               "da-dong-y"     được đăng đầy đủ
               "an-danh"       được đăng câu chuyện, KHÔNG hiện tên, logo, hình ảnh
               "khong-dong-y"  không hiện hồ sơ
   nhom:       chọn 1 hoặc nhiều trong: "ban-le", "thoi-trang", "fnb",
               "tmdt", "da-kenh", "khac"
   logo:       đường dẫn ảnh, ví dụ "images/khach/ten-logo.png"
   hinhAnh:    ví dụ [ {anh: "images/khach/anh1.jpg", moTa: "Mô tả ảnh"} ]

   THÊM KHÁCH MỚI: chép nguyên một khối { ... }, dán xuống cuối danh sách
   (trước dấu ] ), nhớ có dấu phẩy giữa hai khối.
   ================================================================ */
window.KHACH_HANG = [

  /* ---------- Hồ sơ 1 ---------- */
  {
    hienThi: true,
    congKhai: "chua-xin",
    nhom: ["ban-le"],
    tenDoanhNghiep: "",
    logo: "",
    linhVuc: "",
    moHinh: "",
    quyMo: "",
    baiToan: "",
    giaiPhap: "",
    phamVi: "",
    ketQua: "",
    vaiTro: "",
    hinhAnh: []
  },
  /* ---------- Hồ sơ 2 ---------- */
  {
    hienThi: true,
    congKhai: "chua-xin",
    nhom: ["thoi-trang"],
    tenDoanhNghiep: "",
    logo: "",
    linhVuc: "",
    moHinh: "",
    quyMo: "",
    baiToan: "",
    giaiPhap: "",
    phamVi: "",
    ketQua: "",
    vaiTro: "",
    hinhAnh: []
  },
  /* ---------- Hồ sơ 3 ---------- */
  {
    hienThi: true,
    congKhai: "chua-xin",
    nhom: ["fnb"],
    tenDoanhNghiep: "",
    logo: "",
    linhVuc: "",
    moHinh: "",
    quyMo: "",
    baiToan: "",
    giaiPhap: "",
    phamVi: "",
    ketQua: "",
    vaiTro: "",
    hinhAnh: []
  },
  /* ---------- Hồ sơ 4 ---------- */
  {
    hienThi: true,
    congKhai: "chua-xin",
    nhom: ["tmdt"],
    tenDoanhNghiep: "",
    logo: "",
    linhVuc: "",
    moHinh: "",
    quyMo: "",
    baiToan: "",
    giaiPhap: "",
    phamVi: "",
    ketQua: "",
    vaiTro: "",
    hinhAnh: []
  },
  /* ---------- Hồ sơ 5 ---------- */
  {
    hienThi: true,
    congKhai: "chua-xin",
    nhom: ["da-kenh"],
    tenDoanhNghiep: "",
    logo: "",
    linhVuc: "",
    moHinh: "",
    quyMo: "",
    baiToan: "",
    giaiPhap: "",
    phamVi: "",
    ketQua: "",
    vaiTro: "",
    hinhAnh: []
  },
  /* ---------- Hồ sơ 6 ---------- */
  {
    hienThi: true,
    congKhai: "chua-xin",
    nhom: ["khac"],
    tenDoanhNghiep: "",
    logo: "",
    linhVuc: "",
    moHinh: "",
    quyMo: "",
    baiToan: "",
    giaiPhap: "",
    phamVi: "",
    ketQua: "",
    vaiTro: "",
    hinhAnh: []
  }
];
