 class Productdetailpage {
    constructor(page) {
        this.page = page;
        this.addToCartButton = page.getByRole('button', { name: 'Add to cart ' });
    }
    async addToCart() {
        await this.addToCartButton.click();
        console.log('product is added to cart successfully');
    }
 
}
module.exports={Productdetailpage};