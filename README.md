# shop-yuki-server

Back-end Express + MySQL cho ShopYuki (môn Công nghệ lập trình hiện đại). Xem hướng dẫn Lab 5 → Lab 8 trong [HUONG-DAN.md](HUONG-DAN.md).

```
npm install
npm run dev
```

Lab 8: tạo tài khoản admin trước khi chạy:

```
npm run create-admin -- admin@shopyuki.vn Yuki2026 "Quản trị ShopYuki"
```

## Kiểm tra thư viện (`npm audit`) – bài tập về nhà Lab 8

| Ngày | Thư mục | Kết quả | Cách xử lý |
|---|---|---|---|
| 16/12/2026 | `shop-yuki-server` | `found 0 vulnerabilities` | Không cần xử lý |
| 16/12/2026 | `shop-yuki-client` | `found 0 vulnerabilities` | Không cần xử lý |

Nên chạy lại `npm audit` mỗi khi cài thêm thư viện. Nếu có lỗi: chạy `npm audit fix`, rồi chạy lại `npm run dev` và `requests.http` để chắc mọi thứ vẫn đúng.
