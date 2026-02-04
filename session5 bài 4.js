const bookIds = [];
const bookNames = [];
const bookStatus = [];

const n = Number(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));

for (let i = 0; i < n; i++) {
  let id = "";
  while (id === "") {
    id = prompt(`Nhập mã sách thứ ${i + 1}:`);
  }

  let name = "";
  while (name === "") {
    name = prompt(`Nhập tên sách thứ ${i + 1}:`);
  }

  let choice;
  do {
    choice = Number(
      prompt(
        `Nhập tình trạng ban đầu (1: Hỏng nhẹ, 2: Hỏng nặng, 3: Cần sửa gấp):`
      )
    );
  } while (choice < 1 || choice > 3);

  let status = "";
  if (choice === 1) status = "Hỏng nhẹ";
  if (choice === 2) status = "Hỏng nặng";
  if (choice === 3) status = "Cần sửa gấp";

  bookIds.push(id);
  bookNames.push(name);
  bookStatus.push(status);
}

function printList() {
  console.log(`Danh sách hiện tại (${bookIds.length} cuốn):`);
  for (let i = 0; i < bookIds.length; i++) {
    console.log(`${i + 1}. ${bookIds[i]} - ${bookNames[i]} - ${bookStatus[i]}`);
  }
}

printList();

let action;
do {
  action = Number(
    prompt(
      "Chọn thao tác:\n1: Sửa tình trạng\n2: Xóa sách\n0: Kết thúc"
    )
  );

  if (action === 1) {
    const idEdit = prompt("Nhập mã sách cần sửa:");
    let index = -1;

    for (let i = 0; i < bookIds.length; i++) {
      if (bookIds[i] === idEdit) {
        index = i;
        break;
      }
    }

    if (index !== -1) {
      let newChoice;
      do {
        newChoice = Number(
          prompt(
            "Chọn tình trạng mới:\n1: Hỏng nhẹ\n2: Hỏng nặng\n3: Cần sửa gấp\n4: Đã sửa xong\n5: Loại bỏ"
          )
        );
      } while (newChoice < 1 || newChoice > 5);

      if (newChoice === 1) bookStatus[index] = "Hỏng nhẹ";
      if (newChoice === 2) bookStatus[index] = "Hỏng nặng";
      if (newChoice === 3) bookStatus[index] = "Cần sửa gấp";
      if (newChoice === 4) bookStatus[index] = "Đã sửa xong";
      if (newChoice === 5) bookStatus[index] = "Loại bỏ";

      printList();
    } else {
      console.log("Không tìm thấy mã sách.");
    }
  }

  if (action === 2) {
    const idDelete = prompt("Nhập mã sách cần xóa:");
    let index = -1;

    for (let i = 0; i < bookIds.length; i++) {
      if (bookIds[i] === idDelete) {
        index = i;
        break;
      }
    }

    if (index !== -1) {
      bookIds.splice(index, 1);
      bookNames.splice(index, 1);
      bookStatus.splice(index, 1);
      printList();
    } else {
      console.log("Không tìm thấy mã sách.");
    }
  }
} while (action !== 0);

let fixedCount = 0;
let removedCount = 0;

for (let i = 0; i < bookStatus.length; i++) {
  if (bookStatus[i] === "Đã sửa xong") fixedCount++;
  if (bookStatus[i] === "Loại bỏ") removedCount++;
}

console.log("BÁO CÁO CUỐI");
console.log("Tổng số sách còn lại:", bookIds.length);
console.log("Số sách đã sửa xong:", fixedCount);
console.log("Số sách loại bỏ:", removedCount);

if (bookIds.length > 0) {
  console.log("Danh sách sách còn lại:");
  for (let i = 0; i < bookIds.length; i++) {
    console.log(`${i + 1}. ${bookIds[i]} - ${bookNames[i]} - ${bookStatus[i]}`);
  }
} else {
  console.log("Không còn sách nào.");
}