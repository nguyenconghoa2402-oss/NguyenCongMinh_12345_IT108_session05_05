const bookIds = [];
const bookNames = [];
const categories = [];
const quantities = [];

const n = Number(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"));

for (let i = 0; i < n; i++) {
  let id = "";
  let isDuplicate;

  do {
    id = prompt(`Nhập mã sách thứ ${i + 1}:`);
    isDuplicate = false;
    for (let j = 0; j < bookIds.length; j++) {
      if (bookIds[j] === id) {
        isDuplicate = true;
        break;
      }
    }
  } while (id === "" || isDuplicate);

  let name = "";
  while (name === "") {
    name = prompt(`Nhập tên sách thứ ${i + 1}:`);
  }

  const category = prompt(`Nhập các thể loại của sách thứ ${i + 1}:`);

  let quantity;
  do {
    quantity = Number(prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`));
  } while (quantity < 0 || isNaN(quantity));

  bookIds.push(id);
  bookNames.push(name);
  categories.push(category);
  quantities.push(quantity);
}

let countProgramming = 0;
for (let i = 0; i < categories.length; i++) {
  if (categories[i].toLowerCase().includes("lập trình")) {
    countProgramming++;
  }
}

console.log("Tổng số sách thuộc thể loại 'Lập trình':", countProgramming);

console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");
for (let i = 0; i < categories.length; i++) {
  const cat = categories[i].toLowerCase();
  if (cat.includes("javascript") && cat.includes("web")) {
    console.log(bookIds[i]);
  }
}

let minIndex = 0;
for (let i = 1; i < quantities.length; i++) {
  if (quantities[i] < quantities[minIndex]) {
    minIndex = i;
  }
}

console.log("Loại sách có số lượng tồn kho thấp nhất:");
console.log(
  `Mã sách: ${bookIds[minIndex]}, Tên sách: ${bookNames[minIndex]}, Tồn kho: ${quantities[minIndex]}`