import { Product } from "./models/Product";

//header
// HEADER
const header: HTMLElement = document.createElement("header");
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
let res: Response = await fetch('http://localhost:3000/products?categoryId=1&_limit=4');
let data: Array<Product> = await res.json();

console.log(data);

let productCate1: Element | null = document.getElementById('products-cate1');
data.forEach((product: Product) => {
    productCate1?.insertAdjacentHTML('beforeend',
        `
            <div class="product">
                <img src="${product.image}"/>
                <a href="detail.html?id=${product.id}"><h3>${product.name}</h3></a>
                <p>Giá :${product.price}</p>
                <p>Giá KM :${product.sale}</p>
                <button>Mua ngay</button>
            <div>
        `)
})

let res2: Response = await fetch('http://localhost:3000/products?categoryId=2&_limit=4');
let data2: Array<Product> = await res2.json();

console.log(data2);

let productCate2: Element | null = document.getElementById('products-cate2');
data2.forEach((product: Product) => {
    productCate2?.insertAdjacentHTML('beforeend',
        `
            <div class="product">
                <img src="${product.image}"/>
                <a href="detail.html?id=${product.id}"><h3>${product.name}</h3></a>
                <p>Giá :${product.price}</p>
                <p>Giá KM :${product.sale}</p>
                <button>Mua ngay</button>
            <div>
        `)
})

//trang chi tiet sản phẩm
let detailDiv: Element | null = document.getElementById('product-detail');
if (detailDiv) {
    let params: URLSearchParams = new URLSearchParams(window.location.search);
    let id: string | null = params.get('id');
    if (id) {
        let resDetail: Response = await fetch(`http://localhost:3000/products/${id}`);

        let productDetail: Product = await resDetail.json();
        console.log(productDetail);
        detailDiv.insertAdjacentHTML('beforeend',
            `       
            <div class="product-detail">
    <img src="${productDetail.image}" alt="${productDetail.name}" />

    <div>
        <h2>${productDetail.name}</h2>

        <div>
            <span class="price-original">${productDetail.price}</span>
            <span class="price-sale">${productDetail.sale}</span>
            ${productDetail.sale < productDetail.price ? '<span class="sale-badge">-'+Math.round((1 - productDetail.sale/productDetail.price)*100)+'%</span>' : ''}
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
        `)
    }
}
// trang thêm vào giỏ hàng
(window as any).addToCart = async function (id: number) {
    let quantityInput = document.getElementById('quantity-input') as HTMLInputElement;
    let quantity = quantityInput.value;
    let res: Response = await fetch(`http://localhost:3000/products/${id}`);
    let product: Product = await res.json();

    let cartItem = {
        productId:id,
        name : product.name,
        price: product.price,
        sale: product.sale,
        image: product.image,
        quantity:quantity
    };

    let cart : Array<any> = JSON.parse(localStorage.getItem('cart') || '[]');
    let existtingItem = cart.find((item) => item.productId === id);
    if(existtingItem){
        existtingItem.quantity += quantity; 
    } else {
        cart.push(cartItem);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Đã thêm vào giỏ hàng');
};

// show gior hangf ra
let cartContainer: Element | null = document.getElementById('cart-container');
if (cartContainer) {
    let cart: Array<any> = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length===0) {
        cartContainer.innerHTML = '<p>Giỏ hàng của bạn đang trống.</p>';
    }else {
        let cartBody = document.getElementById('cart-body') as HTMLBodyElement
        let html = '';
        cart.forEach(item=>{
            html += `
            <tr>
                <td>${item.name}</td>
                <td><img src="${item.image}" alt="${item.name}" width="100"></td>
                <td>${item.price}</td>
                <td>${item.sale}</td>
                <td>${item.quantity}</td>
                <td>${item.quantity * item.sale}</td>
            </tr>
            `})
            cartBody.innerHTML += html;
    }
}

// trang sp
let productDiv: Element | null = document.getElementById('all-products');
if (productDiv) {
    let res: Response = await fetch('http://localhost:3000/products');
    let data: Array<Product> = await res.json();

    data.forEach((product: Product) => {
        productDiv?.insertAdjacentHTML('beforeend',
            `
            <div class="product">
                <img src="${product.image}"/>
                <a href="detail.html?id=${product.id}"><h3>${product.name}</h3></a>
                <p>Giá :${product.price}</p>
                <p>Giá KM :${product.sale}</p>
                <button>Mua ngay</button>
            </div>
        `)
    })
}


// đăng ký đăng nhập

const registerForm = document.getElementById("register-form");
if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = (document.getElementById("email") as HTMLInputElement).value;
        const password = (document.getElementById("password") as HTMLInputElement)
            .value;
        const confirm = (
            document.getElementById("password-confirm") as HTMLInputElement
        ).value;

        if (password !== confirm) return alert("Mật khẩu không khớp");

        const res = await fetch("http://localhost:3000/users");
        const users = await res.json();
        if (users.some((u: any) => u.email === email))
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
        const email = (document.getElementById("email") as HTMLInputElement).value;
        const password = (document.getElementById("password") as HTMLInputElement)
            .value;

        const res = await fetch("http://localhost:3000/users");
        const users = await res.json();
        const user = users.find(
            (u: any) => u.email === email && u.password === password,
        );

        if (user) {
            alert("Đăng nhập thành công!");
            window.location.href = "index.html";
        } else {
            alert("Email hoặc mật khẩu không đúng");
        }
    });
}

// FOOTER
// =======================
const footer: HTMLElement = document.createElement("footer");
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