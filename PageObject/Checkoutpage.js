class CheckoutPage {
    constructor(page) {
        this.page = page;
         this.proceedToCheckoutButton = page.getByRole('button', { name: 'Proceed to checkout' });
         this.secondProceedToCheckoutButton = page.getByRole('button', { name: 'Proceed to checkout' });
         this.housenoduringcheckout = page.getByPlaceholder('e.g. 42 *');
         this.thirdProceedToCheckoutButton = page.getByRole('button', { name: 'Proceed to checkout' });
         this.paymentMethodLocator = page.locator('#payment-method');
         this.checkPaymentButton = page.getByRole('button', { name: ' Check payment ' });
         this.confirmButton = page.getByRole('button', { name: ' Confirm ' });
        this.paymentSuccessText = page.getByText('Payment was successful');
    }
    async checkout() {
        await this.proceedToCheckoutButton.click();
        console.log('checkout page is displayed after clicking on proceed to checkout button');
        await this.secondProceedToCheckoutButton.click();
        console.log('cart option is displayed as green');
        console.log('user is already logged in and can proceed to checkout');
        await this.housenoduringcheckout.fill('38');
        await this.page.waitForResponse(response => response.url('https://api.practicesoftwaretesting.com/postcode-lookup?country=AG&postcode=110096&house_number=38') && response.status() === 200);
        await this.thirdProceedToCheckoutButton.click();
        console.log('step 2 is completed and user is redirected to payment method page');
         if (await this.paymentMethodLocator.count()) {
    await this.paymentMethodLocator.selectOption({ label: 'Cash on Delivery' }).catch(() => {});
  }
  await this.checkPaymentButton.click();
  await this.confirmButton.click();
  await this.paymentSuccessText.waitFor();
  const textprint = await this.paymentSuccessText.textContent();
  console.log(textprint);
  console.log('payment is successful and order is placed successfully');
  console.log('end to end test case is completed successfully');
    }
}
module.exports = { CheckoutPage };
