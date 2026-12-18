# Hướng dẫn Lab 5 → Lab 8 – Back-end ShopYuki (Express + MySQL)

Đây là project **back-end** `shop-yuki-server`, đặt **cạnh** thư mục front-end, mỗi cái một repository GitHub riêng:

```
CNLTHD/
├── shop-yuki-client/   # React (Lab 1–4)
└── shop-yuki-server/   # Express (Lab 5) ← zip này
```

Trang web ShopYuki (front-end) **không thay đổi** ở Lab 5 và Lab 6. Lab 7 mới nối web vào server.

> **Zip này đã có cả Lab 5 và Lab 6.** Phần **LAB 6** ở cuối file. Ở Lab 6, file `requests.http` và thư mục `src/` đã được thay bằng bản mới (đọc MySQL thật), nên các request mẫu của Lab 5 bên dưới không còn nữa. **Ảnh nộp Lab 5** dùng zip Lab 5 lần trước (hoặc ảnh đã chụp).

---

# LAB 5 – CSDL và REST API đầu tiên với Express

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
5. Cột bên trái bấm **shopyuki** → thấy 5 bảng: `categories`, `order_items`, `orders`, `products`, `users`.

📸 **Ảnh nộp 1:** chụp 5 bảng này.

**Thử khóa ngoại** (không bắt buộc): bấm tab **SQL**, chạy lệnh dưới → MySQL báo lỗi `#1452 ... foreign key constraint fails` vì không có danh mục 99. Đó là đúng.
```sql
INSERT INTO shopyuki.products (name, price, category_id) VALUES ('Thử', 1000, 99);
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
git commit -m "Lab 5: CSDL shopyuki va REST API san pham"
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
| 1 | `database/schema.sql` | CSDL `shopyuki` 5 bảng: `categories`, `products`, `users`, `orders`, `order_items`, có khóa chính và khóa ngoại |
| 1 | `database/seed.sql` | 4 danh mục (Chuột, Bàn phím, Lót chuột, Phụ kiện) và **40 sản phẩm** (12 sản phẩm gốc của ShopYuki + 28 sản phẩm lấy từ đồ án Yuki Gaming Store) |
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

- [ ] CSDL `shopyuki` đủ 5 bảng, khóa chính, khóa ngoại, 12 sản phẩm (2đ)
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

---

# LAB 6 – API trên MySQL: kiểm tra dữ liệu, xử lý lỗi, đặt hàng

Server giờ **đọc/ghi MySQL thật** (không còn mảng tạm `src/data/`): tìm kiếm, lọc, sắp xếp, phân trang; thêm/sửa/xóa có kiểm tra dữ liệu; đặt hàng trừ tồn kho bằng transaction. Mọi lỗi trả về JSON với mã đúng, server không sập.

## Bước 1 – Chuẩn bị CSDL sạch
1. XAMPP → **Start** Apache và MySQL.
2. phpMyAdmin → tab **Import** → chạy `database/schema.sql`, rồi `database/seed.sql` (làm lại kể cả khi đã import ở Lab 5, để có dữ liệu sạch).

## Bước 2 – Chạy server
1. Mở thư mục `shop-yuki-server` bằng VS Code, mở terminal:
   ```
   npm install
   npm run dev
   ```
   (`npm install` để cài thêm `mysql2` và `zod` của Lab 6.)
2. Terminal phải in **2 dòng**:
   ```
   Đã kết nối MySQL: shopyuki
   ShopYuki API đang chạy tại http://localhost:4000
   ```
   Nếu ra `Không kết nối được MySQL: ECONNREFUSED` → chưa bật MySQL trong XAMPP.
   Nếu ra `Access denied` → MySQL có mật khẩu: mở file `.env`, điền vào `DB_PASSWORD=`.

## Bước 3 – Kiểm thử và chụp 4 ảnh
Mở `requests.http`, bấm **Send Request** **lần lượt từ trên xuống** (thứ tự quan trọng, các request nối tiếp nhau). Chụp 4 chỗ:

| # | Request | Kết quả phải thấy |
|---|---|---|
| 📸 1 | `### Phân trang: 4 sản phẩm rẻ nhất` | `200`, 4 sản phẩm: Feet ESPTiger, Grip Pulsar, Saturn Pro, Superstrike; `"total": 12`, `"totalPages": 3` (bấm mũi tên cạnh `"items"` để thu gọn là thấy) |
| 📸 2 | `### Thêm sản phẩm sai dữ liệu` | `400`, `"errors"` có 3 lỗi: `name`, `price`, `categoryId` |
| 📸 3 | `### Đặt hàng: 2 Grip Pulsar + 1 Feet ESPTiger` | `201 Created`, `"total": 657000`, 2 dòng hàng |
| 📸 4 | `### Đặt quá tồn kho: 50 Lót chuột Yuki Aim Oni` | `409 Conflict`, `"Lót chuột Yuki Aim Oni (Limited)" chỉ còn 3 sản phẩm` |

### Kết quả đúng của các request khác

| Request | Mã | Kết quả |
|---|---|---|
| Danh mục | 200 | 4 danh mục |
| Tìm `keyword=lot chuot` | 200 | 2 lót chuột (MySQL tìm **không phân biệt dấu**) |
| Lọc `categoryId=2`, giá giảm dần | 200 | 4 bàn phím, Wooting đầu tiên |
| `sort=abc&page=0` | 400 | Hai lỗi cho `sort` và `page`, tiếng Việt |
| Thêm sản phẩm hợp lệ | 201 | Sản phẩm mới `id: 13` |
| Thêm với `categoryId: 99` | 400 | "Dữ liệu tham chiếu không tồn tại" |
| Xóa sản phẩm 6 (đã có trong đơn) | 409 | "Không xóa được vì dữ liệu đang được sử dụng" |
| Xóa sản phẩm 13 | 204 | Không có nội dung |
| Hủy đơn 1 | 200 | Tồn kho Grip Pulsar về lại 50 |
| Đổi trạng thái đơn đã hủy | 409 | "Đơn đã hủy, không đổi trạng thái được nữa" |

**Xem tận mắt trong MySQL:** phpMyAdmin → `shopyuki` → bảng `orders`, `order_items`, `products` (cột `stock`) → bấm **F5** sau mỗi lần đặt hàng: đặt thành công thì có thêm đơn và tồn kho giảm; đặt quá tồn kho thì **không có gì thay đổi** (transaction).

**Muốn làm lại từ đầu:** chạy lại `schema.sql` + `seed.sql` trong phpMyAdmin, rồi Ctrl + C và `npm run dev` lại.

## Bước 4 – Đưa Lab 6 lên GitHub

**Trường hợp A – Đã push Lab 5 lên repo `shop-yuki-server`:**
1. Chép **đè** toàn bộ file trong zip này vào thư mục project cũ (giữ thư mục ẩn `.git`, không chép `node_modules`).
2. **Xóa thư mục `src/data/`** cũ nếu còn (Lab 6 không dùng nữa).
3. Mở terminal trong thư mục đó:
   ```
   npm install
   git add .
   git commit -m "Lab 6: API tren MySQL, kiem tra du lieu, xu ly loi, dat hang"
   git push
   ```

**Trường hợp B – Chưa push Lab 5:** làm **Bước 4 của Lab 5** ở trên (tạo repo `shop-yuki-server`, `git init`…), đặt câu commit là `"Lab 5 + Lab 6: back-end ShopYuki tren MySQL"`.

📮 **Nộp bài Lab 6:** link **commit** (vào repo → **Commits** → bấm commit Lab 6 → copy link trên thanh địa chỉ) + 4 ảnh ở Bước 3.

## Lab 6 đã làm gì

| File | Nội dung |
|---|---|
| `package.json` | Thêm `mysql2`, `zod` (bản 4) |
| `.env`, `.env.example` | Thêm `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` (`.env.example` không ghi mật khẩu, được commit) |
| `src/config/db.js` (mới) | Pool kết nối MySQL |
| `src/utils/HttpError.js` (mới) | Lỗi kèm mã HTTP |
| `src/server.js` | Thử kết nối MySQL trước khi mở cổng, lỗi thì báo rõ lý do |
| `src/data/` | **Đã xóa** |
| `src/models/product.model.js`, `category.model.js` (mới) | Mọi câu SQL; giá trị người dùng đi qua dấu `?` (chống SQL Injection) |
| `src/validators/product.schema.js`, `order.schema.js` (mới) | Quy tắc kiểm tra dữ liệu bằng zod |
| `src/middlewares/validate.js`, `errorHandler.js` (mới) | Trả 400 kèm danh sách lỗi; đổi lỗi MySQL sang 400/409; 404; 500 |
| `src/models/order.model.js` (mới) | Đặt hàng trong **transaction**, khóa dòng `FOR UPDATE`, giá lấy từ CSDL, thiếu hàng trả 409 |
| `src/controllers/*`, `src/routes/*`, `src/app.js` | Nối tất cả; thông báo lỗi zod tiếng Việt |
| `requests.http` | Bản mới cho Lab 6 |

### Bài tập về nhà Lab 6 (đã làm)
1. `GET /api/orders?status=pending` – danh sách đơn theo trạng thái (kiểm tra bằng `z.enum`).
2. `PATCH /api/orders/:id/status` – đổi trạng thái đơn.
3. Chuyển sang `cancelled` thì **cộng lại tồn kho** trong một transaction. Thêm: đơn đã hủy không đổi được nữa, đơn đã giao (`done`) không hủy được (409).

### Tự kiểm tra theo tiêu chí chấm Lab 6 (10 điểm)
- [ ] Kết nối MySQL qua pool, cấu hình bằng `.env`, có `.env.example` (1đ)
- [ ] API sản phẩm: tìm kiếm, lọc, sắp xếp, phân trang đúng; mọi truy vấn dùng `?` (3đ)
- [ ] Kiểm tra dữ liệu bằng zod, lỗi 400 có danh sách theo trường (2đ)
- [ ] errorHandler trả đúng 400/404/409/500, server không sập (1đ)
- [ ] Đặt hàng bằng transaction, giá lấy từ CSDL, hết hàng trả 409 (2đ)
- [ ] Bài tập về nhà (1đ)

---

# LAB 7 – Cho web gọi API (CORS)

Server chỉ thêm một chỗ: **chỉ cho phép web ShopYuki gọi API**.
- `.env` và `.env.example`: thêm dòng `CLIENT_URL=http://localhost:5173`.
- `src/app.js`: `app.use(cors({ origin: process.env.CLIENT_URL }));`

Cách chạy và kiểm thử Lab 7 xem `HUONG-DAN.md` của `shop-yuki-client`. Commit server:
```
git add .
git commit -m "Lab 7: CORS chi cho web ShopYuki"
git push
```

---

# LAB 8 – Tài khoản, phân quyền và bảo mật

Thêm đăng ký / đăng nhập (mật khẩu băm **bcrypt**, cấp **JWT**). Xem sản phẩm thì ai cũng được; thêm/sửa/xóa sản phẩm **chỉ admin**; đặt hàng **phải đăng nhập**, mỗi người chỉ xem được đơn của mình.

## Bước 1 – Chép code, cài thư viện
1. Chép **đè** toàn bộ file trong zip vào thư mục `shop-yuki-server` cũ (giữ `.git`).
2. Kiểm tra file `.env` có đủ 2 dòng mới (đã có sẵn trong zip, `JWT_SECRET` là chuỗi ngẫu nhiên dài):
   ```
   JWT_SECRET=...chuỗi dài ít nhất 32 ký tự...
   JWT_EXPIRES_IN=1d
   ```
   Muốn tự sinh chuỗi mới: `node -e "console.log(crypto.randomBytes(48).toString('hex'))"`.
3. Terminal:
   ```
   npm install
   ```

## Bước 2 – CSDL sạch + tạo admin
1. phpMyAdmin → Import lại `database/schema.sql` rồi `database/seed.sql`.
2. Tạo tài khoản admin (trang đăng ký chỉ tạo được khách thường):
   ```
   npm run create-admin -- admin@shopyuki.vn Yuki2026 "Quản trị ShopYuki"
   ```
   Thấy `Đã tạo/cập nhật admin: admin@shopyuki.vn` là được.
3. `npm run dev`.

> Nếu server báo **"Thiếu JWT_SECRET trong .env"** → `.env` thiếu dòng `JWT_SECRET` hoặc chuỗi ngắn hơn 32 ký tự.

## Bước 3 – Kiểm thử API bằng `requests.http`
Kéo xuống phần **LAB 8** cuối file, bấm **Send Request** từ trên xuống:
1. `### Đăng ký` → 201. `### Đăng nhập khách` → chép giá trị `"token"` (không lấy dấu ngoặc kép) dán vào dòng `@token = ...` ở đầu phần Lab 8.
2. `### Đăng nhập admin` → chép token dán vào `@tokenAdmin = ...`.
3. Chạy tiếp các request còn lại.

| Tình huống | Kết quả đúng (đã chạy thử) |
|---|---|
| Đăng ký email đã có | 409 "Email đã được đăng ký" |
| Đăng ký mật khẩu `12345678` | 400, trong `errors` có "Mật khẩu phải có chữ" |
| Đăng nhập sai mật khẩu / sai email | 401, **cùng** câu "Email hoặc mật khẩu không đúng" |
| Đăng nhập sai quá 10 lần trong 15 phút | 429 "Thử quá nhiều lần, vui lòng đợi 15 phút" |
| 📸 Thêm sản phẩm KHÔNG có token | **401** |
| 📸 Thêm sản phẩm với token khách | **403** |
| 📸 Thêm sản phẩm với token admin | **201** |
| Xóa sản phẩm 6 (đã có trong đơn) | 409 |
| Khách xem tất cả đơn `GET /orders` | 403 (chỉ admin) |
| Khách B xem đơn của khách A | 404 |
| phpMyAdmin → bảng `users` | 📸 cột `password_hash` dạng `$2b$10$…`, không có mật khẩu gốc |

## Bước 4 – Commit
```
git add .
git commit -m "Lab 8: dang nhap, JWT, phan quyen, bao mat"
git push
```

## Lab 8 đã làm gì
| File | Nội dung |
|---|---|
| `package.json` | Thêm `bcryptjs`, `jsonwebtoken`, `helmet`, `express-rate-limit`; script `create-admin` |
| `.env`, `.env.example` | `JWT_SECRET`, `JWT_EXPIRES_IN` |
| `src/models/user.model.js` (mới) | Chỉ `findByEmail` lấy `password_hash` |
| `src/validators/auth.schema.js` (mới) | Email cắt khoảng trắng + chữ thường; mật khẩu ≥ 8 ký tự, có chữ và số |
| `src/utils/token.js` (mới) | Ký / kiểm tra JWT (chỉ chứa `sub`, `role`) |
| `src/controllers/auth.controller.js`, `src/routes/auth.routes.js` (mới) | `/register`, `/login` (giới hạn 10 lần / 15 phút), `/me` |
| `src/middlewares/auth.js` (mới) | `requireAuth`, `requireRole` |
| `src/routes/product.routes.js` | Thêm/sửa/xóa/sửa tồn kho: chỉ admin |
| `src/routes/order.routes.js` | Mọi route cần đăng nhập; thêm `/my`; xem tất cả đơn và đổi trạng thái (bài Lab 6) chỉ admin |
| `src/controllers/order.controller.js`, `src/models/order.model.js` | `userId` lấy từ token; xem đơn người khác → 404; `findByUser` |
| `src/app.js` | `helmet()`, giới hạn body 100kb, `/api/auth`, kiểm tra `JWT_SECRET` |
| `src/scripts/create-admin.js` (mới) | Tạo admin từ dòng lệnh |
| `requests.http` | Thêm phần Lab 8 |
