class searchproduct {
    constructor(page) {
        this.page = page;
        this.allproductlist = page.locator('.col-md-9');
        this.productfilterandclick = this.allproductlist.filter({ hasText: ' Claw Hammer with Shock Reduction Grip ' });
    }
    async productlist() {
        await this.productfilterandclick.click();
        console.log('product is clicked and redirected to product details page');
    }
}
module.exports={searchproduct};