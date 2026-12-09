// Buổi 5: dữ liệu tạm trong bộ nhớ. Tắt server là mất thay đổi.
// Buổi 6 sẽ thay bằng MySQL.
export const products = [
  { id: 1, name: "Chuột không dây WLMouse Akitsu", price: 4180000, category: "Chuột", stock: 14 },
  { id: 2, name: "Chuột Finalmouse ULX Pro (Limited)", price: 5390000, category: "Chuột", stock: 0 },
  { id: 3, name: "Bàn phím cơ Wooting 60HE Analog (Layout 60%)", price: 6710000, category: "Bàn phím", stock: 25 },
  { id: 4, name: "Bàn phím cơ AKKO Centauri", price: 2490000, category: "Bàn phím", stock: 40 },
  { id: 5, name: "Lót chuột Yuki Aim Oni (Limited)", price: 1320000, category: "Lót chuột", stock: 3 },
  { id: 6, name: "Grip chuột Pulsar Supergrip", price: 258000, category: "Phụ kiện", stock: 50 },
];

let nextId = products.length + 1;
export const generateId = () => nextId++;
