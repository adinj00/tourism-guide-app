const navigation = document.querySelectorAll(".menu li");

const clientPages = [
    "./client-places.html",
    "./client-tours.html",
    "./client-feed.html",
    "./client-profile.html"
];

const guidePages = [
    "./guide-places.html",
    "./guide-tours.html",
    "./guide-statistic.html",
    "./guide-profile.html"
];

const clientNav = [
    '<i class="fa-solid fa-compass fa-2x"></i><p>Explore</p>',
    '<i class="fa-solid fa-map-location-dot fa-2x"></i><p>Tours</p>',
    '<i class="fa-solid fa-newspaper fa-2x"></i><p>Feed</p>',
    '<i class="fa-solid fa-user fa-2x"></i><p>Profile</p>'
];

const guideNav = [
    '<i class="fa-solid fa-map-location-dot fa-2x"></i><p>Places</p>',
    '<i class="fa-solid fa-calendar-days fa-2x"></i><p>Tours</p>',
    '<i class="fa-solid fa-chart-column fa-2x"></i><p>Statistic</p>',
    '<i class="fa-solid fa-user fa-2x"></i><p>Profile</p>'
];


if (isClient) {
    createNav(clientNav, clientPages);
}
if (isGuide) {
    createNav(guideNav, guidePages);
}

function createNav(navArray, pagesArray) {
    for (let i = 0; i < navigation.length; i++) {
        navigation[i].innerHTML = navArray[i];
        navigation[i].onclick = () => {
            setTimeout(() => {
                location.href = pagesArray[i];
            }, 500);
        }
    }
}
