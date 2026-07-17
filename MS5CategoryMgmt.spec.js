const {test,expect}= require("playwright/test");
const LoginPageMS = require('../pages/loginPageMS.js');
const HomepageMS=require('../pages/homePageMS.js');
const ManageCategoryPageMs=require('../pages/manageCategoryPageMS.js')
test("CategoryMgmt",async function({page})
{
 const LoginPage=new LoginPageMS(page);
 const HomePage=new HomepageMS(page);

 await page.goto("https://freelance-learn-automation.vercel.app/login");
 await LoginPage.SignIn();

 const [manageCategory]=await Promise.all ([
    page.context().waitForEvent('page'),
    HomePage.GoToManageCategories()
 ]);

  const ManageCategoryPage= new ManageCategoryPageMs(manageCategory,"Faah","C")
  
  const title= await ManageCategoryPage.title.textContent();

 await expect(title).toBe("Manage Categories")

 await ManageCategoryPage.addCategory();

 await expect(ManageCategoryPage.categoryNamelocator).toBeVisible();

 await ManageCategoryPage.updateCategory();
 
 await expect(ManageCategoryPage.updatedcategoryNamelocator).toBeVisible();
  
 await ManageCategoryPage.deleteCategory();

 await expect(ManageCategoryPage.updatedcategoryNamelocator).not.toBeVisible();

})