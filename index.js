let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true },
    { id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
    { id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];
function findId() {
    let checkId = products.find((product) => product.id === "P03");
    if (!checkId) {
        console.log("Không tìm thấy sản phẩm");
    } else {
        console.log(`id: ${products.id}, name: ${products.name}, price: ${products.price}, category: ${products.category}, inStock: ${products.inStock}`);
    }
}
findId();
function checkAllProducts() {
    let allPriceValid = products.every((product) => product > 0);
    if (!allPriceValid) {
        console.log("Phát hiện sản phẩm chưa cập nhật giá");
    } else {
        console.log("Dữ liệu bảng giá hợp lệ");
    }
}
checkAllProducts();