const queryString = location.search.substring(1);

const isGuide = queryString == "guide";
const isClient = queryString == "client";

const userSelected = users.find(user => user.role == queryString);

const backHistory = document.querySelector(".back-history");
backHistory.onclick = function () {
    setTimeout(() => {
        location.href = isGuide ? "guide-profile.html" : "client-profile.html";
    }, 1000);
}

const toast = document.querySelector(".toast");

const passInput = document.getElementById("password");
const newPassInput = document.getElementById("new-password");
const repeatNewPassInput = document.getElementById("repeat-new-password");

const passLbl = document.getElementById("password-lbl");
const newPassLbl = document.getElementById("new-password-lbl");
const repeatNewPassLbl = document.getElementById("repeat-new-password-lbl");

const changePassBtn = document.getElementById("change-pass");
console.log(changePassBtn);

changePassBtn.onclick = changePass;
function changePass() {
    resetLabels();
    if (validData()) {
        toast.textContent = 'Password changed';
        showAndHideToast();
        setTimeout(() => {
            location.href = isGuide ? "guide-profile.html" : "client-profile.html";
        }, 3500);
    }
    else {
        // if (passInput.value == '') {
        //     passLbl.innerHTML = ' - enter password';
        //     passInput.classList.add('red-border');
        //     return;
        // }
        // if (passInput.value != userSelected.password) {
        //     passLbl.innerHTML = ' - wrong password';
        //     passInput.classList.add('red-border');
        //     return;
        // }

        // if (newPassInput.value == '') {
        //     newPassLbl.innerHTML = ' - enter password';
        //     newPassInput.classList.add('red-border');
        //     return;
        // }
        // if (newPassInput.value.length < 8) {
        //     newPassLbl.innerHTML = " - too short (8 char)";
        //     newPassInput.classList.add('red-border');
        //     return;
        // }
        // if (newPassInput.value == passInput.value) {
        //     newPassLbl.innerHTML = " - use different password";
        //     newPassInput.classList.add('red-border');
        //     return;
        // }

        // if (repeatNewPassInput.value == '') {
        //     repeatNewPassLbl.innerHTML = ' - enter password';
        //     repeatNewPassLbl.classList.add('red-border');
        //     return;
        // }
        // if (newPassInput.value != repeatNewPassInput.value) {
        //     newPassLbl.innerHTML = " - don't match";
        //     repeatNewPassLbl.innerHTML = " - don't match";
        //     repeatNewPassLbl.classList.add('red-border');
        //     return;
        // }



        if (passInput.value != userSelected.password) {
            passLbl.innerHTML = ' - wrong password';
            passInput.classList.add('red-border');
        }
        if (passInput.value == '') {
            passLbl.innerHTML = ' - enter password';
            passInput.classList.add('red-border');
        }

        if (newPassInput.value == passInput.value) {
            newPassLbl.innerHTML = " - use different password";
            newPassInput.classList.add('red-border');
        }
        if (newPassInput.value.length < 8) {
            newPassLbl.innerHTML = " - too short (8 char)";
            newPassInput.classList.add('red-border');
        }
        if (newPassInput.value == '') {
            newPassLbl.innerHTML = ' - enter password';
            newPassInput.classList.add('red-border');
        }

        if (repeatNewPassInput.value != '' && (newPassInput.value != repeatNewPassInput.value)) {
            newPassLbl.innerHTML = " - don't match";
            repeatNewPassLbl.innerHTML = " - don't match";
            repeatNewPassInput.classList.add('red-border');
        }
        if (repeatNewPassInput.value == '') {
            repeatNewPassLbl.innerHTML = ' - enter password';
            repeatNewPassInput.classList.add('red-border');
        }
    }
}

function resetLabels() {
    passInput.classList.remove('red-border');
    newPassInput.classList.remove('red-border');
    repeatNewPassInput.classList.remove('red-border');

    passLbl.textContent = '';
    newPassLbl.textContent = '';
    repeatNewPassLbl.textContent = '';
}

function validData() {
    if (passInput.value == '')
        return false;
    if (passInput.value != userSelected.password)
        return false;
    if (newPassInput.value == '')
        return false;
    if (newPassInput.value.length < 8)
        return false;
    if (newPassInput.value == passInput.value)
        return false;
    if (repeatNewPassInput.value == '')
        return false;
    if (newPassInput.value != repeatNewPassInput.value)
        return false;
    return true;
}