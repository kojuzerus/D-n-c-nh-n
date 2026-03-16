export class Product{
    id?: number;
    name: string;
    price: number;
    sale: number;
    stock: number;
    image: string;
    categoryId: number;
    constructor(name: string,price: number, sale: number,stock: number, image: string,categoryId: number){
        this.name = name;
        this.price = price;
        this.sale = sale;
        this.stock = stock;
        this.image = image;
        this.categoryId = categoryId;
    }
}