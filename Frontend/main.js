//header
// HEADER
const header = document.createElement("header");
header.className = "main-header";
header.innerHTML = `
    <div class="header-container">
        <!-- LOGO -->
        <div class="logo">
            <a href="index.html">BEE</a>
        </div>

        <!-- MENU -->
        <nav class="nav">
            <ul>
                <li><a href="index.html">Trang chủ</a></li>
                <li><a href="products.html">Sản phẩm</a></li>
                <li><a href="about.html">Giới thiệu</a></li>
                <li><a href="contact.html">Liên hệ</a></li>
            </ul>
        </nav>

        <!-- ACTION -->
        <div class="header-actions">
            <a href="cart.html" class="icon">🛒</a>
            <a href="login.html" class="icon">👤</a>
        </div>
    </div>
`;
document.body.insertAdjacentElement('afterbegin', header);
//trang chủ
let res = await fetch('http://localhost:3000/products?categoryId=1&_limit=4');
let data = await res.json();
console.log(data);
let productCate1 = document.getElementById('products-cate1');
data.forEach((product) => {
    productCate1?.insertAdjacentHTML('beforeend', `
            <div class="product">
                <img src="${product.image}"/>
                <a href="detail.html?id=${product.id}"><h3>${product.name}</h3></a>
                <p>Giá :${product.price}</p>
                <p>Giá KM :${product.sale}</p>
                <button>Mua ngay</button>
            <div>
        `);
});
let res2 = await fetch('http://localhost:3000/products?categoryId=2&_limit=4');
let data2 = await res2.json();
console.log(data2);
let productCate2 = document.getElementById('products-cate2');
data2.forEach((product) => {
    productCate2?.insertAdjacentHTML('beforeend', `
            <div class="product">
                <img src="${product.image}"/>
                <a href="detail.html?id=${product.id}"><h3>${product.name}</h3></a>
                <p>Giá :${product.price}</p>
                <p>Giá KM :${product.sale}</p>
                <button>Mua ngay</button>
            <div>
        `);
});
//trang chi tiet sản phẩm
let detailDiv = document.getElementById('product-detail');
if (detailDiv) {
    let params = new URLSearchParams(window.location.search);
    let id = params.get('id');
    if (id) {
        let resDetail = await fetch(`http://localhost:3000/products/${id}`);
        let productDetail = await resDetail.json();
        console.log(productDetail);
        detailDiv.insertAdjacentHTML('beforeend', `       
            <div class="product-detail">
    <img src="${productDetail.image}" alt="${productDetail.name}" />

    <div>
        <h2>${productDetail.name}</h2>

        <div>
            <span class="price-original">${productDetail.price}</span>
            <span class="price-sale">${productDetail.sale}</span>
            ${productDetail.sale < productDetail.price ? '<span class="sale-badge">-' + Math.round((1 - productDetail.sale / productDetail.price) * 100) + '%</span>' : ''}
        </div>

        <p class="stock-info ${productDetail.stock <= 5 ? 'low' : ''}">
            Còn ${productDetail.stock} sản phẩm
        </p>

        <div class="quantity-wrapper">
            <label for="quantity-input">Số lượng:</label>
            <input type="number" min="1" max="${productDetail.stock}" value="1" id="quantity-input" />
        </div>

        <button onclick="addToCart(${productDetail.id})">Thêm vào giỏ hàng</button>
    </div>
</div>
        `);
    }
}
// trang thêm vào giỏ hàng
window.addToCart = async function (id) {
    let quantityInput = document.getElementById('quantity-input');
    let quantity = quantityInput.value;
    let res = await fetch(`http://localhost:3000/products/${id}`);
    let product = await res.json();
    let cartItem = {
        productId: id,
        name: product.name,
        price: product.price,
        sale: product.sale,
        image: product.image,
        quantity: quantity
    };
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    let existtingItem = cart.find((item) => item.productId === id);
    if (existtingItem) {
        existtingItem.quantity += quantity;
    }
    else {
        cart.push(cartItem);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Đã thêm vào giỏ hàng');
};
// show gior hangf ra
let cartContainer = document.getElementById('cart-container');
if (cartContainer) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Giỏ hàng của bạn đang trống.</p>';
    }
    else {
        let cartBody = document.getElementById('cart-body');
        let html = '';
        cart.forEach(item => {
            html += `
            <tr>
                <td>${item.name}</td>
                <td><img src="${item.image}" alt="${item.name}" width="100"></td>
                <td>${item.price}</td>
                <td>${item.sale}</td>
                <td>${item.quantity}</td>
                <td>${item.quantity * item.sale}</td>
            </tr>
            `;
        });
        cartBody.innerHTML += html;
    }
}
// trang sp
let productDiv = document.getElementById('all-products');
if (productDiv) {
    let res = await fetch('http://localhost:3000/products');
    let data = await res.json();
    data.forEach((product) => {
        productDiv?.insertAdjacentHTML('beforeend', `
            <div class="product">
                <img src="${product.image}"/>
                <a href="detail.html?id=${product.id}"><h3>${product.name}</h3></a>
                <p>Giá :${product.price}</p>
                <p>Giá KM :${product.sale}</p>
                <button>Mua ngay</button>
            </div>
        `);
    });
}
// đăng ký đăng nhập
const registerForm = document.getElementById("register-form");
if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const password = document.getElementById("password")
            .value;
        const confirm = document.getElementById("password-confirm").value;
        if (password !== confirm)
            return alert("Mật khẩu không khớp");
        const res = await fetch("http://localhost:3000/users");
        const users = await res.json();
        if (users.some((u) => u.email === email))
            return alert("Email đã tồn tại");
        await fetch("http://localhost:3000/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        alert("Đăng ký thành công!");
        window.location.href = "login.html";
    });
}
const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const password = document.getElementById("password")
            .value;
        const res = await fetch("http://localhost:3000/users");
        const users = await res.json();
        const user = users.find((u) => u.email === email && u.password === password);
        if (user) {
            alert("Đăng nhập thành công!");
            window.location.href = "index.html";
        }
        else {
            alert("Email hoặc mật khẩu không đúng");
        }
    });
}
// FOOTER
// =======================
const footer = document.createElement("footer");
footer.className = "footer";
footer.innerHTML = `
    

<div class="footer-container">
        <div class="footer-col">
            <h3>BEE</h3>
            <p>Chuyên cung cấp sản phẩm chất lượng cao, giá tốt, dịch vụ tận tâm.</p>
        </div>

        <div class="footer-col">
            <h4>Danh mục</h4>
            <ul>
                <li>Nhẫn</li>
                <li>Dây chuyền</li>
                <li>Vòng tay</li>
                <li>Khuyên tai</li>
            </ul>
        </div>

        <div class="footer-col">
            <h4>Hỗ trợ</h4>
            <ul>
                <li>Chính sách đổi trả</li>
                <li>Bảo hành</li>
                <li>Hướng dẫn mua hàng</li>
                <li>Câu hỏi thường gặp</li>
            </ul>
        </div>

        <div class="footer-col">
            <h4>Liên hệ</h4>
            <ul>
                <li>📍 Hà Nội</li>
                <li>📞 0123 456 789</li>
                <li>✉️ contact@beework.vn</li>
            </ul>
        </div>
    </div>

    <div class="footer-bottom">
        © 2026 BEEWORK. All rights reserved.
    </div>
`;
document.body.insertAdjacentElement('beforeend', footer);
export { res };
