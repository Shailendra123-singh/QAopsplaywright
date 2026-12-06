const{ expect } =require('@playwright/test');
class LoginPage {
    constructor(page) {
        this.page = page;
        this.email = this.page.getByPlaceholder('Your email');
        this.password = this.page.getByPlaceholder('Your password');
        this.loginButton = this.page.getByRole('button', { name: 'Login' });
    }

    async validlogin(email, password) {

        await this.email.click();
        await this.email.fill(email);
        await this.password.click();
        await this.password.fill(password);
        await this.loginButton.click();
        console.log('Login successful');
        await this.page.waitForURL('https://practicesoftwaretesting.com/account');
        
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/account');
    }
}


module.exports={LoginPage};


 