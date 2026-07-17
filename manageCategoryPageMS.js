class ManageCategoryPage {
    constructor(page,categoryName,updatedCategoryName) {
        this.page = page;
        this.categoryName=categoryName;
        this.updatedCategoryName=updatedCategoryName;
        this.title= page.locator("//h1[text()='Manage Categories']");
        this.addCategoryButton =  page.locator("//button[text()='Add New Category ']")
        this.categoryNamelocator= page.locator(`//tr/td[text()='${categoryName}']`);
        this.updatedcategoryNamelocator= page.locator(`//tr/td[text()='${updatedCategoryName}']`)
        this.updateCategoryButton = page.locator(`//td[text()='${categoryName}']/following-sibling::td[2]/button`);
        this.deleteCategoryButton = page.locator(`//tr[td[text()='${updatedCategoryName}']]//button[text()='Delete ']`);
        this.deleteConfirmationButton = page.locator("//button[@class='action-btn'][normalize-space()='Delete']");
    }

    async addCategory() {
        this.page.once('dialog',async dialog=>{
         await dialog.accept(this.categoryName);
         });
      await  this.addCategoryButton.click();
     }

    async updateCategory() {

      this.page.once('dialog',async dialog1=>{
         await dialog1.accept(this.updatedCategoryName);
         });
     await this.updateCategoryButton.click();
     await this.page.waitForLoadState("networkidle");
     }

     async deleteCategory(categoryName) {

      this.deleteCategoryButton.click();
      await this.deleteConfirmationButton.click();
      
     }
}


module.exports = ManageCategoryPage;