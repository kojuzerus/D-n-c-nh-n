let productTable = document.getElementById('product-body');
if (productTable) {
    let res = await fetch('http://localhost:3000/products');
    let data = await res.json();
    // populate table
    data.forEach((product) => {
        productTable.insertAdjacentHTML('beforeend', `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>
                    <img src="${product.image}" width="100" height="100"/>
                </td>
                <td>${product.price}</td>
                <td>${product.sale}</td>
                <td>${product.stock}</td>
                <td>
                <button class="edit-button" data-id="${product.id}">Sửa</button>
                <button class="delete-button" data-id="${product.id}">Xóa</button>
                </td>

            </tr>
            
            
            `);
    });
    // compute and render stats
    try {
        const totalProducts = data.length;
        const totalInventory = data.reduce((sum, p) => sum + (Number(p.stock) || 0), 0);
        const [catsRes, usersRes] = await Promise.all([
            fetch('http://localhost:3000/categories'),
            fetch('http://localhost:3000/users')
        ]);
        const categories = catsRes.ok ? await catsRes.json() : [];
        const users = usersRes.ok ? await usersRes.json() : [];
        const totalCategories = Array.isArray(categories) ? categories.length : 0;
        const totalUsers = Array.isArray(users) ? users.length : 0;
        const elTotalProducts = document.getElementById('total-products');
        const elTotalInventory = document.getElementById('total-inventory');
        const elTotalCategories = document.getElementById('total-categories');
        const elTotalUsers = document.getElementById('total-users');
        if (elTotalProducts) elTotalProducts.textContent = String(totalProducts);
        if (elTotalInventory) elTotalInventory.textContent = String(totalInventory);
        if (elTotalCategories) elTotalCategories.textContent = String(totalCategories);
        if (elTotalUsers) elTotalUsers.textContent = String(totalUsers);
    }
    catch (e) {
        console.error('Error loading admin stats', e);
    }
}
//chuc nang them san pham
const addProductBtn = document.getElementById('add-product-btn');
const productForm = document.getElementById('product-form');
let currentEditId = null;
if (addProductBtn && productForm) {
    addProductBtn.addEventListener('click', () => {
        productForm.style.display = 'block';
    });
}
if (productForm) {
    productForm.addEventListener('submit', async (event) => {
        event.preventDefault(); // ngan chan viec reload trang
        const nameInput = document.getElementById('product-name');
        const priceInput = document.getElementById('product-price');
        const saleInput = document.getElementById('product-discounted-price');
        const quantityInput = document.getElementById('product-quantity');
        const imageInput = document.getElementById('product-image');
        const categoryInput = document.getElementById('product-categoryId');
        const productData = {
            name: nameInput.value,
            price: parseInt(priceInput.value),
            sale: parseInt(saleInput.value),
            image: imageInput.value,
            stock: parseInt(quantityInput.value),
            categoryId: parseInt(categoryInput.value)
        };
        if (currentEditId) {
            const res = await fetch(`http://localhost:3000/products/${currentEditId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(productData)
            });
            if (res.ok) {
                alert('Sửa sản phẩm thành công');
            }
            else {
                alert('Sửa sản phẩm thất bại');
            }
        }
        else {
            const res = await fetch('http://localhost:3000/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(productData)
            });
            if (res.ok) {
                alert('Thêm sản phẩm thành công');
            }
            else {
                alert('Thêm sản phẩm thất bại');
            }
        }
    });
}
// chuc nang xoa san pham
productTable?.addEventListener('click', async (event) => {
    const target = event.target;
    if (target.classList.contains('delete-button')) {
        const productId = target.getAttribute('data-id');
        if (productId) {
            const res = await fetch(`http://localhost:3000/products/${productId}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                alert('Xóa sản phẩm thành công');
            }
            else {
                alert('Xóa sản phẩm thất bại');
            }
        }
    }
});
// chức năng sửa sản phẩm
productTable?.addEventListener('click', async (event) => {
    const target = event.target;
    if (target.classList.contains('edit-button')) {
        const productId = target.getAttribute('data-id');
        if (productId) {
            currentEditId = productId;
            const res = await fetch(`http://localhost:3000/products/${productId}`);
            const product = await res.json();
            const nameInput = document.getElementById('product-name');
            const priceInput = document.getElementById('product-price');
            const saleInput = document.getElementById('product-discounted-price');
            const quantityInput = document.getElementById('product-quantity');
            const imageInput = document.getElementById('product-image');
            const categoryIdInput = document.getElementById('product-categoryId');
            nameInput.value = product.name;
            priceInput.value = product.price.toString();
            saleInput.value = product.sale.toString();
            quantityInput.value = product.stock.toString();
            imageInput.value = product.image;
            categoryIdInput.value = product.categoryId.toString();
            productForm.style.display = 'block';
        }
    }
});
export {};
