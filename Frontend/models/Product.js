export class Product {
    id;
    name;
    price;
    sale;
    stock;
    image;
    categoryId;
    constructor(name, price, sale, stock, image, categoryId) {
        this.name = name;
        this.price = price;
        this.sale = sale;
        this.stock = stock;
        this.image = image;
        this.categoryId = categoryId;
    }
}
