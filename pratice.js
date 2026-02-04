// xấy ựng menu cho phép người dùng nhập lại nhiều lần 

do {
    choice = +prompt(

        `--- THƯ VIỆN KHOA HỌC ---

    1. Xem danh sách

    2. Nhập sách mới

    3. Mượn sách (Xóa)

    4. Sửa tên sách

    5. Sắp xếp kệ

    0. Thoát
        `
    );
    
    switch (choice) {
        case 1:
            console.log("==== Danh sách tên cuốn sách ====");

            for (let i = 0; i < books. length; i++) {
                consolr.log(`${i + 1}. ${books[i]}`);
            }
            break;
        case 2:
            // Lấy ra tên sách ngyoiwf dùng cần tìm
            const newBookName = prompt("Nhập tên cuốn sách mới");

            // Thêm sách mới vào cuối mảng (push())
            books.push(newBookName);

            // In ra thông báo thêm mới thành công
            alert("Thêm mới thành công");
            break;
        case 3:
            // Nhập tên sách cần mượn
            const booktoBorrow = prompt

            // Tìm kiếm sách (index0f())

            // Kiểm tra điều kiện
            if (index !== -1) {
                // In 
            }

            // Nếu tìm thấy sẽ xóa sách khỏi mảng

            // Nếu không tìm thấy sẽ in thông báo không tìm thấy
            break;
        case 4:
            break;            
    }
} while (choice !== 0);