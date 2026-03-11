const totalEarning = document.querySelector(".total-earning");
const noOfPlaces = document.querySelector(".no-of-places");
const totalTourists = document.querySelector(".total-tourists");
const totalTours = document.querySelector(".total-tours");

let totalEarningNum = 0;
let totalTouristsNum = 0;
let totalToursNum = 0;
const arrayEarningPerCity = [];
const arrayTouristsPerCity = [];

for (const city of cities) {
    totalToursNum += city.tours.length;
    let EarningPerCity = 0;
    let TouristsPerCityNum = 0;
    for (const tour of city.tours) {
        totalTouristsNum += tour.numberOfPeopleRegistered;
        totalEarningNum += tour.price * tour.numberOfPeopleRegistered;
        EarningPerCity += tour.price * tour.numberOfPeopleRegistered;
        TouristsPerCityNum += tour.numberOfPeopleRegistered;
    }
    arrayEarningPerCity.push(EarningPerCity);
    arrayTouristsPerCity.push(TouristsPerCityNum);
}

console.log(arrayEarningPerCity);
console.log(arrayTouristsPerCity);

totalEarning.innerHTML = totalEarningNum + ' €' + '<br>' + '<span>Earned</span>';
totalTourists.innerHTML = totalTouristsNum + '  <span>Tourists</span>';
noOfPlaces.innerHTML = cities.length + '  <span>Places</span>';
totalTours.innerHTML = totalToursNum + '  <span>Tours</span>';

// ------------------------------------
const colors = [{
    name: 'Teal',
    code: 'rgba(75, 192, 192, 0.6)'
},
{
    name: 'Magenta',
    code: 'rgba(192, 75, 192, 0.6)'
},
{
    name: 'Yellow',
    code: 'rgba(192, 192, 75, 0.6)'
},
{
    name: 'Blue',
    code: 'rgba(75, 75, 192, 0.6)'
},
{
    name: 'Red',
    code: 'rgba(192, 75, 75, 0.6)'
},
{
    name: 'Green',
    code: 'rgba(75, 192, 75, 0.6)'
},
{
    name: 'Orange',
    code: 'rgba(192, 128, 75, 0.6)'
},
{
    name: 'Cyan',
    code: 'rgba(128, 192, 192, 0.6)'
}]
const ColorsCode = [];
for (const color of colors) {
    ColorsCode.push(color.code);
}


// var ctx = document.getElementById('myChart-1').getContext('2d');
var ctx2 = document.getElementById('myChart-2').getContext('2d');
var ctx3 = document.getElementById('myChart-3').getContext('2d');

// var weeklyData = {
//     labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], // Replace with your week labels
//     datasets: [{
//         label: 'Weekly Values',
//         // label: '',
//         data: [10, 20, 15, 25], // Replace with your actual data
//         backgroundColor: ['red', 'blue', 'green', 'white'],
//         // backgroundColor: 'rgba(75, 192, 192, 0.6)', // Customize the bar color
//         borderColor: 'rgba(75, 192, 192, 1)', // Customize the border color
//         borderWidth: 1, // Border width
//     }]
// };

// var myChart = new Chart(ctx, {
//     type: 'bar', // Set chart type to bar for a column chart
//     data: weeklyData,
//     options: {
//         scales: {
//             y: {
//                 beginAtZero: true // Start the y-axis at 0
//             }
//         },
//         plugins: {
//             legend: {
//                 display: false // Hide the legend
//             }
//         }
//     }
// });

const cityNames = [];
for (const city of cities) {
    cityNames.push(city.name);
}

weeklyData = {
    labels: cityNames, // Replace with your week labels
    datasets: [{
        label: 'Earings',
        // label: '',
        data: arrayEarningPerCity, // Replace with your actual data
        // backgroundColor: ['red', 'blue', 'green', 'white'],
        backgroundColor: ColorsCode,
        // backgroundColor: 'rgba(75, 192, 192, 0.6)', // Customize the bar color
        borderColor: 'rgba(75, 192, 192, 1)', // Customize the border color
        borderWidth: 1, // Border width
    }]
};

myChart = new Chart(ctx2, {
    type: 'bar', // Set chart type to bar for a column chart
    data: weeklyData,
    options: {
        scales: {
            y: {
                beginAtZero: true // Start the y-axis at 0
            }
        },
        plugins: {
            legend: {
                display: false // Hide the legend
            }
        }
    }
});

weeklyData = {
    labels: cityNames, // Replace with your week labels
    datasets: [{
        label: 'Tourists',
        // label: '',
        data: arrayTouristsPerCity, // Replace with your actual data
        // backgroundColor: ['red', 'blue', 'green', 'white'],
        backgroundColor: ColorsCode,
        // backgroundColor: 'rgba(75, 192, 192, 0.6)', // Customize the bar color
        borderColor: 'rgba(75, 192, 192, 1)', // Customize the border color
        borderWidth: 1, // Border width
    }]
};

myChart = new Chart(ctx3, {
    type: 'bar', // Set chart type to bar for a column chart
    data: weeklyData,
    options: {
        scales: {
            y: {
                beginAtZero: true // Start the y-axis at 0
            }
        },
        plugins: {
            legend: {
                display: false // Hide the legend
            }
        }
    }
});