# Gundam Store

Website bán mô hình Gundam với giao diện cửa hàng và trang quản trị. Ứng dụng dùng Express.js cho backend, MongoDB với Mongoose để lưu dữ liệu, và HTML/CSS/JavaScript thuần cho frontend. Backend phục vụ giao diện tĩnh và API trên cùng một server.

## Công nghệ

- Backend: Node.js, Express 5, Mongoose
- Database: MongoDB
- Frontend: HTML, CSS, JavaScript
- Đăng nhập: express-session, bcrypt
- Upload ảnh sản phẩm: Multer

## Cấu trúc thư mục

```text
config/                 # Kết nối MongoDB
middleware/             # Xác thực, phân quyền admin/staff, upload
models/                 # Cart, Category, Order, Product, User
routes/                 # API đăng nhập, danh mục, sản phẩm, giỏ hàng, đơn hàng
public/
  css/                  # Stylesheet
  html/                 # Các trang cửa hàng và quản trị
  images/               # Ảnh giao diện
  js/                   # JavaScript phía trình duyệt
  uploads/              # Ảnh tải lên khi chạy (được Git bỏ qua)
server.js               # Điểm khởi chạy Express
package.json            # Dependencies và lệnh chạy
.env.example            # Mẫu biến môi trường
```

## Chức năng chính

- Đăng ký, đăng nhập, đăng xuất, quản lý hồ sơ và đặt lại mật khẩu.
- Duyệt, tìm kiếm và quản lý sản phẩm, danh mục.
- Giỏ hàng và quy trình đặt hàng.
- Theo dõi, cập nhật trạng thái và quản lý đơn hàng.
- Giao diện quản trị và nhân viên với middleware phân quyền.
- Tải ảnh sản phẩm lên thư mục `public/uploads`.

## Yêu cầu

| Công cụ | Phiên bản |
| --- | --- |
| Node.js | 20 trở lên |
| npm | Đi kèm Node.js |
| MongoDB | 6 trở lên, chạy tại `127.0.0.1:27017` |

## Cài đặt và chạy local

1. Khởi động MongoDB trên máy. Ứng dụng mặc định kết nối database `GundamStore` tại `mongodb://127.0.0.1:27017/GundamStore`.
2. Cài dependencies:

   ```bash
   npm install
   ```

3. Khởi chạy chế độ phát triển:

   ```bash
   npm run dev
   ```

   Hoặc chạy bình thường:

   ```bash
   npm start
   ```

4. Mở [http://localhost:3000](http://localhost:3000).

`npm run dev` dùng Nodemon để tự khởi động lại server khi có thay đổi. Ứng dụng in thông báo kết nối MongoDB và địa chỉ server trong terminal.

## Cấu hình môi trường

`.env.example` là file mẫu; project hiện chưa tự nạp file `.env`. Có thể đặt `SESSION_SECRET` trong môi trường trước khi chạy để session giữ ổn định giữa các lần khởi động. Nếu không đặt, ứng dụng tạo secret ngẫu nhiên khi server khởi chạy.

Ví dụ trong PowerShell:

```powershell
$env:SESSION_SECRET = "thay-bang-chuoi-bi-mat-dai-va-ngau-nhien"
npm run dev
```

Không commit file `.env` hoặc giá trị secret thật. Khi triển khai, hãy cấu hình `SESSION_SECRET` trong môi trường của máy chủ và cấu hình kết nối MongoDB phù hợp.

## API

Các API được phục vụ trên cùng host `http://localhost:3000`:

| Nhóm | Đường dẫn | Mục đích |
| --- | --- | --- |
| Auth | `/api/auth` | Tài khoản, đăng nhập, hồ sơ và phiên đăng nhập |
| Categories | `/api/categories` | Danh sách, tìm kiếm và quản lý danh mục |
| Products | `/api/products` | Danh sách, tìm kiếm và quản lý sản phẩm |
| Cart | `/api/cart` | Xem và cập nhật giỏ hàng |
| Orders | `/api/orders` | Tạo và quản lý đơn hàng |

## Lưu ý

- Dữ liệu sản phẩm, tài khoản, giỏ hàng và đơn hàng được lưu trong MongoDB; repo không kèm dữ liệu mẫu.
- Thư mục `backup/`, `node_modules/`, file `.env` và ảnh tải lên trong `public/uploads/` được loại khỏi Git.
- Các trang quản trị và nhân viên cần tài khoản có quyền tương ứng trong database.
