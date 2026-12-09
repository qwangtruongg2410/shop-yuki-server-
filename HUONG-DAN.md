# Hướng dẫn Lab 5 – CSDL ShopYuki và REST API với Express

Đây là project **back-end** `shop-yuki-server`, đặt **cạnh** thư mục front-end, mỗi cái một repository GitHub riêng:

```
CNLTHD/
├── shop-yuki-client/   # React (Lab 1–4)
└── shop-yuki-server/   # Express (Lab 5) ← zip này
```

Trang web ShopYuki (front-end) **không thay đổi** ở Lab 5. Lab 6 sẽ nối server vào MySQL, Lab 7 mới nối web vào server.

---

## Bước 0 – Cần cài gì

| Thứ cần | Ghi chú |
|---|---|
| Node.js | Đã có từ Lab 1 (`node -v` ra v22 trở lên) |
| **XAMPP** | https://www.apachefriends.org → tải bản Windows, cài mặc định (có MySQL và phpMyAdmin) |
| Extension **REST Client** | VS Code → **Ctrl + Shift + X** → gõ `REST Client` → chọn của **Huachao Mao** → **Install** |

---

## Bước 1 – Tạo CSDL trên XAMPP

1. Mở **XAMPP Control Panel** → bấm **Start** ở dòng **Apache** và dòng **MySQL** (2 chữ chuyển nền xanh lá).
2. Mở trình duyệt vào `http://localhost/phpmyadmin`.
3. Bấm tab **Import** (trên cùng) → **Choose File** → chọn `database/schema.sql` → kéo xuống bấm **Import**.
4. Làm lại lần nữa với `database/seed.sql`.
5. Cột bên trái bấm **shopmini** → thấy 5 bảng: `categories`, `order_items`, `orders`, `products`, `users`.

📸 **Ảnh nộp 1:** chụp 5 bảng này.

**Thử khóa ngoại** (không bắt buộc): bấm tab **SQL**, chạy lệnh dưới → MySQL báo lỗi `#1452 ... foreign key constraint fails` vì không có danh mục 99. Đó là đúng.
```sql
INSERT INTO shopmini.products (name, price, category_id) VALUES ('Thử', 1000, 99);
```

---

## Bước 2 – Chạy server

1. Giải nén zip, ví dụ vào `D:\CNLTHD\shop-yuki-server`.
2. VS Code → **File → Open Folder...** → mở đúng thư mục `shop-yuki-server`.
3. Mở terminal (**Ctrl + `**) và gõ:
   ```
   npm install
   npm run dev
   ```
4. Thấy dòng `ShopYuki API đang chạy tại http://localhost:4000` là được.
   ⚠️ **Để yên terminal này**, không gõ gì thêm vào đó.

Kiểm tra nhanh trên trình duyệt: `http://localhost:4000/api/products` ra danh sách 6 sản phẩm.
(Mở `http://localhost:4000/` thì ra `Không tìm thấy GET /` – đúng, vì chỉ có các đường dẫn `/api/...`.)

---

## Bước 3 – Kiểm thử API và chụp ảnh

1. Cột trái bấm file **`requests.http`**.
2. Phía trên mỗi request có chữ nhỏ màu xám **`Send Request`** – đó là **nút bấm**, không phải chữ để gõ. Bấm vào nó, kết quả hiện ở khung **Response** bên phải.
3. Bấm **Send Request** ở mục `### Thêm sản phẩm (mong đợi 201, id 7)` → bên phải ra `HTTP/1.1 201 Created`, `"id": 7`.
   📸 **Ảnh nộp 2.**
4. Bấm **Send Request** ở mục `### Xóa sản phẩm (mong đợi 204)` → bên phải ra `HTTP/1.1 204 No Content`, bên dưới **trống** (đúng như vậy).
   📸 **Ảnh nộp 3.**

Chỉ bấm Xóa **một lần**; bấm lần 2 sẽ ra 404 vì đã xóa rồi. Muốn làm lại từ đầu: terminal bấm **Ctrl + C** rồi `npm run dev` lại (dữ liệu tạm trở về ban đầu).

### Kết quả đúng của các request

| Request | Mã | Nội dung |
|---|---|---|
| Kiểm tra server | 200 | `{ "status": "ok", ... }` |
| Tìm `keyword=akko&category=Bàn phím` | 200 | 1 sản phẩm: Bàn phím cơ AKKO Centauri |
| Thêm "Lót chuột Artisan Hayate Otsu (L)" | 201 | Sản phẩm mới có `id: 7` |
| Thêm sai dữ liệu | 400 | `Thiếu name, category hoặc price không hợp lệ` |
| Xóa sản phẩm 6 | 204 | Không có nội dung |
| Lấy lại sản phẩm 6 | 404 | `Không tìm thấy sản phẩm` |
| Gọi `/api/xyz` | 404 | `Không tìm thấy GET /api/xyz` |
| PATCH stock = -1 | 400 | `stock phải là số nguyên không âm` |
| Danh mục | 200 | `["Chuột","Bàn phím","Lót chuột","Phụ kiện"]` (sau khi xóa sản phẩm 6 thì mất "Phụ kiện" – đúng, vì đó là sản phẩm Phụ kiện duy nhất) |
| PUT price = -1 | 400 | `price phải là số không âm` |

---

## Bước 4 – Đưa lên GitHub (repository MỚI)

1. Vào https://github.com/new:
   - **Repository name:** `shop-yuki-server`
   - Chọn **Public**, **KHÔNG** tích *Add a README file*
   - Bấm **Create repository**
2. Mở **terminal thứ hai** trong VS Code (dấu **+** ở khung terminal; terminal đầu vẫn chạy server) và gõ lần lượt:

```
git init
git add .
git commit -m "Lab 5: CSDL shopmini va REST API san pham"
git branch -M main
git remote add origin https://github.com/qwangtruongg2410/shop-yuki-server.git
git push -u origin main
```

File `.env` và thư mục `node_modules` tự động **không** được đưa lên (đã khai báo trong `.gitignore`), đúng yêu cầu đề.

📮 **Nộp bài Lab 5:** link `https://github.com/qwangtruongg2410/shop-yuki-server` + 3 ảnh (5 bảng, POST 201, DELETE 204).

---

## Đã làm gì

| Bước | File | Nội dung |
|---|---|---|
| 1 | `database/schema.sql` | CSDL `shopmini` 5 bảng: `categories`, `products`, `users`, `orders`, `order_items`, có khóa chính và khóa ngoại |
| 1 | `database/seed.sql` | 4 danh mục (Chuột, Bàn phím, Lót chuột, Phụ kiện) và **12 sản phẩm** giống trang ShopYuki |
| 2 | `package.json` | `"type": "module"`, script `dev`, `start`; thư viện `express` 5 và `cors` |
| 2 | `.env`, `.env.example`, `.gitignore` | `PORT=4000`; không đưa `.env`, `node_modules` lên GitHub |
| 3 | `src/app.js`, `src/server.js` | `cors`, `express.json`, `GET /api/health`, trả 404 khi sai đường dẫn, mở cổng 4000 |
| 4 | `src/data/products.js` | 6 sản phẩm tạm trong bộ nhớ (buổi 6 thay bằng MySQL) |
| 4 | `src/controllers/product.controller.js` | 5 hàm `getAll`, `getById`, `create`, `update`, `remove` |
| 4 | `src/routes/product.routes.js` | Nối URL với controller |
| 5 | `requests.http` | Kiểm thử bằng REST Client |

### API

| Phương thức | Đường dẫn | Kết quả |
|---|---|---|
| GET | `/api/health` | 200 |
| GET | `/api/products?keyword=&category=` | 200, danh sách (lọc theo tên, danh mục) |
| GET | `/api/products/:id` | 200, hoặc 404 |
| POST | `/api/products` | 201, hoặc 400 |
| PUT | `/api/products/:id` | 200, 400, 404 |
| DELETE | `/api/products/:id` | 204, hoặc 404 |
| PATCH | `/api/products/:id/stock` | 200, 400, 404 (bài về nhà 1) |
| GET | `/api/categories` | 200 (bài về nhà 2) |

### Bài tập về nhà (đã làm)
1. `PATCH /api/products/:id/stock` chỉ nhận `{ "stock": số }`, trả 400 nếu âm.
2. `GET /api/categories` trả tên danh mục không trùng (`category.routes.js`, `category.controller.js`).
3. `PUT` kiểm tra dữ liệu giống `create`: `price` âm, `name`/`category` rỗng, `stock` âm → 400.

---

## Tự kiểm tra theo tiêu chí chấm (10 điểm)

- [ ] CSDL `shopmini` đủ 5 bảng, khóa chính, khóa ngoại, 12 sản phẩm (2đ)
- [ ] Chạy được `npm run dev`, có `/api/health` (1đ)
- [ ] Đủ 5 API thêm, xem, sửa, xóa, đúng phương thức và đường dẫn (3đ)
- [ ] Trả đúng mã 200 / 201 / 204 / 400 / 404 (2đ)
- [ ] Có `requests.http`, code trên GitHub không kèm `.env`, `node_modules` (1đ)
- [ ] Bài tập về nhà (1đ)

## Lỗi thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| XAMPP bấm Start MySQL bị đỏ / tắt ngay | Có MySQL khác đang chạy → khởi động lại máy rồi Start lại |
| phpMyAdmin báo `#1007 database exists` | Chạy lại `schema.sql` (file này tự xóa CSDL cũ trước khi tạo) |
| `npm` báo `running scripts is disabled` | Chạy `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, gõ `Y`, mở terminal mới |
| `EADDRINUSE: address already in use :::4000` | Đang có server khác chạy cổng 4000 → tắt terminal cũ (Ctrl + C) |
| Không thấy chữ `Send Request` | Chưa cài REST Client, hoặc góc dưới phải VS Code không ghi **HTTP** → bấm vào, chọn HTTP |
| `node: .env: not found` | Thiếu file `.env` → copy `.env.example` thành `.env` |
