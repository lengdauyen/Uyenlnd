/* ================================================================
   DỮ LIỆU KHÁCH HÀNG TIÊU BIỂU - 3 CASE STUDY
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

   CÁC TRƯỜNG CỦA MỘT HỒ SƠ
   tenDoanhNghiep, vietTat (chữ hiện trên ảnh bìa khi chưa có ảnh), tomTat (1-2 câu trên thẻ)
   linhVuc, loaiHinh, quyMo        thông tin nhanh
   tinhTrang                       nhãn trạng thái nội dung (hiện trong cửa sổ chi tiết)
   ghiChu                          lưu ý hiện đầu cửa sổ chi tiết
   anhBia                          ảnh bìa của thẻ, ví dụ "images/khach/the350f-bia.jpg"
   logo                            ví dụ "images/khach/the350f-logo.png"
   hinhAnh                         [ {anh: "images/khach/anh1.jpg", moTa: "Cửa hàng ... (nguồn: ...)"} ]
   nhanDien                        ghi chú về hình ảnh và nhận diện thương hiệu
   moHinh                          giới thiệu mô hình kinh doanh
   baiToan                         bài toán vận hành
   giaiPhap                        giải pháp Sapo Retail Pro / Omni / Enterprise
   invoice                         giải pháp Sapo Invoice
   giaTri                          giá trị giải pháp hướng đến
   vaiTro                          vai trò của Uyên
   nguon                           [ {ten: "Tên nguồn", url: "https://..."} ]

   QUY TẮC NỘI DUNG
   - Không ghi doanh thu, số cửa hàng, kết quả kinh doanh nếu chưa có dữ liệu xác nhận.
   - Không khẳng định đã triển khai hoặc đạt kết quả nếu chưa được xác nhận.
   - Ảnh: chỉ dùng ảnh từ website hoặc kênh chính thức của thương hiệu, ghi nguồn trong moTa.

   THÊM KHÁCH MỚI: chép nguyên một khối { ... }, dán xuống cuối danh sách
   (trước dấu ] ), nhớ có dấu phẩy giữa hai khối.
   ================================================================ */
window.KHACH_HANG = [

  /* ---------- Case 1: THE 350F ---------- */
  {
    hienThi: true,
    congKhai: "da-dong-y",
    nhom: ["fnb"],
    tenDoanhNghiep: "THE 350F",
    vietTat: "350F",
    tomTat: "Chuỗi cửa hàng bánh “ít ngọt”, bắt đầu từ tiệm bánh online. Bài toán: đơn nhiều kênh, bánh lạnh cần đúng giờ, nhiều chi nhánh.",
    linhVuc: "Bánh ngọt, đồ uống",
    loaiHinh: "Chuỗi cửa hàng bánh",
    quyMo: "Chuỗi nhiều chi nhánh (số lượng cần xác nhận với khách hàng)",
    tinhTrang: "Định hướng tư vấn, chờ xác nhận triển khai",
    ghiChu: "Phần giải pháp và giá trị là định hướng tư vấn của Sapo, chưa phải kết quả triển khai đã được xác nhận. Trang giới thiệu công khai của Sapo ghi The 350F dùng Sapo FNB; vai trò của Uyên chờ xác nhận.",
    anhBia: "",
    logo: "",
    hinhAnh: [],
    nhanDien: "Chờ lấy logo, ảnh cửa hàng và ảnh sản phẩm từ website the350f.com hoặc fanpage chính thức của thương hiệu. Chưa đưa ảnh nào lên khi chưa kiểm tra nguồn.",
    moHinh: "Thương hiệu bánh ngọt “ít ngọt”, chuyên bánh mousse, gelato và trà ủ lạnh, dùng nguyên liệu trái cây và nông sản Việt.\nThương hiệu khởi đầu từ tiệm bánh online, sau đó mở thêm cửa hàng và phát triển thành chuỗi.",
    baiToan: "• Bánh mousse cần bảo quản lạnh và giao đúng giờ.\n• Đơn đến từ nhiều kênh (cửa hàng, online), khó theo dõi, dễ sót hoặc trùng.\n• Thông tin đơn (loại bánh, kích thước, lời nhắn) phải đi xuyên suốt từ tiếp nhận đến giao, nếu không dễ làm sai đơn.\n• Khó kiểm soát tiến độ chuẩn bị và giao nhận.\n• Khó theo dõi tồn kho và doanh thu giữa các chi nhánh.",
    giaiPhap: "Sapo Omni là hướng chính:\n• Gom đơn từ các kênh về một nơi, theo dõi theo trạng thái từ tiếp nhận đến giao.\n• Quản lý tồn kho và báo cáo theo từng chi nhánh trên một hệ thống.\n\nMở rộng: Sapo Retail Pro nếu phần lớn đơn phát sinh tại quầy; Sapo Enterprise (OmniHub) khi chuỗi và số kênh bán tăng lên.",
    invoice: "Sapo Invoice phát hành hóa đơn điện tử từ đơn hàng, hỗ trợ nhiều chi nhánh, gửi hóa đơn cho khách qua email hoặc tin nhắn, lưu trữ hóa đơn 10 năm và kết nối dữ liệu trực tiếp với cơ quan Thuế.",
    giaTri: "• Một luồng đơn thống nhất, hạn chế sót và nhầm đơn.\n• Nhìn rõ tồn kho và doanh thu từng chi nhánh.\n• Quy trình xuất hóa đơn gắn liền với bán hàng, đúng quy định.",
    vaiTro: "Người đồng hành tư vấn giải pháp và phát triển vận hành kinh doanh.",
    nguon: [
      {ten: "Trang khách hàng của Sapo: The 350F", url: "https://www.sapo.vn/khach-hang-sapo-omni/the-350f-dessert-more"},
      {ten: "Vietcetera: The 350F Dessert & More", url: "https://vietcetera.com/vn/co-gi-trong-cong-thuc-thanh-cong-cua-banh-ngot-it-ngot-the-350f-dessert-more"},
      {ten: "Website chính thức the350f.com", url: "https://the350f.com/"},
      {ten: "Fanpage chính thức The 350F", url: "https://www.facebook.com/the350f/"}
    ]
  },

  /* ---------- Case 2: LANE Cì ---------- */
  {
    hienThi: true,
    congKhai: "da-dong-y",
    nhom: ["thoi-trang"],
    tenDoanhNghiep: "LANE Cì",
    vietTat: "LANE Cì",
    tomTat: "Local brand thời trang nữ Việt Nam. Bài toán điển hình của thời trang: tồn kho theo size, màu và nhiều điểm bán.",
    linhVuc: "Thời trang nữ",
    loaiHinh: "Local brand thời trang nữ",
    quyMo: "Chờ bổ sung",
    tinhTrang: "Định hướng tư vấn, chờ xác nhận thông tin",
    ghiChu: "Chưa tìm được website chính thức của thương hiệu, và Facebook không cho đọc tự động. Phần bài toán dưới đây là bài toán điển hình của ngành thời trang, chưa phải dữ liệu đã xác nhận của LANE Cì. Cần bổ sung và đối chiếu với khách hàng trước khi đăng.",
    anhBia: "",
    logo: "",
    hinhAnh: [],
    nhanDien: "Chờ lấy logo, ảnh cửa hàng và ảnh sản phẩm từ fanpage hoặc kênh chính thức của LANE Cì (hoặc do thương hiệu gửi). Các trang bán lại của bên thứ ba không dùng làm nguồn ảnh.",
    moHinh: "Local brand thời trang nữ của Việt Nam, sản phẩm thiên về váy và set phối đồ (theo mô tả trên một kênh bán lại của thương hiệu).\nThông tin về số điểm bán, kênh bán và quy mô chờ khách hàng xác nhận.",
    baiToan: "Bài toán điển hình của thương hiệu thời trang, cần đối chiếu thực tế với LANE Cì:\n• Tồn kho theo từng mẫu, size, màu, dễ lệch giữa các điểm bán.\n• Bán nhiều kênh (cửa hàng, mạng xã hội, sàn) nhưng dữ liệu rời rạc.\n• Chương trình khuyến mãi theo bộ sưu tập, khó áp dụng đồng nhất.\n• Khó nhìn nhanh mẫu bán chạy, mẫu tồn để quyết định nhập thêm.",
    giaiPhap: "Sapo Retail Pro là hướng chính:\n• Quản lý sản phẩm theo phiên bản (size, màu) và tồn kho theo từng điểm bán.\n• Bán tại quầy, khuyến mãi linh hoạt, báo cáo bán hàng.\n\nMở rộng: Sapo Omni khi bán thêm trên sàn, website, mạng xã hội; Sapo Enterprise khi thương hiệu mở rộng thành chuỗi lớn.",
    invoice: "Sapo Invoice phát hành hóa đơn điện tử cho khách có nhu cầu, gửi qua email hoặc tin nhắn, lưu trữ 10 năm và kết nối dữ liệu trực tiếp với cơ quan Thuế.",
    giaTri: "• Nắm tồn kho theo mẫu, size, màu để quyết định nhập hàng.\n• Dữ liệu bán hàng tập trung thay vì rời rạc theo kênh.\n• Chuẩn hóa khuyến mãi và hóa đơn khi thương hiệu mở rộng.",
    vaiTro: "Người đồng hành tư vấn giải pháp và phát triển vận hành kinh doanh.",
    nguon: [
      {ten: "Fanpage LANE Cì (Facebook)", url: "https://www.facebook.com/p/LANE-C%C3%AC-100087856023860/"}
    ]
  },

  /* ---------- Case 3: BÁNH TRÁNG HOÀNG DŨNG ---------- */
  {
    hienThi: true,
    congKhai: "da-dong-y",
    nhom: ["fnb", "ban-le"],
    tenDoanhNghiep: "BÁNH TRÁNG HOÀNG DŨNG",
    vietTat: "HD",
    tomTat: "Chuỗi cửa hàng bánh tráng và đồ ăn vặt, bán sỉ và lẻ. Bài toán: quản lý hàng, kho, nhân viên và báo cáo trên nhiều điểm bán.",
    linhVuc: "Bánh tráng, đồ ăn vặt",
    loaiHinh: "Chuỗi cửa hàng bánh tráng và đồ ăn vặt",
    quyMo: "Chuỗi nhiều điểm bán gồm chi nhánh và đại lý (số lượng cần xác nhận)",
    tinhTrang: "Định hướng tư vấn, chờ xác nhận triển khai",
    ghiChu: "Phần giải pháp và giá trị là định hướng tư vấn của Sapo, chưa phải kết quả triển khai đã được xác nhận. Trang giới thiệu công khai của Sapo ghi khách hàng dùng Sapo POS; vai trò của Uyên chờ xác nhận. Chưa tìm thấy website chính thức của thương hiệu.",
    anhBia: "",
    logo: "",
    hinhAnh: [],
    nhanDien: "Chờ lấy logo, ảnh cửa hàng và ảnh sản phẩm từ fanpage hoặc kênh chính thức của thương hiệu (hoặc do thương hiệu gửi). Chưa đưa ảnh nào lên khi chưa kiểm tra nguồn.",
    moHinh: "Bán sỉ và lẻ các loại bánh tráng và đồ ăn vặt, khách chính là học sinh, sinh viên.\nGia đình chủ thương hiệu vốn có xưởng sản xuất bánh tráng bán buôn.",
    baiToan: "• Quản lý sản phẩm, đơn hàng, nhập xuất kho trên nhiều điểm bán.\n• Quản lý nhân viên và phân quyền thao tác.\n• Theo dõi báo cáo doanh thu theo cửa hàng.\n• Thất thoát hàng hóa khó kiểm soát.",
    giaiPhap: "Sapo Retail Pro là hướng chính:\n• Quản lý hàng hóa, nhập xuất và tồn kho từng điểm bán.\n• Phân quyền nhân viên, báo cáo doanh thu theo cửa hàng.\n\nMở rộng: Sapo Enterprise (TradeNet) khi cần quản lý chuỗi đại lý, chuẩn hóa giá và khuyến mãi toàn chuỗi; Sapo Omni khi bán thêm nhiều kênh online.",
    invoice: "Sapo Invoice phát hành hóa đơn điện tử cho đơn bán sỉ và bán lẻ, hỗ trợ nhiều chi nhánh, lưu trữ 10 năm và kết nối dữ liệu trực tiếp với cơ quan Thuế.",
    giaTri: "• Kiểm soát hàng hóa và tồn kho, hạn chế thất thoát.\n• Phân quyền rõ ràng, nhìn được doanh thu từng điểm bán.\n• Hóa đơn điện tử đúng quy định cho cả bán sỉ và lẻ.",
    vaiTro: "Người đồng hành tư vấn giải pháp và phát triển vận hành kinh doanh.",
    nguon: [
      {ten: "Trang khách hàng của Sapo: Bánh tráng Hoàng Dũng", url: "https://www.sapo.vn/khach-hang/Banh-trang-Hoang-Dung-chuyen-si-le-cac-loai-banh-trang-do-an-vat"}
    ]
  }
];
