class SignUppageMS {

    constructor(page) {

        this.page=page;
        this.name=page.getByPlaceholder('Name');
        this.email=page.getByPlaceholder('Email');
        this.password= page.getByPlaceholder('Password');
        this.interests=page.getByRole('checkbox',{name:'X'});
        this.gender=page.locator("//input[@id='gender2']");
        this.state=page.locator("#state");
        this.hobbies = page.locator("#hobbies");
        this.signupbutton=page.getByRole('button',{name:'Sign Up'});
}
async   formfillup (){
    await this.name.fill("Karunya")
    await this.email.fill("xxx@gmail.com")
    await this.password.fill("ixix@123")
    await this.interests.check();
    await this.gender.check();
    await this.state.selectOption("Maharashtra");
    await this.hobbies.selectOption(["Reading","Singing"]);
    await this.signupbutton.click();    
}

}

module.exports = SignUppageMS