const upcomingTours = document.querySelector('.upcoming-container');
const uratedTours = document.querySelector('.urated-container');
const finishedTours = document.querySelector('.finished-container');

const userSelected = users.find(user => user.role === 'client');

// const todayDate = new Date('2023-09-13');
// const todayDate = new Date('2023-09-25 08:01');

const [queryCity, queryTour] = location.search.substring(1).split("/");
console.log(queryCity);
console.log(queryTour);

if (queryCity && queryTour)
    userSelected.bookedTours.unshift({ cityId: queryCity, tourId: queryTour, raating: '', comment: '', barcode: '' });

render();
function render() {
    const todayDate = new Date();

    upcomingTours.innerHTML = "";
    uratedTours.innerHTML = "";
    finishedTours.innerHTML = "";

    cities.forEach(city => {
        city.tours.forEach(tour => {
            userSelected.bookedTours.forEach(bookedTour => {
                if (bookedTour.cityId == city.id && bookedTour.tourId == tour.id) {
                    const tourDate = new Date(tour.date + ' ' + tour.time);
                    if (todayDate < tourDate) {
                        bookedTour.barcode = barcode(bookedTour)
                        // Calculate the time difference in milliseconds
                        const timeDifferenceMs = tourDate - todayDate;

                        // Calculate the time difference in days
                        const daysDifference = Math.floor(timeDifferenceMs / (1000 * 60 * 60 * 24));
                        const hoursDifference = Math.floor(timeDifferenceMs / (1000 * 60 * 60));
                        const daysDifferenceString = daysDifference > 0 ? `${daysDifference} days left` : hoursDifference > 0 ? `${hoursDifference} hours left` : 'Less than 1h';

                        upcomingTours.innerHTML +=
                            `<div class="box">
                            <div class="picture square">
                                <img src=${city.pictures[0]}>
                            </div>
                            <div class="tour-details">
                                <h3><i class="fa-solid fa-location-dot"></i>${city.name}</h3>
                                <p><i class="fa-solid fa-calendar-days"></i>${tour.date}</p>
                                <p><i class="fa-solid fa-calendar-day"></i>${daysDifferenceString}</p>
                                <p><i class="fa-solid fa-clock"></i>${tour.time}</p>
                            </div>
                            <button id=${city.id}-${tour.id} class="ticket">Ticket</button>
                            <span id=${city.id}-${tour.id} class="corner remove">
                                <i class="fa-solid fa-xmark"></i>
                            </span>
                        </div>`;

                        const tickets = document.querySelectorAll('.ticket');
                        tickets.forEach(ticket => {
                            ticket.onclick = showTicket;
                        });

                        const cancels = document.querySelectorAll('.remove');
                        cancels.forEach(cancel => {
                            cancel.onclick = cancelTour;
                        });
                    }
                    if (todayDate >= tourDate) {
                        if (!bookedTour.rating && !bookedTour.comment) {
                            uratedTours.innerHTML +=
                                `<div class="box">
                                <div class="picture square-mid">
                                    <img src=${city.pictures[0]}>
                                </div>
                                <h3 class="city-name"><i class="fa-solid fa-location-dot"></i>${city.name}</h3>
                                <p class="tour-date"><i class="fa-solid fa-calendar-days"></i>${tour.date}</p>
                                <div class="tour-details">
                                    <div class="star-rating">
                                        <i class="fa-solid fa-star" data-rating="1"></i>
                                        <i class="fa-solid fa-star" data-rating="2"></i>
                                        <i class="fa-solid fa-star" data-rating="3"></i>
                                        <i class="fa-solid fa-star" data-rating="4"></i>
                                        <i class="fa-solid fa-star" data-rating="5"></i>
                                    </div>
                                    <textarea maxlength="100" rows="3" placeholder="Leave feedback 100 characters" spellcheck="false"></textarea>
                                </div>
                                <button id=${city.id}-${tour.id} class="rate">Rate</button>
                                </div>`;

                            const rates = document.querySelectorAll('.rate');
                            rates.forEach(rate => {
                                rate.onclick = rateTour;
                            });

                            const tours = document.querySelectorAll('.urated-container .star-rating');
                            makeRatingSystem(tours);
                        }
                        else {
                            finishedTours.innerHTML +=
                                `<div class="box">
                                    <div class="picture square-mid">
                                        <img src=${city.pictures[0]}>
                                    </div>
                                    <h3 class="city-name"><i class="fa-solid fa-location-dot"></i>${city.name}</h3>
                                    <p class="tour-date"><i class="fa-solid fa-calendar-days"></i>${tour.date}</p>
                                    <div class="tour-details">
                                        <div class="star-rating">
                                            <i class="fa-solid fa-star" data-rating="1"></i>
                                            <i class="fa-solid fa-star" data-rating="2"></i>
                                            <i class="fa-solid fa-star" data-rating="3"></i>
                                            <i class="fa-solid fa-star" data-rating="4"></i>
                                            <i class="fa-solid fa-star" data-rating="5"></i>
                                        </div>
                                        <div class="review">"${bookedTour.comment}"</div>
                                    </div>
                                </div>`;

                            const tours = document.querySelectorAll('.finished-container .star-rating');
                            getRating(tours, bookedTour.rating);
                        }
                    }
                }
            });
        });
    });
}

function showTicket(event) {
    const element = event.currentTarget;
    const [cityId, tourId] = element.id.split('-');
    const city = cities.find(city => city.id === cityId);

    deleteModal = document.querySelector(".delete-modal.ticket-modal");
    deleteModal.querySelector("#point").innerHTML = iconPoint;
    deleteModal.querySelector("#name").innerHTML = iconGuide;
    deleteModal.querySelector("#number").innerHTML = iconPhone;

    const barcode = userSelected.bookedTours.find(tour => tour.cityId == cityId && tour.tourId == tourId).barcode;
    const guide = users.find(user => user.role === 'guide');

    deleteModal.querySelector("h1").textContent = city.name + " tour ticket";
    deleteModal.querySelector("#point").innerHTML += city.meetingPoint;
    deleteModal.querySelector("#name").innerHTML += guide.name;
    deleteModal.querySelector("#number").innerHTML += guide.phoneNumber;

    cities.find(city => city.id == cityId).name + " ticket barcode";
    showModal();
    JsBarcode("#barcode", barcode, {
        lineColor: '#ffffff',
        background: '#262626'
    });
}

function cancelTour(event) {
    const element = event.currentTarget;
    const [cityId, tourId] = element.id.split('-');

    const tour = cities.find(city => city.id == cityId).tours.find(tour => tour.id == tourId);
    const todayDate = new Date();
    const tourDate = new Date(tour.date + ' ' + tour.time);
    // const tourDate = new Date('2023-09-17' + ' ' + '15:13');

    if (Math.floor((tourDate - todayDate) / (1000 * 60 * 60 * 24)) < 3) {
        toast.textContent = "Less than 3 days left Can't cancel";
        showAndHideToast();
        return;
    }

    deleteModal = document.querySelector(".delete-modal.for-cancel");
    deleteModal.querySelector("h1").textContent = "Cancel " + cities.find(city => city.id == cityId).name + " tour?";

    showModal();
    confirmTourCancel.onclick = function () {
        hideModal();
        userSelected.bookedTours = userSelected.bookedTours.filter(tour => tour.cityId != cityId || tour.tourId != tourId);

        console.log(users);

        setTimeout(() => {
            render();
        }, 250);
    }
}

const toast = document.querySelector(".toast");
const blurBackground = document.querySelector(".blur");
let deleteModal = document.querySelector(".delete-modal");
blurBackground.onclick = hideModal;

const confirmTourCancel = document.getElementById('remove');
const keepTour = document.getElementById('cancel');
keepTour.onclick = hideModal;

const iconPoint = '<i class="fa-solid fa-map-pin"></i>';
const iconGuide = '<i class="fa-solid fa-street-view"></i>';
const iconPhone = '<i class="fa-solid fa-phone"></i>';

function rateTour(event) {
    const element = event.currentTarget;
    const [cityId, tourId] = element.id.split('-');

    const tour = element.parentNode.querySelector('.tour-details');

    const stars = tour.querySelectorAll('.fa-star');
    const review = tour.querySelector('textarea');

    review.classList.remove('red-border');
    let counter = 0;
    stars.forEach((star) => {
        console.log(star.style.color);
        if (star.style.color == '' || star.style.color == 'gray')
            return;
        counter++;
    });

    console.log(counter);
    if (counter > 0 && review.value.trim() !== '') {
        const unratedTour = userSelected.bookedTours.find(tour => tour.cityId == cityId && tour.tourId == tourId);

        unratedTour.rating = '' + counter;
        unratedTour.comment = review.value.trim();

        console.log(users);
        setTimeout(() => {
            render();
        }, 250);
    }
    else {
        if (review.value.trim() == '')
            review.classList.add('red-border');
        toast.textContent = "Stars and feedback";
        showAndHideToast();
    }
}
