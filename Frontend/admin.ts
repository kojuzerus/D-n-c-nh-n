import { Product } from "./models/Product";

let productTable: Element | null = document.getElementById('product-body');
if (productTable) {
    let res: Response = await fetch('http://localhost:3000/products');
    let data: Array<Product> = await res.json();
    data.forEach((product: Product) => {
        productTable.insertAdjacentHTML('beforeend',
            `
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
            
            
            `)
    })
}
//chuc nang them san pham
const addProductBtn = document.getElementById('add-product-btn');
const productForm = document.getElementById('product-form');
let currentEditId: string | null = null;
if (addProductBtn && productForm) {
    addProductBtn.addEventListener('click', () => {
        productForm.style.display = 'block';
    })
}

if (productForm) {
    productForm.addEventListener('submit', async (event) => {
        event.preventDefault(); // ngan chan viec reload trang
        const nameInput = document.getElementById('product-name') as HTMLInputElement;
        const priceInput = document.getElementById('product-price') as HTMLInputElement;
        const saleInput = document.getElementById('product-discounted-price') as HTMLInputElement;
        const quantityInput = document.getElementById('product-quantity') as HTMLInputElement;
        const imageInput = document.getElementById('product-image') as HTMLInputElement;
        const categoryInput = document.getElementById('product-categoryId') as HTMLInputElement;
        
        const productData: Product = {
            name:nameInput.value,
            price:parseInt(priceInput.value),
            sale:parseInt(saleInput.value),
            image:imageInput.value,
            stock:parseInt(quantityInput.value),
            categoryId:parseInt(categoryInput.value)
        }
        if(currentEditId) {
            const res: Response = await fetch(`http://localhost:3000/products/${currentEditId}`,{
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });
                if (res.ok) {
                    alert('Sửa sản phẩm thành công');
                }else{
                    alert('Sửa sản phẩm thất bại');
                }
        } else {const res: Response = await fetch('http://localhost:3000/products',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });
                if (res.ok) {
                    alert('Thêm sản phẩm thành công');
                }else{
                    alert('Thêm sản phẩm thất bại');
                }
        }
    })
}

// chuc nang xoa san pham
productTable?.addEventListener('click', async (event) => {
    const target = event.target as HTMLElement;
    if(target.classList.contains('delete-button')) {
        const productId = target.getAttribute('data-id');
        if(productId) {
            const res: Response = await fetch(`http://localhost:3000/products/${productId}`,{
                method: 'DELETE'
            });
            if(res.ok) {
                alert('Xóa sản phẩm thành công');
            }else{
                alert('Xóa sản phẩm thất bại')
            }
        }
            }
    
        })
        
// chức năng sửa sản phẩm
productTable?.addEventListener('click', async (event) => {
    const target = event.target as HTMLElement;
    if(target.classList.contains('edit-button')) {
        const productId = target.getAttribute('data-id');
        if(productId) {
            currentEditId = productId;
             const res: Response = await fetch(`http://localhost:3000/products/${productId}`);
            const product : Product = await res.json()
            
            const nameInput = document.getElementById('product-name') as HTMLInputElement;
            const priceInput = document.getElementById('product-price') as HTMLInputElement;
            const saleInput = document.getElementById('product-discounted-price') as HTMLInputElement;
            const quantityInput = document.getElementById('product-quantity') as HTMLInputElement;
            const imageInput = document.getElementById('product-image') as HTMLInputElement;
            const categoryIdInput = document.getElementById('product-categoryId') as HTMLInputElement;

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
                 
   


export { };