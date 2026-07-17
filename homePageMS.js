class HomePageMS {
    
 constructor(page) {
     this.page=page;
     this.courseCard=page.locator("//div[@class ='course-card row']")   ;
     this.footer=page.locator("//div[@class='social-btns']/a");
     this.menu=page.locator("//img[@alt='menu']");
     this.logout=page.locator("//button[normalize-space()='Sign out']");
     this.manage=page.locator("//span[normalize-space()='Manage']") ;
     this.manageCourses=page.getByText('Manage Courses') ;
     this.manageCategory=page.getByText('Manage Categories') ;
}

async GoToManageCourses(){
    await this.manage.hover();
    await this.manageCourses.click();

}

async GoToManageCategories(){
    await this.manage.hover();
    await this.manageCategory.click();
}

async logoutfromapplication() {
    await this.page.click(this.menu);
    await this.page.click(this.logout);
   
}   
  
}
module.exports=HomePageMS;   