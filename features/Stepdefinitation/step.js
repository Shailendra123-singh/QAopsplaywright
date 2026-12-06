const { When, Then,Given } = require('@cucumber/cucumber')
const { RegisterPage } = require('../../PageObject/RegisterPage.js');
const { LoginPage } = require('../../PageObject/LoginPage.js');
const { DashboardPage } = require('../../PageObject/DashboardPage.js');
const { searchproduct } = require('../../PageObject/searchproduct.js');
const { Productdetailpage } = require('../../PageObject/Productdetailpage.js');
const { Cartpage } = require('../../PageObject/Cartpage.js');
const { CheckoutPage } = require('../../PageObject/CheckoutPage.js');
const{ expect } =require('@playwright/test');
const playwright = require('playwright');
const { setDefaultTimeout } = require('@cucumber/cucumber');

setDefaultTimeout(100000); // 30 seconds

Given('a user is register page and fill all information and register successfully',  async function () {
  this.registerPage = new RegisterPage(this.page);
   await this.registerPage.goto();
   await this.registerPage.validregister('Shailendra@123456789');
   this.savedEmail = this.registerPage.registeredEmail;
  this.savedPassword = this.registerPage.registeredPassword;
});
When('User login with valid credentials',  async function () {

  const loginPage = new LoginPage(this.page);
    await loginPage.validlogin(this.savedEmail, this.savedPassword);
});
Then('User redirected to the home page',  async function () {
  const dashboardPage = new DashboardPage(this.page);
    await dashboardPage.dashboardfunction();
});


Then('User search the product and click on the product', async function () {
  const searchProduct = new searchproduct(this.page);
    await searchProduct.productlist();
});

Then('User redirected to the product detail page and add to cart the product', async function () {
  const productDetailPage = new Productdetailpage(this.page);
    await productDetailPage.addToCart();
});

Then('User redirected to the cart page and click on checkout button', async function () {
  const cartPage = new Cartpage(this.page);
    await cartPage.cartpage();
});


When('order placed successfully and end to end scenario completed', async function () {
  const checkoutPage = new CheckoutPage(this.page);
  await checkoutPage.checkout();
});
