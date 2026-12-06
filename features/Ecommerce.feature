Feature: Ecommerce validation
    Scenario:  End to End scenario for Ecommerce application
    Given a user is register page and fill all information and register successfully
    When User login with valid credentials
    Then User redirected to the home page
    Then User search the product and click on the product
    Then User redirected to the product detail page and add to cart the product
    Then User redirected to the cart page and click on checkout button    
    When order placed successfully and end to end scenario completed

   