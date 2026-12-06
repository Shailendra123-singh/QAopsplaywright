const{ expect } =require('@playwright/test');
class DashboardPage {
    constructor(page) {
        this.page = page;
        this.homeLink = this.page.getByRole('link', { name: 'Home' });
        this.taResults = this.page.locator('.ta-results.list-group.ng-star-inserted');
    }
    async dashboardfunction() {
        console.log('profile page is displayed after login');
        await this.homeLink.click();
        await this.page.waitForURL('https://practicesoftwaretesting.com/');
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/');
          console.log('dashboard is displayed after clicking on home link');
    
    }
}
module.exports={DashboardPage};
