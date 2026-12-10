import app from "./app.js";
import pool from "./config/db.js";

const PORT = process.env.PORT || 4000;

// Thử kết nối CSDL trước khi mở cổng
try {
  await pool.query("SELECT 1");
  console.log(`Đã kết nối MySQL: ${process.env.DB_NAME}`);
} catch (err) {
  // Lỗi ECONNREFUSED (MySQL chưa bật) có message rỗng nên in thêm mã lỗi
  console.error("Không kết nối được MySQL:", err.message || err.code);
  if (err.code === "ECONNREFUSED") console.error("→ Hãy bật MySQL trong XAMPP Control Panel rồi chạy lại.");
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`ShopYuki API đang chạy tại http://localhost:${PORT}`);
});
