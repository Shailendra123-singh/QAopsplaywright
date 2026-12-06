const{ expect } =require('@playwright/test');
class RegisterPage {
     
    constructor(page) {
        this.page = page;
       this.registerLink = page.locator('[data-test="register-link"]'); 
       this.firstname=page.getByPlaceholder('First name *');
       this.lastname=page.getByPlaceholder('Your last name *');
       this.dateOfBirth=page.getByPlaceholder('YYYY-MM-DD');
       this.countrySelect = page.locator('#country');
       this.postcode = page.getByPlaceholder('Your Postcode *');
       this.houseNumber = page.getByPlaceholder('e.g. 42 *');
       this.phone = page.getByPlaceholder('Your phone *');
       this.email = page.getByPlaceholder('Your email *');
       this.password = page.getByPlaceholder('Your password');
       this.registerButton = page.getByRole('button', { name: 'Register '});
       this.registeredEmail = '';
        this.registeredPassword = '';

    }   
    async goto() {
        await this.page.goto("https://practicesoftwaretesting.com/auth/login");
    }
    async validregister(password = 'Shailendra@123456789') {
        const uniqueEmail = `test_${Date.now()}@mailinator.com`;
        this.registeredEmail = uniqueEmail;
        this.registeredPassword = password;
        await this.registerLink.click();
        await this.firstname.click();
        await this.firstname.fill('name');
        await this.lastname.click();
        await this.lastname.fill('last');
        await this.dateOfBirth.click();
        await this.dateOfBirth.fill('1998-02-01');
        if (await this.countrySelect.count()) {
        await this.countrySelect.selectOption({ label: 'India' }).catch(() => {});}
        await this.postcode.click();
        await this.postcode.fill('110096');
        await this.houseNumber.click();
        await this.houseNumber.fill('42');
        await this.page.waitForResponse(response => response.url('https://api.practicesoftwaretesting.com/postcode-lookup?country=AG&postcode=110096&house_number=42') && response.status() === 200);
         await this.phone.click();
        await this.phone.fill('9394939399');
        await this.email.click();
        await this.email.fill(uniqueEmail);
        await this.password.click();
        await this.password.fill(password);
        console.log('all mandatory fields are filled by user');
        await this.registerButton.click();
        console.log(`Registration successful for ${uniqueEmail}`);
        await this.page.waitForURL('https://practicesoftwaretesting.com/auth/login');
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/auth/login');
    }
}
module.exports={RegisterPage};

  

  
  
  

 
