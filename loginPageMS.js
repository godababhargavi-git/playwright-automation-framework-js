class LoginPageMS{
    constructor(page){
        this.page=page;
        this.username=page.locator("#email1");
        this.password=page.locator("#password1");
        this.SignInbutton=page.locator("//button[@type='submit']")
    }

async Openbaseurl(){
    await this.page.goto("https://freelance-learn-automation.vercel.app/login");
}    
async SignIn(){
    await this.username.fill("admin@email.com");
    await this.password.fill("admin@123");
    await this.SignInbutton.click();
}

}
module.exports=LoginPageMS;