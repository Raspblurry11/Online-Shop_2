//ข้อมูลสินค้า
const products = [ 
	{ id: 1, name: "โน็ตบุ๊ค", price: 15000, img: "https://via.placeholder.com/200"},
	{ id: 2, name: "สมาร์ทดฟน", price: 8000,  img: "https://via.placeholder.com/200"},
	{ id: 3, name: "หูฟังไร้สาย", price: 1200,  img: "https://via.placeholder.com/200"},
];

let cart = [];
let orders = [];

//แสดงสินค้า
function loadProducts() {
	const productList = document.getElementById("Product-list");
	products.innerHTML = " ";
	products.forEach(p => {
		const div = document.createElement("div");
		div.className = "product";
		div.innerHTML = `
		<img src=${p.img}" alt="${p.name}">
		<h3>${p.name}</h3>
		<p>${p.price}บาท</p>
		<button class="add-btn" onclick="addToCart(${p.id})"เพิ่มลงตะกร้า</buttom>
		`;
		productList.appendChild(dic);
	});
}

//เพิ่มลงในตะกร้า
function addToCart(id) {
	const product = products.find(p => p.id === id);
	cart.push(product);
	renderCart();
}

//แสดงตะกร้า
function renderCart() {
const cartList = document.getElementById("cart-List");
cartList.innerHTML = " ";
let total = 0;
cart.forEach((item, index) => {
	total += item.price;
	const li = document.createElement("li");
	li.textContent = `${item.name} - ${item.price}บาท`;
	cartList.appendChild(li);
});
document.getElementById("cart-total").textContent = total;
}

//สั่งซื้อ
function chexlout() {
	if (cart.length === 0) {
	alert("ตะกร้าว่าง!");
	return;
	}
	order.push([...cart]);
	cart = [];
	rendrCart();
	renderOrders();
	alert("คำสั่งซื้อสำเร็จ");
}

//แสดงคำสั่งซื้อ
function renderOrders() {
	const orderList = document.getElementById("order-list");
	orderList.innerHtml = " ";
	orders.forEach((order, idx) => {
		const li = document.createElement("li");
		li.textContent = `คำสั่งซื้อ#${idx + 1} - ${order.length}รายการ`;
		orderList.appendChild(li);
	});
}

//การเปลี่ยนSection
function showSection(sectionId) {
	document.querySelectorAll("main section").foreach(sec => sec.classList.remove("active"));
	document,getElementById(sectionID).classList.add("active");
}

//ฌฆลดตินเริ่ม
window.onload = () => {
	loadProducts();
};