//el
const btnRegister = document.querySelector(".to-sign-up");
const btnLogin = document.querySelector(".to-sign-in");

const frmLogin = document.querySelector(".sign-in");
const frmRegister = document.querySelector(".sign-up");

//fun
function showRegister() {
    frmRegister.classList.remove("hidden");
}
function hideRegister() {
    frmRegister.classList.add("hidden");
}
function showLogin() {
    frmLogin.classList.remove("hidden");
}
function hideLogin() {
    frmLogin.classList.add("hidden");
}

//event
btnRegister.onclick = () => {
    setTimeout(() => {
        hideLogin();
        showRegister();
    }, 300);
    clearLoginInsturctions();
}
btnLogin.onclick = () => {
    setTimeout(() => {
        hideRegister();
        showLogin();
    }, 300);
    clearRegistrationInsturctions();
}