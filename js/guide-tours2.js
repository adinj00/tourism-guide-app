let date = '';
let time = '';
let registeredPlaces = 0;

const scheduleContainer = document.querySelector('.schedule');
const month = document.querySelector('.month');
const todayBtn = document.querySelector('span.today');

const infoDate = document.querySelector('.info-date');
const infoTime = document.querySelector('.info-time');
const infoCity = document.querySelector('.info-city');
const infoPlaces = document.querySelector('.info-places');

const message = document.querySelector('.message');
const inputs = document.querySelector('.inputs');
const citySelect = document.querySelector('#city-select');
const meetingPoint = document.querySelector('#meeting-point');

const citySelectBorder = document.querySelector('div.select#city');
const citySelectLbl = document.querySelector('#city-select-lbl');
const meetingPointLbl = document.querySelector('#meeting-point-lbl');

citySelect.onchange = onChange;
function onChange() {
    meetingPoint.value = this.value >= 0 ? cities.find(city => city.id == this.value).meetingPoint : '';
}
const addButton = document.querySelector('.schedule-button');
const touristListBtn = document.querySelector('.tourist-button');
const touristList = document.querySelector('.tourist-list');

const dayOfWeekString = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const monthString = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

let startDate = new Date();
const dayOfWeek = startDate.getDay() == 0 ? 7 : startDate.getDay();
startDate.setDate(startDate.getDate() - dayOfWeek + 1);

let endDate = new Date(startDate);
endDate.setDate(startDate.getDate() + 6);

const todayDate = new Date();
const dateMonth = todayDate.getMonth() + 1 >= 10 ? todayDate.getMonth() + 1 : `0${todayDate.getMonth() + 1}`;
const dateDate = todayDate.getDate() >= 10 ? todayDate.getDate() : `0${todayDate.getDate()}`;
const todayString = `${todayDate.getFullYear()}-${dateMonth}-${dateDate}`;

renderDate();

function showInfo(event) {
    const element = event.currentTarget;

    const [cellDate, cellTime] = element.className.split(' ').slice(1, 3);
    const [cityId, tourId] = element.id.split('-');

    infoDate.lastElementChild.textContent = `${cellDate}`;
    infoTime.lastElementChild.textContent = `${cellTime}`;

    touristListBtn.textContent = 'Show tourists';
    touristList.innerHTML = '';

    message.classList.add('hidden');

    if (element.textContent != '') {
        const selectedCity = cities.find(city => city.id == cityId);
        const selectedTour = selectedCity.tours.find(tour => tour.id == tourId);

        infoCity.lastElementChild.textContent = `${selectedCity.name}`;
        infoPlaces.lastElementChild.textContent = `${selectedTour.numberOfPeopleRegistered}/${selectedTour.numberOfPlaces}`;
        infoCity.classList.remove('hidden');
        infoPlaces.classList.remove('hidden');
        inputs.classList.add('hidden');
        addButton.classList.add('hidden');
        touristListBtn.classList.remove('hidden');
        date = '';
        time = '';
        registeredPlaces = selectedTour.numberOfPeopleRegistered;
    }
    else {
        infoCity.classList.add('hidden');
        infoPlaces.classList.add('hidden');
        inputs.classList.remove('hidden');
        addButton.classList.remove('hidden');
        touristListBtn.classList.add('hidden');
        date = cellDate;
        time = cellTime;
        sliderNumber.value = 20;
        sliderPrice.value = 30;
        outputNumber.textContent = sliderNumber.value;
        outputPrice.textContent = sliderPrice.value;
        citySelect.value = -1;
        meetingPoint.value = '';

        const isSmaller = Date.parse(cellDate + ' ' + cellTime) < Date.parse(todayDate)
        console.log(isSmaller);
        if (isSmaller) {
            message.classList.remove('hidden');
            inputs.classList.add('hidden');
            addButton.classList.add('hidden');

            message.textContent = 'Time ended';
            console.log('proslo');
        }
    }
}

function moveCal(event) {
    const button = event.currentTarget;
    let diff = 0;

    if (button.classList.contains('fa-angle-left'))
        diff = -7;
    if (button.classList.contains('fa-angle-right'))
        diff = 7;
    if (button.classList.contains('today')) {
        startDate = new Date();
        startDate.setDate(startDate.getDate() - dayOfWeek + 1);

        endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + 6);
    }
    else {
        startDate.setDate(startDate.getDate() + diff);
        endDate.setDate(endDate.getDate() + diff);
    }

    resetAfterMoving();
    renderDate();
}
todayBtn.onclick = moveCal;

function resetAfterMoving() {
    infoDate.lastElementChild.textContent = '';
    infoTime.lastElementChild.textContent = '';

    infoCity.classList.add('hidden');
    infoPlaces.classList.add('hidden');
    message.classList.add('hidden');
    inputs.classList.add('hidden');
    addButton.classList.add('hidden');
    touristListBtn.classList.add('hidden');
    touristList.innerHTML = '';
}

function renderDate() {
    month.textContent = monthString[startDate.getMonth()] + ' - ' + startDate.getFullYear();

    scheduleContainer.innerHTML = '';

    const dateCell = document.createElement('div');
    dateCell.innerHTML = '<i class="fa-solid fa-angle-left"></i><i class="fa-solid fa-angle-right"></i>';
    dateCell.classList.add('left-right');

    scheduleContainer.appendChild(dateCell);

    dataArray = [];

    for (let currentDate = new Date(startDate); currentDate <= endDate; currentDate.setDate(currentDate.getDate() + 1)) {
        const dateMonth = currentDate.getMonth() + 1 >= 10 ? currentDate.getMonth() + 1 : `0${currentDate.getMonth() + 1}`;
        const dateDate = currentDate.getDate() >= 10 ? currentDate.getDate() : `0${currentDate.getDate()}`;

        const dateString = `${currentDate.getFullYear()}-${dateMonth}-${dateDate}`;

        const dateCell = document.createElement('div');
        dateCell.textContent = `${dateDate}`;
        dateCell.classList.add('date-cell');
        if (dateString == todayString)
            dateCell.classList.add('today');

        const dayCell = document.createElement('div');
        dayCell.textContent = dayOfWeekString[currentDate.getDay()];
        dayCell.classList.add('day');
        dateCell.appendChild(dayCell);

        scheduleContainer.appendChild(dateCell);

        dataArray.push(dateString);
    }

    for (let hour = 9; hour <= 14; hour += 5) {
        const hourCell = document.createElement('div');
        hourCell.classList.add('hour-cell');
        const hourString = hour >= 10 ? `${hour}:00` : `0${hour}:00`;
        hourCell.textContent = hour + 'h';
        if (hour == 9)
            hourCell.classList.add('first');

        scheduleContainer.appendChild(hourCell);

        for (let i = 0; i < 7; i++) {
            const cityCell = document.createElement('div');
            cityCell.classList.add('city-cell', dataArray[i], hourString);
            scheduleContainer.appendChild(cityCell);
        }
    }

    const cityCells = document.querySelectorAll('.city-cell');

    cities.forEach(city => {
        city.tours.forEach(tour => {
            let iterationNumber = 0;
            cityCells.forEach(cityCell => {
                if (cityCell.classList.contains(tour.date) && cityCell.classList.contains(tour.time)) {
                    cityCell.textContent = city.name.substring(0, 1);
                    cityCell.classList.add('active-cell');
                    cityCell.id = city.id + '-' + tour.id;

                    if (city.duration == 2) {
                        // cityCells[iterationNumber].style.gridRow = 'span 2';
                        cityCells[iterationNumber].classList.add('d-2');

                        cityCells[iterationNumber + 7].classList.add('hidden');
                    }
                }
                cityCell.onclick = showInfo;
                iterationNumber++;
            });
        });
    });
    const left = document.querySelector('.fa-angle-left');
    const right = document.querySelector('.fa-angle-right');

    left.onclick = moveCal;
    right.onclick = moveCal;
}

const toast = document.querySelector('.toast');

function validData(meetingPointName) {
    if (meetingPointName == '')
        return false;
    if (citySelect.value == -1)
        return false;
    return true;
}

function resetLabels() {
    citySelectBorder.classList.remove('red-border');
    meetingPoint.classList.remove('red-border');

    citySelectLbl.textContent = '';
    meetingPointLbl.textContent = '';
}

meetingPoint.oninput = letterInput;
function letterInput(event) {
    const element = event.currentTarget;
    element.value = element.value.trimLeft();
    const last = element.value.slice(-1);
    const preLast = element.value.slice(-2, -1);
    const chars = ["'", "-", " "];
    if (!checkIsLetter(last) || (last == preLast && chars.includes(last) && chars.includes(preLast)))
        element.value = element.value.slice(0, -1);
}

addButton.onclick = addTour;
function addTour() {
    resetLabels();
    const meetingPointName = meetingPoint.value.trimRight();

    if (validData(meetingPointName)) {
        const cityIndex = cities.findIndex(city => city.id == citySelect.value);

        let alreadyHave = false;
        cities.forEach(city => {
            city.tours.forEach(tour => {
                if (tour.date == date)
                    alreadyHave = true;
            });
        });

        if ((cities[cityIndex].duration === 2 && alreadyHave) || (cities[cityIndex].duration === 2 && time === '14:00')) {
            showAndHideToast();
            return;
        }

        cities[cityIndex].tours.push({
            date: date,
            time: time,
            price: parseInt(sliderPrice.value),
            numberOfPlaces: parseInt(sliderNumber.value),
            numberOfPeopleRegistered: 0,
            id: cities[cityIndex].tours.length + ''
        })
        renderDate();
    }
    else {
        if (citySelect.value == -1) {
            citySelectLbl.textContent = ' - select';
            citySelectBorder.classList.add('red-border');
        }
        if (meetingPointName == '') {
            meetingPointLbl.textContent = ' - *';
            meetingPoint.classList.add('red-border');
        }
    }
}

touristListBtn.onclick = viewTouristList;
function viewTouristList() {
    if (registeredPlaces == 0) return;
    const touristArray = getRandomNames(registeredPlaces);
    for (let i = 0; i < touristArray.length; i++) {
        const element = document.createElement('li');
        element.innerHTML = `<span>${i + 1}</span>${touristArray[i].name} <span>${touristArray[i].phoneNumber}</span>`;
        touristList.appendChild(element);
    }
    if (touristListBtn.textContent == 'Hide tourists')
        touristList.innerHTML = '';
    touristListBtn.textContent = touristListBtn.textContent == 'Show tourists' ? 'Hide tourists' : 'Show tourists';
}

cities.forEach(optionValue => {
    const option = document.createElement("option");
    option.text = optionValue.name;
    option.value = optionValue.id;
    citySelect.add(option);
});

const sliderNumber = document.querySelector('.slider.number');
const outputNumber = document.querySelector('.output.output-number');
sliderNumber.oninput = function () {
    outputNumber.textContent = this.value;
};

const sliderPrice = document.querySelector('.slider.price');
const outputPrice = document.querySelector('.output.output-price');
sliderPrice.oninput = function () {
    outputPrice.textContent = this.value;
};

outputNumber.textContent = sliderNumber.value;
outputPrice.textContent = sliderPrice.value;