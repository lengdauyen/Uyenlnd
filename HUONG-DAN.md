# Website Lê Nguyễn Dạ Uyên

Website tĩnh (HTML, CSS, JavaScript thuần). Không cần cài Node, không cần build. Mở được trực tiếp và triển khai được ngay lên Vercel.

## 1. Cấu trúc thư mục

```
index.html            Khung trang và chữ cố định (Về tôi, Năng lực, Thành tựu)
css/styles.css        Màu sắc, phông chữ, bố cục (đổi màu ở khối :root đầu file)
js/main.js            Menu, tab, bộ lọc, cửa sổ chi tiết, soạn lời nhắn
data/khach-hang.js    6 hồ sơ khách hàng (đang để trống) - SỬA FILE NÀY ĐỂ THÊM KHÁCH
data/noi-dung.js      Bài ở Góc chia sẻ, lựa chọn ở phần Kết nối
images/uyen.webp      Ảnh đại diện (đã tối ưu, 53 KB)
images/favicon.png    Biểu tượng tab trình duyệt
vercel.json           Cấu hình cho Vercel
```

## 2. Xem thử trên MacBook

Cách nhanh: bấm đúp `index.html`. Trang chạy được, nhưng phông chữ cần Internet.

Cách giống thật hơn (tùy chọn): mở Terminal, gõ

```
cd đường-dẫn-tới-thư-mục
python3 -m http.server 8000
```

rồi mở `http://localhost:8000`. Muốn dừng thì bấm Control + C.

## 3. Triển khai lên Vercel

### Cách A: kéo thả (dễ nhất, không cần Git)
1. Giải nén file ZIP.
2. Vào https://vercel.com/drop, kéo **cả thư mục** vừa giải nén vào trang.
3. Đăng nhập và bấm **Claim Project** trước khi hết giờ đếm ngược, kẻo bản tạm sẽ hết hạn.
4. Đặt tên dự án (ví dụ `da-uyen`), bấm **Deploy**. Bạn nhận địa chỉ dạng `da-uyen.vercel.app`.
5. Cập nhật sau này: vào dự án trong Dashboard, kéo thả thư mục mới lên dự án.

### Cách B: qua GitHub (tự cập nhật mỗi lần đẩy code)
1. Tạo kho (repository) trên GitHub, tải toàn bộ thư mục này lên.
2. Vào https://vercel.com/new, chọn kho đó, bấm **Deploy**. Giữ nguyên mọi thiết lập mặc định, không cần lệnh build.

### Tên miền riêng
Vercel Dashboard > dự án > **Settings > Domains**, thêm tên miền và làm theo hướng dẫn DNS.

## 4. Lưu ý về gói miễn phí

Gói Hobby của Vercel quy định chỉ dùng cho mục đích cá nhân hoặc phi thương mại. Vì website nêu vai trò công việc, bạn nên đọc điều khoản tại https://vercel.com/terms trước khi dùng lâu dài.

## 5. Cách chỉnh sửa nội dung

| Muốn làm gì | Sửa ở đâu |
|---|---|
| Thêm khách hàng, logo, ảnh dự án | `data/khach-hang.js` (có hướng dẫn ở đầu file) |
| Ẩn hoặc hiện một hồ sơ khách | `hienThi: true` hoặc `false` |
| Sửa bài Góc chia sẻ | `data/noi-dung.js` |
| Thêm số Zalo, Facebook, LinkedIn | `index.html`, tìm chữ "Chờ bổ sung" ở phần Kết nối |
| Sửa Về tôi, Năng lực, Thành tựu | `index.html` |
| Đổi màu, phông chữ | `css/styles.css`, khối `:root` |

Thêm ảnh hoặc logo khách: bỏ file vào `images/khach/` rồi ghi đường dẫn, ví dụ `images/khach/ten-logo.png`. Dùng JPG, PNG hoặc WebP, mỗi ảnh nên dưới 300 KB.

**Quan trọng:** ai mở website cũng xem được các file trong `data/`. Chỉ nhập tên, logo, số liệu của khách hàng đã đồng ý công khai.

## 6. Khi có lỗi

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| Dòng "Không đọc được file data/khach-hang.js" | Thiếu dấu phẩy giữa hai khối `{ }` hoặc thiếu dấu ngoặc kép | Kiểm tra dấu phẩy, ngoặc ở chỗ vừa sửa |
| Không có hồ sơ nào hiện | `hienThi` đang là `false`, hoặc `congKhai` là `"khong-dong-y"` | Đổi lại giá trị |
| Hồ sơ hiện khung trống dù đã nhập | `congKhai` vẫn là `"chua-xin"` | Đổi thành `"da-dong-y"` hoặc `"an-danh"` |
| Ảnh không hiện sau khi triển khai | Sai chữ hoa/thường hoặc sai đường dẫn | Vercel phân biệt hoa/thường, ghi đúng tên file |
| Đã sửa nhưng web chưa đổi | Trình duyệt giữ bản cũ | Tải lại bằng Command + Shift + R |
