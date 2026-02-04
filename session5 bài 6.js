const cardIds = [];
const readerNames = [];
const borrowedCodes = [];
const overdueDays = [];

const n = Number(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));

for (let i = 0; i < n; i++) {
  let cardId = "";
  let isDuplicate;

  do {
    cardId = prompt(`Nhập mã thẻ bạn đọc thứ ${i + 1}:`);
    isDuplicate = false;
    for (let j = 0; j < cardIds.length; j++) {
      if (cardIds[j] === cardId) {
        isDuplicate = true;
        break;
      }
    }
  } while (cardId === "" || isDuplicate);

  let name = "";
  while (name === "") {
    name = prompt(`Nhập tên bạn đọc thứ ${i + 1}:`);
  }

  const codes = prompt(`Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):`);
  let days;
  do {
    days = Number(prompt(`Nhập số ngày quá hạn:`));
  } while (days < 0 || isNaN(days));

  cardIds.push(cardId);
  readerNames.push(name);
  borrowedCodes.push(codes);
  overdueDays.push(days);
}

console.log(`Danh sách bạn đọc quá hạn (${cardIds.length} người):`);
for (let i = 0; i < cardIds.length; i++) {
  console.log(
    `${i + 1}. Mã thẻ: ${cardIds[i]} | Tên: ${readerNames[i]} | Sách mượn: ${borrowedCodes[i]} | Quá hạn: ${overdueDays[i]} ngày`
  );
}

let count10 = 0;
for (let i = 0; i < overdueDays.length; i++) {
  if (overdueDays[i] >= 10) count10++;
}
console.log("Tổng số bạn đọc quá hạn ≥ 10 ngày:", count10);

console.log("Các bạn đọc đang mượn cả sách JS* và PYT*:");
for (let i = 0; i < borrowedCodes.length; i++) {
  const codes = borrowedCodes[i].toUpperCase();
  if (codes.includes("JS") && codes.includes("PYT")) {
    console.log(cardIds[i]);
  }
}

let maxIndex = 0;
for (let i = 1; i < overdueDays.length; i++) {
  if (overdueDays[i] > overdueDays[maxIndex]) {
    maxIndex = i;
  }
}
console.log("Bạn đọc có số ngày quá hạn cao nhất:", readerNames[maxIndex]);

let count7 = 0;
for (let i = 0; i < overdueDays.length; i++) {
  if (overdueDays[i] >= 7) count7++;
}

if (count7 === 0) {
  console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (count7 <= 4) {
  console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
  console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}