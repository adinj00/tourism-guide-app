const removeTextBtn = document.querySelector('i.fa-circle-xmark');
removeTextBtn.onclick = function () {
    const result = cities.filter(city => city.name.toLowerCase().includes(''));
    setTimeout(() => {
        render(result);
    }, 250);
    searchCity.value = '';
}

const searchCity = document.getElementById("search-city");
const place4cities = document.getElementById("cities-list");
const addCityBtn = document.querySelector(".add-city");

const cancel = document.querySelector("#cancel");
const del = document.querySelector("#remove");

const blurBackground = document.querySelector(".blur");
const deleteModal = document.querySelector(".delete-modal");

addCityBtn.onclick = editOrAddCity;

render();

//View
function render(result = cities) {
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
                <div class="btn">
                    <button class="delete" id="${city.id}"><i class="fa-solid fa-trash-can"></i></button>
                    <button class="edit" id="${city.id}"><i class="fa-solid fa-pen-to-square"></i></button>
                </div>
            </div>`;
        place4cities.appendChild(element);
    });

    const edit = document.querySelectorAll(".edit");
    edit.forEach(function (edt) {
        edt.onclick = editOrAddCity;
    });

    const deletes = document.querySelectorAll(".delete");
    deletes.forEach(function (del) {
        del.onclick = deleteCity;
    });
}

function editOrAddCity(event) {
    const button = event.currentTarget;
    const idOfCity = button.id;

    setTimeout(() => {
        location.href = `./guide-place-update.html?${idOfCity != '' ? idOfCity : ''}`;
    }, 500);
}

function deleteCity(event) {
    const deleteButton = event.currentTarget;
    const idToDelete = deleteButton.id;

    deleteModal.querySelector("h1").textContent = "Remove " + cities.find(city => city.id === idToDelete).name + "?";

    showModal();

    del.onclick = function () {
        hideModal();
        removeCity(idToDelete);
        setTimeout(() => {
            render();
        }, 250);
    }
    cancel.onclick = hideModal;
    blurBackground.onclick = hideModal;
}

searchCity.oninput = searchOnInput;
function searchOnInput(event) {
    const input = event.currentTarget.value.toLowerCase();
    const result = cities.filter(city => city.name.toLowerCase().includes(input));
    setTimeout(() => {
        render(result);
    }, 250);
}