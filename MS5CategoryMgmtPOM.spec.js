const {expect}= require("playwright/test");
const {test}= require('../fixtures/basewithauthfixture.js')

const ManageCategoryPageMs=require('../pages/manageCategoryPageMS.js')
test("CategoryMgmt",async ({page,authenticatedpage,homepage})=>
{

/*5.	End-to-End: Category Management :
•	After signing in, click Manage Category, which opens in a new tab/window.
•	Switch to the new tab and click New Category.
•	Handle the JavaScript alert to input a new category name.
•	Update the category name in the table, verify the change, and then delete the category.

*/

  await expect(authenticatedpage).toHaveTitle(/Courses/);

 const [manageCategory]=await Promise.all ([
    page.context().waitForEvent('page'),
    homepage.GoToManageCategories()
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