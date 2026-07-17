class ManageCoursePageMS {
    constructor(page){
        this.page=page;
        this.addCourseButton=page.getByText('Add New Course');
        this.thumbnail=page.locator('#thumbnail');
        this.courseName=page.locator('#name');
        this.courseDescription=page.locator("#description");
        this.instructorName=page.locator("#instructorNameId");
        this.coursePrice=page.locator("#price");
        this.chooseStartDate=page.locator("//input[@name='startDate']");
        this.currentMonthYear=page.locator("//div[@class='react-datepicker__current-month']");
        this.chooseEndDate=page.locator("//input[@name='endDate']");
        this.nextMonthButton=page.locator("//button[@aria-label='Next Month']");
        this.previousMonthButton=page.locator("//button[@aria-label='Previous Month']");
        this.selectCategoryButton=page.getByText('Select Category');
        this.selectCategoryOption=page.locator("//button[normalize-space()='Java']")
        this.saveButton=page.getByRole('button', { name: 'Save' });
    }

    async addNewCourse(coursename){
        await this.addCourseButton.click();
       
        await this.courseName.fill(coursename);
        await this.courseDescription.fill("PlayWright is a Node.js library to automate Chromium, Firefox and WebKit with a single API.");
        await this.instructorName.fill("Mukesh");
        await this.coursePrice.fill("1000");
        await this.selectCategoryButton.click();
        await this.selectCategoryOption.click();
      

    }
    async uploadThumbnail(filePath) {
        await this.thumbnail.setInputFiles(filePath);
    }
    async selectDate(datelocator,date){
        
       await datelocator.click();
       const displayeddate_text = await this.currentMonthYear.textContent(); 

       let displayeddate = new Date(displayeddate_text);

       console.log(displayeddate);
       console.log(date );

       while (displayeddate.getMonth() !== date.getMonth() ||displayeddate.getFullYear() !== date.getFullYear()) 
        {
         if (displayeddate < date) {
         await this.nextMonthButton.click();
          } else if (displayeddate > date) {
         await this.previousMonthButton.click();
         }
         const updatedmonthText = await this.currentMonthYear.textContent();
         displayeddate = new Date(updatedmonthText);
        }

       const dd = date.getDate();
       await this.page.locator(`//div[@role="option"][@aria-disabled="false"][text()="${dd}"]`).click();
    
       const selectedDateValue = await datelocator.inputValue();
       console.log("Selected Date:", selectedDateValue);
    }

    async saveCourse(){
       await this.saveButton.click();
    } 
}
module.exports=ManageCoursePageMS;