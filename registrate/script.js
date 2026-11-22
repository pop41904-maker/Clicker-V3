const closeButton = document.getElementById("Close-Button");
const theme = document.getElementById("Style");
const themeBut = document.getElementById("Theme-Button");
const elementButton = document.getElementById("Registrate");
const elementPlaceError = document.getElementById("Field-Error");
const window_error = document.getElementById("Block-Errors");
const url = "http://localhost:8000/users"

class user{
    constructor(name, password, email){
        this.name = name;
        this.password = password;
        this.email = email;
    };
};function create_error(title, descriptions) {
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
};function check_user_form(name, password, checkPassword, email) {
    let hasError = false;

    if (name === '' || password === '' || checkPassword === '' || email === '') {
        open_windwo_error();
        create_error("Word Error", "Error words in fields foundn't datas. Please write data.");
        return false;
    }
    if (name.length < 2 || name.length > 18) {
        create_error("Name Error", "Name must be between 2 and 18 characters.");
        hasError = true;
    }
    if (password.length < 6) {
        create_error("Password Error", "Password must be at least 6 characters.");
        hasError = true;
    }
    if (password !== checkPassword) {
        create_error("Password Error", "Passwords do not match.");
        hasError = true;
    }
    if (!email.includes("@")) {
        create_error("Email Error", "Email must contain '@' symbol.");
        hasError = true;
    }

    if (hasError) {
        open_windwo_error();
        return false;
    }

    return true;
};themeBut.addEventListener("click", () => {if(themeBut.textContent == "☼"){theme.href = "Dark_Theme.css"; themeBut.textContent = "☾";}else if(themeBut.textContent != "☼"){theme.href = "White_Theme.css"; themeBut.textContent = "☼";}});
closeButton.addEventListener("click", () => window_error.hidden = true);
async function request_API(url_api, jsonData) {
    const response = await fetch(url_api, {
        method: 'POST',
        headers: {'Content-Type': 'application/json;charset=utf-8'},
        body: jsonData
    });
    const result = await response.json();
    return result;
};elementButton.addEventListener("click", async () => {
    window_error.hidden = true;
    document.querySelectorAll(".Error").forEach((error) => error.remove());
    const inputs = document.querySelectorAll(".Input-Fields");
    const nameField = inputs[0].value;
    const passwordField = inputs[1].value;
    const passwordCheckField = inputs[2].value;
    const emailField = inputs[3].value;
    const checking = check_user_form(nameField, passwordField, passwordCheckField, emailField);

    if(!checking){
        console.error("Error in checking schema.");
    }else {
        console.clear;
        const userJSON = JSON.stringify(new user(nameField, passwordField, emailField));
        const answer_server = request_API(url, userJSON);
        answer_server.then(response => {
            const access_token = JSON.parse(JSON.stringify(response)).token_access;
            localStorage.setItem("token", access_token);
            window.open("../main-page/index.html", "_self");
        });
        answer_server.catch(error => {
            console.error("Server Error: " + error);
        });
    }
});
