-- ShopYuki – dữ liệu mẫu: 4 danh mục, 12 sản phẩm gaming gear
USE shopmini;

INSERT INTO categories (name) VALUES
  ('Chuột'), ('Bàn phím'), ('Lót chuột'), ('Phụ kiện');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Chuột không dây WLMouse Akitsu', 4180000, '/images/products/mice/akitsu/1.webp', 'Chuột không dây siêu nhẹ, vỏ hợp kim magie, cảm biến chính xác cao, hợp với game FPS.', 14, 1),
  ('Chuột Finalmouse ULX Pro (Limited)', 5390000, '/images/products/mice/finalmouse-ulx/1.webp', 'Phiên bản giới hạn, khung tổ ong siêu nhẹ, độ trễ thấp, dành cho game thủ thi đấu.', 0, 1),
  ('Bàn phím cơ Wooting 60HE Analog (Layout 60%)', 6710000, '/images/products/keyboard/wooting/1.webp', 'Switch từ tính Hall Effect, chỉnh được điểm nhận phím, có Rapid Trigger, layout 60% gọn gàng.', 25, 2),
  ('Bàn phím cơ AKKO Centauri', 2490000, '/images/products/keyboard/centauri/1.webp', 'Bàn phím cơ thiết kế đẹp, gõ êm, kết nối nhiều chế độ, giá hợp lý cho người mới.', 40, 2),
  ('Lót chuột Yuki Aim Oni (Limited)', 1320000, '/images/products/mousepad/yuki-aim-oni/1.webp', 'Lót chuột bản giới hạn, mặt vải cân bằng giữa tốc độ và độ dừng, đế cao su chống trượt.', 3, 3),
  ('Grip chuột Pulsar Supergrip', 258000, '/images/products/accessory/pulsar-supergrip/1.webp', 'Miếng dán chống trượt cho chuột, cầm chắc tay hơn khi chơi lâu.', 50, 4),
  ('Chuột không dây Razer Viper V4 Pro', 3990000, '/images/products/mice/viperv4pro/1.webp', 'Chuột không dây đối xứng, rất nhẹ, pin lâu, cảm biến Focus Pro thế hệ mới.', 24, 1),
  ('Chuột Gaming Fantech Superstrike', 890000, '/images/products/mice/superstrike/1.webp', 'Chuột gaming giá rẻ, form dễ cầm, cảm biến ổn định cho người mới chơi game.', 45, 1),
  ('Bàn phím cơ Razer Huntsman Mini Niko Edition', 2990000, '/images/products/keyboard/huntsman-niko/1.webp', 'Bàn phím 60% phiên bản tuyển thủ Niko, switch quang học phản hồi nhanh.', 15, 2),
  ('Bàn phím Topre Realforce R4S TKL', 4990000, '/images/products/keyboard/realforce-r4/1.webp', 'Switch Topre gõ êm và bền, layout TKL không phím số, hợp cả làm việc lẫn chơi game.', 10, 2),
  ('Lót chuột X-raypad Saturn Pro (XL)', 650000, '/images/products/mousepad/saturn-pro/1.webp', 'Lót chuột cỡ XL, mặt vải mịn tốc độ vừa, viền may chắc chắn.', 30, 3),
  ('Feet chuột ESPTiger YanZi', 197000, '/images/products/accessory/esptiger-yanzi/1.webp', 'Feet chuột thay thế, lướt mượt hơn feet gốc, dễ dán.', 48, 4);
