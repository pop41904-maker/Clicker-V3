const closeButton = document.getElementById("Close-Button");
const theme = document.getElementById("Style");
const themeBut = document.getElementById("Theme-Button");
const elementButton = document.getElementById("Registrate");
const elementPlaceError = document.getElementById("Field-Error");
const window_error = document.getElementById("Block-Errors");

url_api = "http://localhost:8000/docs"

class user_data{
    constructor(name, password, email){
        this.name = name,
        this.password = password,
        this.email = email
    }
}

async function registrate(JSONData) {
    await fetch(url_api, () => {
        
    })
}

function create_error(title, descriptions) {
    if(descriptions.length > 94){
        console.error("So many letter in error element");
        return false;
    }
    let elementError = `
    <div class="Error">
        <h1 class="Title-Error">${title}</h1>
        <h2 class="Discriptions-Error">${descriptions}</h2>
    </div><br>`;
    elementPlaceError.insertAdjacentHTML("beforeend", elementError);
};function open_windwo_error(){
    window_error.hidden = false;
};async function check_user_form(name, password, checkPassword, email) {
    if(name == '' || password == '' || checkPassword == '' || email == ''){
        open_windwo_error();
        create_error("Word Error", "Error words in fields foundn't datas. Please write data.");
        console.error("Word Error");
        return false;
    }if ((name.length < 2 || name.length > 18)) {
        create_error("Name Error", "Error Format name he is must minimal 2 letter and maximum 18 letter, Please write new name.");
        console.error("Name Error");
        hasError = true;
    }if (password.length < 6) {
        create_error("Password Error", "Error Format password he is must minimal 6 letter.");
        console.error("Password Format Error");
        hasError = true;
    }if (password !== checkPassword) {
        create_error("Password Error", "Error Password and Check password he isn't twins.");
        console.error("Password Error");
        hasError = true;
    }if (!email.includes("@")) {
        create_error("Email Error", "Error Email format he must be have a '@' symbol.");
        console.error("Email Error");
        hasError = true;
    }if (hasError) {
        open_windwo_error();
        return false;
    }

    console.clear();
    console.log("Success!");
    return true;
};themeBut.addEventListener("click", () => {if(themeBut.textContent == "☼"){theme.href = "Dark_Theme.css"; themeBut.textContent = "☾";}else if(themeBut.textContent != "☼"){theme.href = "White_Theme.css"; themeBut.textContent = "☼";}});
closeButton.addEventListener("click", () => window_error.hidden = true);

elementButton.addEventListener("click", () => {
    window_error.hidden = true;
    const all_errors = document.querySelectorAll(".Error");
    all_errors.forEach((error) => error.remove());
    let nameField = document.querySelectorAll(".Input-Fields")[0].value;
    let passwordField = document.querySelectorAll(".Input-Fields")[1].value;
    let passwordCheckField = document.querySelectorAll(".Input-Fields")[2].value;
    let emailField = document.querySelectorAll(".Input-Fields")[3].value;

    const checking = check_user_form(nameField, passwordField, passwordCheckField, emailField);
    if(checking){
        User = new user_data(nameField, passwordField, emailField);
        UserJSON = JSON.stringify(User);
    }
});