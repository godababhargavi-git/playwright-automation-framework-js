const { expect } = require('@playwright/test');
const { test } = require('../fixtures/basefixtureMS');
test("Verify Title and Footer",async ({page,loginpage,homepage})=>
{
    /*1.	Basic Smoke Check:
•	Navigate to the application. "Learn Automation Courses"
•	Verify the page title includes the word courses.
•	Confirm the count of available courses is greater than zero.
•	Verify that footer icons are present (count > 0).
*/
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    const title= await page.title();
    console.log("Title of the page is: "+ title)
    await expect(title).toContain("Courses")

    await loginpage.SignIn();

    await page.waitForLoadState('networkidle');
    const courseCount = await homepage.courseCard.count();
    const footerCount = await homepage.footer.count();
    await expect(courseCount).toBeGreaterThan(0);
    await expect(footerCount).toBeGreaterThan(0);
    

   

    
    
   /* This Below code is without POM and is commented as we are using POM in this test case
   const course= await page.locator("//div[@class ='course-card row']");
    await page.waitForLoadState('networkidle');
    const courseCount= await course.count();    
   await expect(courseCount).toBeGreaterThan(0); 
   console.log("Total number of courses are: "+ courseCount) 

   const footer= await page.locator("//div[@class='social-btns']/a");
   await page.waitForLoadState('networkidle');
   const footerCount= await footer.count();    
   await expect(footerCount).toBeGreaterThan(0); 
   console.log("Total number of footer links are: "+ footerCount) */
    

})  