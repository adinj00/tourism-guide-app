const manipulatePicture = document.querySelector("#manipulate");
const logOut = document.querySelector(".sign-out");

const changePic = document.querySelector("#change");
const removePic = document.querySelector("#remove");
const cancel = document.querySelector("#cancel");

const fullName = document.querySelector("#full-name");
const email = document.querySelector("#email");
const phone = document.querySelector("#phone");

const blurBackground = document.querySelector(".blur");
const deleteModal = document.querySelector(".delete-modal");

fullName.textContent = currentUser.name;
email.textContent = currentUser.email;
phone.textContent = currentUser.phoneNumber;

const fileInput = document.getElementById("file-input");

const profilePic = document.querySelector("img");
profilePic.src = currentUser.picture;

function removePicture() {
    picLocation("profile-default.jpg");
}

function changePicture() {
    fileInput.click();
}

fileInput.addEventListener("change", function (event) {
    const file = event.currentTarget.files[0];
    console.log(file);
    if (file)
        picLocation(file.name);
});

function picLocation(fileName) {
    currentUser.picture = "./pictures/profile/" + fileName;
    setTimeout(() => {
        profilePic.src = currentUser.picture;
    }, 1000);
    hideModal();
}

logOut.onclick = () => {
    setTimeout(() => {
        location.href = "login-registration.html";
    }, 1000);
}

manipulatePicture.onclick = showModal;
changePic.onclick = changePicture;
removePic.onclick = removePicture;
cancel.onclick = hideModal;
blurBackground.onclick = hideModal;

const toast = document.querySelector(".toast");