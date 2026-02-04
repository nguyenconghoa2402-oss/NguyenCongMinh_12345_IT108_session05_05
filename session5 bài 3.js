const bookIds = [];
const bookNames = [];
const bookStocks = [];

const n = Number(prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?"));

for (let i = 0; i < n; i++) {
  let id = "";
  while (id === "") {
    id = prompt(`Nhập mã sách thứ ${i + 1}:`);
  }

  let name = "";
  while (name === "") {
    name = prompt(`Nhập tên sách thứ ${i + 1}:`);
  }

  let stock;
  do {
    stock = Number(prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`));
  } while (stock < 0 || isNaN(stock));

  bookIds.push(id);
  bookNames.push(name);
  bookStocks.push(stock);
}

console.log("Danh sách sách cần xem xét bổ sung (" + bookIds.length + " loại)");

for (let i = 0; i < bookIds.length; i++) {
  console.log(
    `${i + 1}. Mã: ${bookIds[i]} - Tên: ${bookNames[i]} - Còn: ${bookStocks[i]} bản`
  );
}

let lowStockCount = 0;
let outOfStockIds = [];

for (let i = 0; i < bookStocks.length; i++) {
  if (bookStocks[i] <= 5) lowStockCount++;
  if (bookStocks[i] === 0) outOfStockIds.push(bookIds[i]);
}

console.log("Số sách có tồn kho ≤ 5 bản:", lowStockCount);
console.log("Các mã sách đã hết hàng (0 bản):", outOfStockIds.join(","));