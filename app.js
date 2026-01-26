// ========= UI helpers =========
const resultsEl = document.getElementById("results");
const tableEl = document.getElementById("productTable");

function clearUI() {
  resultsEl.innerHTML = "";
  tableEl.innerHTML = "";
}

function addResult(title, data, open = false) {
  const d = document.createElement("details");
  d.open = open;

  const s = document.createElement("summary");
  s.textContent = title;

  const pre = document.createElement("pre");
  pre.textContent = typeof data === "string" ? data : JSON.stringify(data, null, 2);

  d.appendChild(s);
  d.appendChild(pre);
  resultsEl.appendChild(d);
}

function renderProductsTable(list) {
  tableEl.innerHTML = `
    <table>
      <thead>
        <tr>
          <th style="width:60px">ID</th>
          <th>Tên</th>
          <th style="width:140px">Giá</th>
          <th style="width:70px">Tồn</th>
          <th style="width:120px">Danh mục</th>
          <th style="width:120px">Trạng thái</th>
        </tr>
      </thead>
      <tbody>
        ${list.map(p => `
          <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.price.toLocaleString("vi-VN")} VNĐ</td>
            <td>${p.quantity}</td>
            <td>${p.category}</td>
            <td>
              <span class="badge ${p.isAvailable ? "ok" : "no"}">
                ${p.isAvailable ? "Đang bán" : "Ngừng bán"}
              </span>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

// =========================
// Câu 1: Constructor Product
// =========================
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

Product.prototype.stockValue = function () {
  return this.price * this.quantity;
};

// =========================
// Câu 2: Tạo mảng products
// =========================
function seedProducts() {
  return [
    new Product(1, "iPhone 15 Pro Max", 33990000, 5, "Phone", true),
    new Product(2, "Samsung Galaxy S24 Ultra", 31990000, 0, "Phone", true),
    new Product(3, "MacBook Pro M3", 45990000, 3, "Laptop", true), // > 30 triệu
    new Product(4, "AirPods Pro 2", 5990000, 12, "Accessories", true),
    new Product(5, "Cáp USB-C to Lightning", 590000, 20, "Accessories", true),
    new Product(6, "Chuột Logitech MX Master 3S", 2490000, 0, "Accessories", true),
    new Product(7, "iPad Air M2", 18990000, 7, "Tablet", false),
  ];
}

// =========================
// RUN ALL 10 CÂU
// =========================
function runAll() {
  clearUI();

  const products = seedProducts();
  renderProductsTable(products);

  // Câu 2 (hiển thị mảng ban đầu)
  addResult("Câu 2: Danh sách products (ban đầu)", products, true);

  // Câu 3: map -> [{name, price}]
  const namePriceList = products.map(p => ({ name: p.name, price: p.price }));
  addResult("Câu 3: Mảng mới chỉ chứa name, price", namePriceList);

  // Câu 4: filter quantity > 0
  const inStockProducts = products.filter(p => p.quantity > 0);
  addResult("Câu 4: Sản phẩm còn hàng (quantity > 0)", inStockProducts);

  // Câu 5: some price > 30.000.000
  const hasOver30M = products.some(p => p.price > 30000000);
  addResult("Câu 5: Có ít nhất 1 sản phẩm giá > 30.000.000?", hasOver30M ? "Có ✅" : "Không ❌");

  // Câu 6: every category Accessories có isAvailable = true?
  const accessories = products.filter(p => p.category === "Accessories");
  const allAccessoriesAvailable =
    accessories.length > 0 && accessories.every(p => p.isAvailable === true);
  addResult(
    "Câu 6: Tất cả sản phẩm 'Accessories' có isAvailable=true?",
    {
      accessoriesCount: accessories.length,
      result: allAccessoriesAvailable ? "Đúng ✅" : "Sai ❌",
      accessories
    }
  );

  // Câu 7: reduce tổng giá trị kho
  const totalInventoryValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  addResult(
    "Câu 7: Tổng giá trị kho (sum price*quantity)",
    `${totalInventoryValue.toLocaleString("vi-VN")} VNĐ`
  );

  // Câu 8: for...of in Tên - Danh mục - Trạng thái
  const q8Lines = [];
  for (const p of products) {
    const status = p.isAvailable ? "Đang bán" : "Ngừng bán";
    q8Lines.push(`${p.name} - ${p.category} - ${status}`);
  }
  addResult("Câu 8: for...of (Tên - Danh mục - Trạng thái)", q8Lines.join("\n"));

  // Câu 9: for...in in key: value (ví dụ sản phẩm đầu tiên)
  const sample = products[0];
  const q9Lines = [];
  for (const key in sample) {
    q9Lines.push(`${key}: ${sample[key]}`);
  }
  addResult("Câu 9: for...in (thuộc tính & giá trị) - ví dụ sản phẩm #1", q9Lines.join("\n"));

  // Câu 10: tên SP đang bán và còn hàng
  const sellingAndInStockNames = products
    .filter(p => p.isAvailable === true && p.quantity > 0)
    .map(p => p.name);
  addResult("Câu 10: Tên sản phẩm đang bán & còn hàng", sellingAndInStockNames);

  // Bonus: console log cho thầy thích mở F12
  console.log("RUN DONE ✅", { products });
}

// Buttons
document.getElementById("btnRun").addEventListener("click", runAll);
document.getElementById("btnClear").addEventListener("click", clearUI);

// Auto run khi mở trang
runAll();
