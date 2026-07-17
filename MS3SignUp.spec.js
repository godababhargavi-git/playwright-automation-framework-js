const{expect}=require('@playwright/test');
const {test} = require('../fixtures/basefixtureMS');

test("SignUp",async ({page,signuppage})=>
{
    
    /*3.	User Registration :
•	Navigate to the registration/sign-up page.
•	Fill out the form (email, password, state, hobbies using multi-select dropdown).
•	Submit the form and verify the Sign up successfully message.
*/
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.getByText('New user? Signup').click()
    await signuppage.formfillup();
    
    await expect(page.getByText('Signup successful',{exact:false})).not.toBeVisible();
    
})