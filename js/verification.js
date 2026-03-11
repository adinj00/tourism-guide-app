//login elements
const emailBox = document.getElementById("email");
const passwordBox = document.getElementById("password");

const emailLabel = document.getElementById("email-lbl");
const passwordLabel = document.getElementById("password-lbl");

//registration elements
const regNameBox = document.getElementById("reg-name");
const regEmailBox = document.getElementById("reg-email");
const regPhoneBox = document.getElementById("reg-phone");
const regPasswordBox = document.getElementById("reg-password");
const regCountrySelect = document.getElementById("country-select");
const radioInputsGender = document.querySelectorAll('input.gender[type="radio"]');

const regNameLabel = document.getElementById("reg-name-lbl");
const regEmailLabel = document.getElementById("reg-email-lbl");
const regPhoneLabel = document.getElementById("reg-phone-lbl");
const regPasswordLabel = document.getElementById("reg-password-lbl");
const regCountryLabel = document.getElementById("reg-country-lbl");
const regGenderLabel = document.getElementById("reg-gender-lbl");

const regCountryBorder = document.getElementById("reg-country");

//buttons
const loginBtn = document.getElementById("sign-in");
const registerBtn = document.getElementById("sign-up");

const toast = document.querySelector(".toast");

let isChecked = false;
let isMale;

radioInputsGender.forEach(radio => {
    radio.addEventListener('change', () => {
        isChecked = true;
        isMale = radio.value === 'male';
        console.log(isMale);
    });
});

function clearEmailPassword() {
    document.getElementsByTagName("form")[0].reset();
}

function clearLoginInsturctions() {
    emailBox.classList.remove('red-border');
    passwordBox.classList.remove('red-border');

    emailLabel.textContent = "";
    passwordLabel.textContent = "";
}

function invalidData() {
    emailBox.classList.add('red-border');
    passwordBox.classList.add('red-border');

    emailLabel.textContent = " - Email or password is invalid";
    passwordLabel.textContent = " - Email or password is invalid";
}

regNameBox.oninput = letterInput;

function letterInput(event) {
    const element = event.currentTarget;
    element.value = element.value.trimLeft();
    const last = element.value.slice(-1);
    const preLast = element.value.slice(-2, -1);
    const chars = ["'", "-", " "];
    if (!checkIsLetter(last) || (last == preLast && chars.includes(last) && chars.includes(preLast)))
        element.value = element.value.slice(0, -1);
}

regEmailBox.oninput = emailInput;
emailBox.oninput = emailInput;
function emailInput(event) {
    const element = event.currentTarget;
    element.value = element.value.trimLeft();
    const cleanedValue = this.value.replace(/[^\w@.-]/g, '');
    element.value = cleanedValue;
}

function validLoginData(userFound, email, password) {
    if (email === "" || !validateEmail(email))
        return false;
    if (password === "")
        return false;
    if (!userFound)
        return false;
    return true;
}

function login() {

    clearLoginInsturctions();

    const email = emailBox.value;
    const password = passwordBox.value;

    const userFound = users.find(user => user.email === email && user.password == password)

    if (validLoginData(userFound, email, password)) {
        console.log("Valid email address");
        console.log("Valid email password");

        console.log(userFound);
        toast.textContent = 'Successful login';
        showAndHideToast();

        if (userFound.role === "client")
            setTimeout(() => {
                location.href = "client-places.html";
            }, 3500);
        else if (userFound.role === "guide")
            setTimeout(() => {
                location.href = "guide-places.html";
            }, 3500);

    }
    else {
        if (email === "") {
            emailLabel.textContent = " - Please fill out this field";
            emailBox.classList.add('red-border');
            return;
        }

        if (!validateEmail(email)) {
            emailLabel.textContent = " - wrong email format";
            emailBox.classList.add('red-border');
            return;
        }

        if (password === "") {
            passwordLabel.textContent = " - Please fill out this field";
            passwordBox.classList.add('red-border');
            return;
        }
        if (!userFound) {
            invalidData();
        }
    }
}

function clearRegistrationInsturctions() {
    regNameBox.classList.remove('red-border');
    regEmailBox.classList.remove('red-border');
    regPhoneBox.classList.remove('red-border');
    regPasswordBox.classList.remove('red-border');
    regCountryBorder.classList.remove('red-border');

    regNameLabel.textContent = "";
    regEmailLabel.textContent = "";
    regPhoneLabel.textContent = ""
    regPasswordLabel.textContent = "";
    regCountryLabel.textContent = "";
    regGenderLabel.textContent = "";
}
function validRegData(regName, regEmail, regPhone, regPassword, regCountry) {
    let mailFound = users.find(user => user.email === regEmail);
    if (regName == "" || !regName.includes(' '))
        return false;
    if (regEmail === "" || !validateEmail(regEmail) || mailFound)
        return false;
    if (regPassword === "" || !validatePassword(regPassword))
        return false;
    if (regPhone === "" || regPhone.length < 8)
        return false;
    if (regCountry == -1)
        return false;
    if (!isChecked)
        return false;
    return true;
}

regPhoneBox.oninput = function () {
    const cleanedValue = this.value.replace(/[^\d+]/g, '');
    this.value = formatPhoneInput(cleanedValue);
};

function registration() {
    clearRegistrationInsturctions();

    let regName = regNameBox.value;
    let regEmail = regEmailBox.value;
    let regPassword = regPasswordBox.value;
    let regPhone = regPhoneBox.value;
    let regCountry = regCountrySelect.value;

    let mailFound = users.find(user => user.email === regEmail);

    regName = regName.trimRight();
    if (validRegData(regName, regEmail, regPhone, regPassword, regCountry)) {
        users.push({
            name: regName,
            email: regEmail,
            phone: regPhone,
            password: regPassword,
            picture: "./pictures/profile/profile-default.jpg",
            country: regCountrySelect.options[regCountrySelect.selectedIndex].text,
            role: "client"
        });

        toast.innerText = 'Successful signup';
        showAndHideToast();

        setTimeout(() => {
            location.href = "client-places.html";
        }, 3500);
    }
    else {
        if (regName == '' || !regName.includes(' ')) {
            regNameLabel.textContent = (regName == '') ? ' - enter name' : ' - wrong name';
            regNameBox.classList.add('red-border');
        }
        if (regEmail == '' || !validateEmail(regEmail)) {
            regEmailLabel.textContent = (regEmail == '') ? ' - enter email' : ' - wrong mail format';
            regEmailBox.classList.add('red-border');
        }
        if (mailFound) {
            regEmailLabel.textContent = " - Email is already used";
            regEmailBox.classList.add('red-border');
        }
        if (regPhone == '' || regPhone.length < 8) {
            regPhoneLabel.textContent = (regPhone == '') ? ' - enter phone' : ' - wrong phone format';
            regPhoneBox.classList.add('red-border');
        }
        if (regPassword === "" || !validatePassword(regPassword)) {
            regPasswordLabel.textContent = (regPassword === "") ? " - Enter password" : " - Password too short (8char)";
            regPasswordBox.classList.add('red-border');
        }
        if (regCountry == -1) {
            regCountryLabel.textContent = " - Select country";
            regCountryBorder.classList.add('red-border');
        }
        if (!isChecked)
            regGenderLabel.textContent = " - choose gender";
    }
}

loginBtn.onclick = login;
registerBtn.onclick = registration;