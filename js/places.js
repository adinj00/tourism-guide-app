//Model

//Creates a city

//Removes a city

//Controller
const removeTextBtn = document.querySelector('i.fa-circle-xmark');
removeTextBtn.onclick = function () {
    const result = filteredCities.filter(city => city.name.toLowerCase().includes(''));
    setTimeout(() => {
        render(result);
    }, 250);
    searchCity.value = '';
}

const btnAll = document.getElementById("all");
const btnAvailable = document.getElementById("available");
const btnUnavailable = document.getElementById("unavailable");
const btnWishList = document.getElementById("wish-list");

const searchCity = document.getElementById("search-city");
const filters = document.querySelectorAll('.filters button');
const place4cities = document.getElementById("cities-list");

let filteredCities = cities;

render();

//View
function render(result = filteredCities) {
    place4cities.innerHTML = "";

    result.forEach(function (city) {
        const element = document.createElement("div");
        element.className = "box";

        element.innerHTML =
            `<div class='picture small-border'>
                <img src='${city.pictures[0]}'>
            </div>
            <div class='details'>
                <h2>${city.name}</h2>
                <span>${city.rating} <i class="fa-solid fa-star"></i></span>
                <button class="more-info" id=${city.id}>More info</button>
            </div>`;
        place4cities.appendChild(element);
    });

    const infos = document.querySelectorAll(".more-info");
    infos.forEach(function (info) {
        info.onclick = getMoreInfo;
    });
}


function getMoreInfo(event) {
    const button = event.currentTarget;
    const idOfCity = button.id;

    setTimeout(() => {
        window.location.href = `./client-place-details.html?${idOfCity}`;
    }, 1000);
}


searchCity.oninput = searchOnInput;
function searchOnInput(event) {
    const input = event.currentTarget.value.toLowerCase();
    const result = filteredCities.filter(city => city.name.toLowerCase().includes(input));
    setTimeout(() => {
        render(result);
    }, 250);
};

for (let i = 0; i < filters.length; i++) {
    filters[i].onclick = function () {
        filtering(filters[i].id);
        setActive(i);
    }
}

function setActive(number) {
    for (let i = 0; i < filters.length; i++) {
        if (number === i)
            filters[i].classList.remove("not-active");
        else
            filters[i].classList.add("not-active");
    }
}

function filtering(id) {
    filteredCities = cities;
    searchCity.value = '';

    if (id == 'available')
        filteredCities = filteredCities.filter(city => city.available == true);
    else if (id == 'unavailable')
        filteredCities = filteredCities.filter(city => city.available == false);
    else if (id == 'wish-list') {
        filteredCities = [];
        for (let i = 0; i < currentUser.wishList.length; i++) {
            const foundCity = cities.find(city => city.id == currentUser.wishList[i]);
            filteredCities.push(foundCity);
        }
    }
    setTimeout(() => {
        render(filteredCities);
    }, 500);
}