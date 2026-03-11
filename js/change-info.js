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

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");

const nemeLbl = document.getElementById("name-lbl");
const emailLbl = document.getElementById("email-lbl");
const phoneLbl = document.getElementById("phone-lbl");

const changeInfoBtn = document.getElementById("change-info");
const deleteBtn = document.getElementById("delete");

const blurBackground = document.querySelector(".blur");
const deleteModal = document.querySelector(".delete-modal");

const remove = document.querySelector("#remove");
const cancel = document.querySelector("#cancel");

nameInput.value = userSelected.name;
emailInput.value = userSelected.email;
phoneInput.value = userSelected.phoneNumber;

nameInput.oninput = letterInput;
phoneInput.oninput = function () {
    const cleanedValue = this.value.replace(/[^\d+]/g, '');
    this.value = formatPhoneInput(cleanedValue);
};
emailInput.oninput = function () {
    const cleanedValue = this.value.replace(/[^\w@.-]/g, '');
    this.value = cleanedValue;
}

function letterInput(event) {
    const element = event.currentTarget;
    element.value = element.value.trimLeft();
    const last = element.value.slice(-1);
    const preLast = element.value.slice(-2, -1);
    const chars = ["'", "-", " "];
    if (!checkIsLetter(last) || (last == preLast && chars.includes(last) && chars.includes(preLast)))
        element.value = element.value.slice(0, -1);
}

changeInfoBtn.onclick = changeInfo;
function changeInfo() {
    resetLabels();
    const profileName = nameInput.value.trimRight();
    if (validData(profileName)) {
        toast.textContent = 'Changes saved';
        showAndHideToast();
        setTimeout(() => {
            location.href = isGuide ? "guide-profile.html" : "client-profile.html";
        }, 3500);
    } else {
        if (profileName == '' || !profileName.includes(' ')) {
            nemeLbl.textContent = (profileName == '') ? ' - enter name' : ' - wrong name';
            nameInput.classList.add('red-border');
        }
        if (emailInput.value == '' || !validateEmail(emailInput.value)) {
            emailLbl.textContent = (emailInput.value == '') ? ' - enter email' : ' - wrong mail';
            emailInput.classList.add('red-border');
        }
        if (phoneInput.value == '' || phoneInput.value.length < 8) {
            phoneLbl.textContent = (phoneInput.value == '') ? ' - enter phone' : ' - wrong phone';
            phoneInput.classList.add('red-border');
        }
    }
}

deleteBtn.onclick = showModal;

remove.onclick = deleteProfile;
function deleteProfile() {
    users = users.filter(user => user.id != userSelected.id);
    hideModal();
    toast.textContent = 'Pofile deleted';
    showAndHideToast();
    setTimeout(() => {
        location.href = 'login-registration.html';
    }, 3500);
}

cancel.onclick = hideModal;
blurBackground.onclick = hideModal;

function resetLabels() {
    nameInput.classList.remove('red-border');
    emailInput.classList.remove('red-border');
    phoneInput.classList.remove('red-border');

    nemeLbl.textContent = '';
    emailLbl.textContent = '';
    phoneLbl.textContent = '';
}

function validData(profileName) {
    if (profileName == '' || !profileName.includes(' '))
        return false;
    if (emailInput.value == '' || !validateEmail(emailInput.value))
        return false;
    if (phoneInput.value == '' || phoneInput.value.length < 8)
        return false;
    return true;
}