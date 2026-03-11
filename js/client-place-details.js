const queryString = location.search.substring(1);
const citySelected = cities.find(city => city.id === queryString);

const currentUser = users.find(user => user.role == "client");

let index = 0;

function renderImage() {
    const img = document.createElement('img');
    img.src = citySelected.pictures[index];
    picture.appendChild(img);

    for (let i = 0; i < citySelected.pictures.length; i++) {
        const dot = document.createElement('span');
        dot.className = "dot";
        dot.innerHTML = "&#9679;"
        if (i === 0)
            dot.classList.add("active");
        document.getElementById('placement').appendChild(dot);
    }

    const dots = document.querySelectorAll(".dot");
    for (let i = 0; i < dots.length; i++) {
        dots[i].onclick = function () {
            move(i);
        }
    }
}

function move(picNumber) {
    const img = picture.getElementsByTagName('img')[0];
    img.src = citySelected.pictures[picNumber];
    const dots = document.querySelectorAll(".dot");
    for (let i = 0; i < dots.length; i++) {
        if (picNumber === i)
            dots[i].classList.add("active");
        else
            dots[i].classList.remove("active");
    }
}

const box = document.querySelector(".box");

const picture = document.querySelector('.picture');
const title = document.querySelector(".title");
const heart = document.querySelector(".fa-heart");

const description = document.querySelector(".description");
const dates = document.querySelector(".dates");

const desc = document.querySelector(".desc");

const date = document.querySelector(".date");
const placesLeft = document.querySelector(".places-left");
const price = document.querySelector(".price");

const attractionsContainer = document.querySelector(".attractions-container");

let hasInWishList = false;

// const googleMaps = document.querySelector("iframe");

render();
renderImage();
renderHeart();


function renderHeart() {
    if (hasInWishList) {
        heart.classList.remove("fa-regular");
        heart.classList.add("fa-solid");
    }
    else {
        heart.classList.add("fa-regular");
        heart.classList.remove("fa-solid");
    }
    console.log(hasInWishList);
    console.log(currentUser.wishList);
}

heart.onclick = changeHeart;
function changeHeart() {
    hasInWishList = hasInWishList ? false : true;
    if (hasInWishList)
        currentUser.wishList.push(parseInt(queryString));
    else
        currentUser.wishList = currentUser.wishList.filter(cityId => cityId != queryString);
    renderHeart();
}

function render() {
    document.title += ` ${citySelected.name}`;

    title.textContent = citySelected.name;
    description.textContent = citySelected.descriptionEnglish;

    hasInWishList = currentUser.wishList.find(cityId => cityId == queryString) >= 0 ? true : false;

    for (let i = 0; i < citySelected.attractions.length; i++) {
        const attraction = document.createElement("button");
        attraction.className = "attraction";
        attraction.textContent = citySelected.attractions[i];
        attractionsContainer.appendChild(attraction);
    }

    const todayDate = new Date();

    for (let i = 0; i < citySelected.tours.length; i++) {

        const remaingPlaces = citySelected.tours[i].numberOfPlaces - citySelected.tours[i].numberOfPeopleRegistered;
        const bookedTourThisCity = currentUser.bookedTours.find(bookedTour => bookedTour.cityId == queryString && bookedTour.tourId == citySelected.tours[i].id)
        if (!citySelected.available || remaingPlaces == 0 || (Date.parse(citySelected.tours[i].date + ' ' + citySelected.tours[i].time) <= Date.parse(todayDate)) || bookedTourThisCity)
            continue;

        const tourBox = document.createElement("div");
        tourBox.className = "box";

        tourBox.innerHTML =
            `<div class="date">${citySelected.tours[i].date}</div>
            <div class="places-left">${remaingPlaces} left</div>
            <button id=${citySelected.tours[i].id} class="price">Buy ${citySelected.tours[i].price} €</button>`
        dates.appendChild(tourBox);
    }

    if (!dates.hasChildNodes()) {
        dates.innerHTML += `<div>None available</div>`;
        desc.remove();
        return;
    }

    const prices = document.querySelectorAll(".price");
    prices.forEach(function (price) {
        price.onclick = buyTour;
    });
    // box.innerHTML += citySelected.map;
    // googleMaps.src = citySelected.map;
}

const prev = document.querySelector(".viewer__prev");
const next = document.querySelector(".viewer__next");

prev.onclick = changeImage;
next.onclick = changeImage;

function changeImage(event) {
    const buttonClass = event.currentTarget.className;
    if (buttonClass === "viewer__next") {
        index++;
        index = index % citySelected.pictures.length;
    }
    if (buttonClass === "viewer__prev") {
        index--;
        index = index < 0 ? citySelected.pictures.length - 1 : index;
    }
    move(index);
}

function buyTour(event) {
    const button = event.currentTarget;
    const idOfTour = button.id;

    setTimeout(() => {
        location.href = `./client-buy-tour.html?${citySelected.id}/${idOfTour}`;
    }, 1000);
}

const backHistory = document.querySelector(".back-history");
backHistory.onclick = function () {
    setTimeout(() => {
        location.href = "./client-places.html";
    }, 1000);
} 