const attractionInput = document.getElementById("attraction-input");
const attractionAddBtn = document.getElementById("attraction-add");
const attractionContainer = document.getElementById("attraction-container");

attractionAddBtn.onclick = addAttraction;
attractionInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addAttraction();
    }
});

function addAttraction() {
    const attractionName = attractionInput.value.trim();
    if (attractions.length < 8 && attractionName !== "") {
        attractions.push(attractionName);
        renderAttractions();
        attractionInput.value = "";
    }
    else {
        toast.textContent = 'Max number of attr';
        showAndHideToast();
        return;
    }
}

function createAttraction(attractionName) {
    const attractionElement = document.createElement("button");
    attractionElement.textContent = attractionName;
    attractionElement.type = "button";
    attractionElement.className = "attraction";
    attractionElement.innerHTML += `<span class="close-btn" onclick="removeAttraction(this)">x</span>`;
    attractionContainer.appendChild(attractionElement);
}

function removeAttraction(closeBtn) {
    const attractionElement = closeBtn.parentNode;
    const attractionName = attractionElement.textContent.slice(0, -1);
    attractions = attractions.filter(attraction => attraction != attractionName);
    renderAttractions();
}

const backHistory = document.querySelector(".back-history");
backHistory.onclick = function () {
    setTimeout(() => {
        location.href = "guide-places.html";
    }, 1000);
}
function lblReset() {
    cityName.classList.remove('red-border');
    description.classList.remove('red-border');
    pictureFrame.classList.remove('red-border');
    attractionInput.classList.remove('red-border');

    cityNameLbl.textContent = '';
    descriptionLbl.textContent = '';
    pictureLbl.textContent = pictureLblTxt;
    attractionLbl.textContent = attractionLblTxt;
}
const main = document.querySelector('main');

const queryString = location.search.substring(1);
const citySelected = cities.find(city => city.id === queryString);

const cityNameLbl = document.getElementById("city-name-lbl");
const descriptionLbl = document.getElementById("city-description-lbl");
const pictureLbl = document.getElementById("picture-lbl");
const attractionLbl = document.getElementById("attraction-lbl");

const pictureLblTxt = ' - max 5 photos';
const attractionLblTxt = ' - max 8 attractions';

const cityName = document.getElementById("city-name");
const description = document.getElementById("city-description");
const available = document.getElementById("city-available");

const cityManipulationBtn = document.getElementById("city-manipulation");

const next = document.querySelector(".viewer__next");
const prev = document.querySelector(".viewer__prev");
const img = document.querySelector("img");
const removeButton = document.querySelector('.remove');
const indexIndicator = document.querySelector('.index');
const message = document.querySelector(".msg");

const pictureFrame = document.querySelector('.picture.frame');

const toast = document.querySelector(".toast");

const fileInput = document.getElementById('file-input');
const addButton = document.getElementById('picture-add');

const radioInputsStatus = document.querySelectorAll('input.status[type="radio"]');
const radioInputsDuration = document.querySelectorAll('input.duration[type="radio"]');

let index = 0;
let pictures = [];
let attractions = [];
let isAvailable = true;
let isOne = true;

radioInputsStatus.forEach(radio => {
    radio.addEventListener('change', () => {
        isAvailable = radio.value === 'available';
        console.log(isAvailable);
    });
});

radioInputsDuration.forEach(radio => {
    radio.addEventListener('change', () => {
        isOne = radio.value === 'one';
        console.log(isOne);
    });
});

render();

function renderImage(index2 = 0) {
    index = index2;
    if (pictures.length != 0)
        move(index);
    console.log(pictures);
}

function renderAttractions() {
    attractionContainer.innerHTML = "";
    for (const attraction of attractions)
        createAttraction(attraction);
    console.log(attractions);
}

function renderAvailable() {
    const [available, unavailable] = radioInputsStatus;
    if (isAvailable)
        available.checked = true;
    else
        unavailable.checked = true;
    console.log(isAvailable);
}

function renderDuration() {
    const [one, two] = radioInputsDuration;
    if (isOne)
        one.checked = true;
    else
        two.checked = true;
    console.log(isOne);
}

function move(picNumber) {
    img.src = pictures[picNumber];
    indexIndicator.textContent = picNumber + 1;
}

function changeImage(event) {
    const buttonClass = event.currentTarget;
    if (buttonClass.classList.contains("viewer__next")) {
        index++;
        index = index % pictures.length;
    }
    if (buttonClass.classList.contains("viewer__prev")) {
        index--;
        index = index < 0 ? pictures.length - 1 : index;
    }
    move(index);
}

function render() {
    if (citySelected) {
        cityName.value = citySelected.name;
        description.value = citySelected.descriptionEnglish;
        isAvailable = citySelected.available;
        isOne = citySelected.duration == 1;

        showElements();
        pictures = citySelected.pictures;
        attractions = citySelected.attractions;

        cityManipulationBtn.textContent = "Update place";
    }
    else {
        hideElements();
        pictures = [];
        attractions = [];

        cityManipulationBtn.textContent = "Add place";
    }
    renderImage();
    renderAttractions();
    renderAvailable();
    renderDuration();
}

prev.onclick = changeImage;
next.onclick = changeImage;

addButton.onclick = addPic;
function addPic() {
    if (pictures.length < 5)
        fileInput.click();
    else {
        toast.textContent = 'Max number of pics';
        showAndHideToast();
        return;
    }
}

fileInput.addEventListener('change', handleFileSelect);
function handleFileSelect(event) {
    const files = event.currentTarget.files;
    if (pictures.length + files.length > 5) {
        toast.textContent = 'Max number of pics';
        showAndHideToast();
        return;
    }
    for (const file of files) {
        const path = "./pictures/city/" + file.name;
        pictures.push(path);
    }
    pictureFrame.classList.remove('red-border');
    showElements();
    renderImage(pictures.length - 1);
}

removeButton.addEventListener('click', handleFileRemove);
function handleFileRemove() {
    pictures = pictures.filter(pic => pic !== pictures[index]);
    renderImage();
    if (pictures.length == 0)
        hideElements();
}

function hideElements() {
    next.classList.add("hidden");
    prev.classList.add("hidden");
    removeButton.classList.add("hidden");
    indexIndicator.classList.add("hidden");
    img.classList.add("hidden");
    message.classList.remove("hidden");
}
function showElements() {
    next.classList.remove("hidden");
    prev.classList.remove("hidden");
    removeButton.classList.remove("hidden");
    indexIndicator.classList.remove("hidden");
    img.classList.remove("hidden");
    message.classList.add("hidden");
}

cityName.oninput = letterInput;

function letterInput(event) {
    const element = event.currentTarget;
    element.value = element.value.trimLeft();
    const last = element.value.slice(-1);
    const preLast = element.value.slice(-2, -1);
    const chars = ["'", "-", " "];
    if (!checkIsLetter(last) || (last == preLast && chars.includes(last) && chars.includes(preLast)))
        element.value = element.value.slice(0, -1);
}

cityManipulationBtn.onclick = editCity;
function editCity() {
    lblReset();
    if (validateData()) {
        const todayDate = new Date();
        const year = todayDate.getFullYear();
        const month = todayDate.getMonth() + 1;
        const date = todayDate.getDate();
        const dateString = `${year}-${month < 10 ? "0" + month : month}-${date < 10 ? "0" + date : date}`;

        if (citySelected) {
            citySelected.name = cityName.value;
            citySelected.descriptionEnglish = description.value;
            citySelected.attractions = attractions;
            citySelected.pictures = pictures;
            citySelected.available = isAvailable;
            citySelected.duration = isOne ? 1 : 2;
            citySelected.dateModified = dateString;
        }
        else {
            createCity(cityName.value, description.value, pictures, attractions, isAvailable, dateString);
        }
        console.log(cities);
        toast.textContent = 'Successfully added';
        showAndHideToast();
        setTimeout(() => {
            location.href = "guide-places.html";
        }, 3500);
    }
    else {
        toast.textContent = 'Correct the data';
        showAndHideToast();
        setTimeout(() => {
            main.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }, 3500);
        if (cityName.value === '') {
            cityNameLbl.textContent = ' - enter name*';
            cityName.classList.add('red-border');
        }
        if (description.value === '') {
            descriptionLbl.textContent = ' - enter some description*';
            description.classList.add('red-border');
        }
        if (pictures.length == 0) {
            pictureLbl.textContent = ' - enter at least 1 picture*';
            pictureFrame.classList.add('red-border');
        }
        if (attractions.length == 0) {
            attractionLbl.textContent = ' - enter at least 1 attraction*';
            attractionInput.classList.add('red-border');
        }
    }
}

function validateData() {
    if (cityName.value === '')
        return false;
    if (description.value === '')
        return false;
    if (pictures.length == 0)
        return false;
    if (attractions.length == 0)
        return false;
    return true;
}