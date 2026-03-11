const backHistory = document.querySelector(".back-history");
backHistory.onclick = function () {
    setTimeout(() => {
        location.href = `./client-place-details.html?${queryCity}`;;
    }, 1000);
}

const [queryCity, queryTour] = location.search.substring(1).split("/");

console.log(queryCity);
console.log(queryTour);

const citySelected = cities.find(city => city.id === queryCity);
const tourSelected = citySelected.tours.find(tour => tour.id === queryTour);

const today = new Date();
const todayMonth = today.getMonth() + 1;
const todayYear = today.getFullYear();

const tourDate = new Date(tourSelected.date + ' ' + tourSelected.time);
const timeDifferenceMs = tourDate - today;
const daysDifference = Math.floor(timeDifferenceMs / (1000 * 60 * 60 * 24));

document.getElementById("city").textContent = citySelected.name;
document.getElementById("date").textContent = `${tourSelected.date} (in ${daysDifference} days)`;
document.getElementById("time").textContent = tourSelected.time;
document.getElementById("places-left").textContent = tourSelected.numberOfPlaces - tourSelected.numberOfPeopleRegistered;
document.getElementById("price").textContent = `${tourSelected.price}.00 €`;

const toast = document.querySelector('.toast');
const cardNumber = document.getElementById('card-number');
const cardHolder = document.getElementById('card-holder');
const month = document.getElementById('month');
const year = document.getElementById('year');
const cvc = document.getElementById('cvc');

const cardNumberLbl = document.getElementById('card-number-lbl');
const cardHolderLbl = document.getElementById('card-holder-lbl');
const dateLbl = document.getElementById('date-lbl');
const cvcLbl = document.getElementById('cvc-lbl');

const purchaseBtn = document.getElementById('purchase');


for (let i = 1; i <= 12; i++) {
    const option = document.createElement("option");
    const monthString = i >= 10 ? i : `0${i}`
    option.text = monthString;
    option.value = monthString;
    month.add(option);
}
for (let i = 0; i < 10; i++) {
    const option = document.createElement("option");
    const yearString = (todayYear + i).toString().slice(-2);
    option.text = yearString;
    option.value = i + 1 >= 10 ? i + 1 : `0${i + 1}`;
    option.value = yearString >= 10 ? yearString : `0${yearString}`;
    year.add(option);
}

cardNumber.oninput = function () {
    const cleanedValue = this.value.replace(/\D/g, '');
    this.value = formatCreditCard(cleanedValue);
};
cardHolder.oninput = letterInput;
cvc.oninput = numberInput;
purchaseBtn.onclick = purchaseTour;

function numberInput(event) {
    const element = event.currentTarget;
    const last = element.value.slice(-1);
    if (!checkIsNumber(last))
        element.value = element.value.slice(0, -1);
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

function clearInsturctions() {
    cardNumberLbl.textContent = '';
    cardHolderLbl.textContent = '';
    dateLbl.textContent = '';
    cvcLbl.textContent = '';
}
function purchaseTour() {
    clearInsturctions();
    const cardHolderName = cardHolder.value.trimRight();
    console.log(cardHolderName);
    if (validateData(cardHolderName)) {
        toast.textContent = 'Tour purchased';
        showAndHideToast();
        setTimeout(() => {
            location.href = `./client-tours.html?${queryCity}/${queryTour}`;
        }, 3500);
    }
    else {
        toast.textContent = 'Correct data';
        showAndHideToast();
        if (cardNumber.value.length < 16)
            cardNumberLbl.innerHTML += '<span> - 16 digits</span>';
        if (cardHolderName == '' || !cardHolderName.includes(' '))
            cardHolderLbl.innerHTML += '<span> - not correct</span>';
        if (month.value == '00' || year.value == '00' || parseInt(month.value) <= todayMonth)
            dateLbl.innerHTML += '<span> - *</span>';
        if (cvc.value.length < 3)
            cvcLbl.innerHTML += '<span> - 3 digits</span>';
    }
}

function validateData(cardHolderName) {
    if (cardNumber.value.length < 16)
        return false;
    if (cardHolderName == '' || !cardHolderName.includes(' '))
        return false;
    if (month.value == '00' || year.value == '00' || parseInt(month.value) <= todayMonth)
        return false;
    if (cvc.value.length < 3)
        return false;
    return true;
}