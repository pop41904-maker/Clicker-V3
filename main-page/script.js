const style = document.getElementById("style");
// Buttons Menu
const menuBlock = document.getElementById("Menu-Block");
const playMenu = document.querySelectorAll(".Buttons-Menu")[0];
const signUpMenu = document.querySelectorAll(".Buttons-Menu")[1];
const signInMenu = document.querySelectorAll(".Buttons-Menu")[2];
const settingsMenu = document.querySelectorAll(".Buttons-Menu")[3];
//Settings
const settings = document.getElementById("Settings");
const settingsGame = document.getElementById("Settings-Button");
const closeSettings = document.querySelectorAll(".Close-Button")[0];
const closeStatsForm = document.querySelectorAll(".Close-Button")[1];
const themeSwitch = document.querySelectorAll(".Settins-Fields")[0];
const languageSwitch = document.querySelectorAll(".Settins-Fields")[1];
const languageText = document.querySelectorAll(".Status")[1];
const openStats = document.querySelectorAll(".Settins-Fields")[2];
const formStats = document.getElementById("Stats-User");
const openProfile = document.querySelectorAll(".Settins-Fields")[3];
// Elements left block balance and other datas
const elementBalance = document.getElementById("Coin-Balance");
const elementAutoCoin = document.getElementById("Coin-Seccond");
const placeClicker = document.getElementById("Place-For-Click");
// Elements in Shop
const openMenuButton = document.getElementById("Open-Menu");
// All Cards upgrade
const buttonsUpgrade = document.querySelectorAll(".Button-Buy");
const buttonClick = [
    buttonsUpgrade[0],
    buttonsUpgrade[2],
    buttonsUpgrade[4],
    buttonsUpgrade[6],
    buttonsUpgrade[8],
    buttonsUpgrade[10],
    buttonsUpgrade[12],
    buttonsUpgrade[14]
];
const buttonAutoCoin = [
    buttonsUpgrade[1],
    buttonsUpgrade[3],
    buttonsUpgrade[5],
    buttonsUpgrade[7],
    buttonsUpgrade[9],
    buttonsUpgrade[11],
    buttonsUpgrade[13],
    buttonsUpgrade[15]
];
const cardsUpgrade = document.querySelectorAll(".Upgrades");
const upgradeClick = [
    cardsUpgrade[0],
    cardsUpgrade[2],
    cardsUpgrade[4],
    cardsUpgrade[6],
    cardsUpgrade[8],
    cardsUpgrade[10],
    cardsUpgrade[12],
    cardsUpgrade[14]
];
const upgradeCoinSeconds = [
    cardsUpgrade[1],
    cardsUpgrade[3],
    cardsUpgrade[5],
    cardsUpgrade[7],
    cardsUpgrade[9],
    cardsUpgrade[11],
    cardsUpgrade[13],
    cardsUpgrade[15]
];
// All Variables for user
const MAX_SIZE = 270;
let balance = 0;
let coinPerClick = 1;
let coinPerSeconds = 0;
// All Button for close and open the windows
settingsGame.addEventListener("click", () => {settings.hidden = !settings.hidden;});
closeSettings.addEventListener("click", () => {settings.hidden = true; formStats.hidden = true;});
closeStatsForm.addEventListener("click", () => {formStats.hidden = true;})
settingsMenu.addEventListener("click", () => {settings.hidden = !settings.hidden;});
playMenu.addEventListener("click", () => {menuBlock.hidden = true;});
openMenuButton.addEventListener("click", () => {menuBlock.hidden = false;});
openStats.addEventListener("click", () => {formStats.hidden = !formStats.hidden;});
// Open file
signUpMenu.addEventListener("click", () => {window.open("../registrate/sign_up.html", "_self")})
// Timer auto coins
setInterval(() => {
    balance += coinPerSeconds;
    elementBalance.textContent = `${balance} C`;
    elementAutoCoin.textContent = `${coinPerSeconds} C/sec`;
}, 1000);
// Pole for clicked
placeClicker.addEventListener('click', (el) => {
    // Animations click
    const rect = placeClicker.getBoundingClientRect();
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    const x = el.clientX - rect.left;
    const y = el.clientY - rect.top;
    ripple.style.width  = MAX_SIZE + 'px';
    ripple.style.height = MAX_SIZE + 'px';
    ripple.style.left   = x + 'px';
    ripple.style.top    = y + 'px';
    placeClicker.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
    balance += coinPerClick;
    elementBalance.textContent = `${balance} C`;
    elementAutoCoin.textContent = `${coinPerSeconds} C/sec`;
});
// Upgrades Click
buttonClick.forEach((el, index) => {
    el.addEventListener("click", () => {
        let priceUpgrade = upgradeClick[index].querySelector(".Price-Upgrade").textContent.replace(/\D/g, "");
        let intPriceCard = Number(priceUpgrade);
        let counterUpgrade = upgradeClick[index].querySelector(".Counter-Upgrade");
        let descElement = upgradeClick[index].querySelector(".Descriptions-Upgrade");

        if (balance >= intPriceCard) {
            balance -= intPriceCard;
            let currentCount = parseInt(counterUpgrade.textContent.replace(/\D/g, "")) || 0;
            counterUpgrade.textContent = currentCount + 1;
            let bonusValue = parseInt(descElement.textContent.replace(/\D/g, "")) || 1;
            coinPerClick += bonusValue;
            elementBalance.textContent = `${balance} C`;
            elementAutoCoin.textContent = `${coinPerSeconds} C/sec`;
        } else {
            alert("Insufficient coins");
        }
    });
});
// Upgrades Auto Coins
buttonAutoCoin.forEach((el, index) => {
    el.addEventListener("click", () => {
        let priceUpgrade = upgradeCoinSeconds[index].querySelector(".Price-Upgrade").textContent.replace(/\D/g, "");
        let intPriceCard = Number(priceUpgrade);
        let counterUpgrade = upgradeCoinSeconds[index].querySelector(".Counter-Upgrade");
        let descElement = upgradeCoinSeconds[index].querySelector(".Descriptions-Upgrade");

        if (balance >= intPriceCard) {
            balance -= intPriceCard;
            let currentCount = parseInt(counterUpgrade.textContent.replace(/\D/g, "")) || 0;
            counterUpgrade.textContent = currentCount + 1;
            let bonusValue = parseInt(descElement.textContent.replace(/\D/g, "")) || 1;
            coinPerSeconds += bonusValue;
            elementBalance.textContent = `${balance} C`;
            elementAutoCoin.textContent = `${coinPerSeconds} C/sec`;
        } else {
            alert("Insufficient coins");
        }
    });
});
// Change Theme
themeSwitch.addEventListener("click", () => {
    let themeText = document.querySelectorAll(".Status")[0];
    if(themeText.textContent == "White"){
        themeText.textContent = "Dark";
        style.href = "Dark_Theme.css";
    }
    else if(themeText.textContent == "Dark"){
        themeText.textContent = "White";
        style.href = "White_Theme.css";
    }
    else {
        console.error("Error, unknow theme.")
    }
});

addEventListener("DOMContentLoaded", () => {
    const check_token = localStorage.getItem("token");
    if (check_token === null || undefined){ // Если токена нету
        signUpMenu.hidden = false;
        signInMenu.hidden = false;
    }else{ // Если токен найден
        menuBlock.hidden = true;
        signUpMenu.hidden = true;
        signInMenu.hidden = true;
    }
});
