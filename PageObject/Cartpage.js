class Cartpage {
    constructor(page) {
        this.page = page;
        this.cartLink = page.getByRole('link', { name: 'cart' });
    }
    async cartpage() {
        await this.cartLink.click();
        console.log('cart page is displayed after clicking on cart link');
    }
}
module.exports={Cartpage};