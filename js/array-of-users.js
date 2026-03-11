//Model
let users = [
    {
        id: "0",
        name: "Adin Jugo",
        email: "adin.jugo@edu.fit.ba",
        phoneNumber: "+38761654321",
        password: "12345678",
        picture: "./pictures/profile/poki-brada.jpg",
        country: "Bosnia and Herzegovina",
        city: "Sarajevo",
        role: "client",
        isMale: true,
        referralEarned: '12.50 €',
        posts: [],
        wishList: [0, 5, 7],
        bookedTours: [
            {
                cityId: 1,
                tourId: 7,
                // rating: '',
                // comment: ''
            },
            {
                cityId: 3,
                tourId: 7,
                // rating: '',
                // comment: ''
            },
            {
                cityId: 6,
                tourId: 7,
                // rating: '',
                // comment: ''
            },
            {
                cityId: 2,
                tourId: 4,
                // rating: '',
                // comment: '',
                // barcode: 'ABC-abc-1244'
            },
            {
                cityId: 0,
                tourId: 3,
                // rating: '',
                // comment: '',
                // barcode: 'ABC-abc-1222'
            },
            {
                cityId: 7,
                tourId: 2,
                rating: '4',
                comment: 'ekstra drama',
                // barcode: 'ABC-abc-1233'
            }
        ]
    },
    {
        id: "1",
        name: "Ernad Bajric",
        email: "ernad.bajric@edu.fit.ba",
        phoneNumber: "+387 61 123 456",
        password: "87654321",
        picture: "./pictures/profile/profile1.jpg",
        country: "Bosnia and Herzegovina",
        city: "Sarajevo",
        role: "guide",
        isMale: true,
    },
    { id: "2", name: "Daniel Adams", phoneNumber: "+44 20 7777 8888", picture: "./pictures/profile/profile6.png", role: "client", posts: [{ id: "0", picture: "./pictures/community-post/blagaj.jpg", description: "Real refreshment for the eyes and body on hot days", date: "2023-09-15", time: "18:28", cityId: "4", likes: 26, shares: 22, views: 50 }] },
    { id: "3", name: "Emily King", phoneNumber: "+61 2 8888 7777", picture: "./pictures/profile/profile7.jpeg", role: "client", posts: [{ id: "0", picture: "./pictures/community-post/sarajevo.jpg", description: "Das ist Walter", date: "2023-09-15", time: "18:28", cityId: "0", likes: 26, shares: 22, views: 50 }] },
    { id: "4", name: "Emma Parker", phoneNumber: "+34 93 888 77 66", picture: "./pictures/profile/profile8.jpg", role: "client", posts: [{ id: "0", picture: "./pictures/community-post/pocitelj.jpg", description: "A pearl in the south of Herzegovina", date: "2023-09-15", time: "18:28", cityId: "2", likes: 26, shares: 22, views: 50 }] },
    { id: "5", name: "Ethan Morris", phoneNumber: "+33 1 88 77 66 55", picture: "./pictures/profile/profile9.jfif", role: "client", posts: [{ id: "0", picture: "./pictures/community-post/travnik.jpg", description: "if you want to eat and enjoy, come to Travnik", date: "2023-09-15", time: "18:28", cityId: "6", likes: 26, shares: 22, views: 50 }] },
    { id: "6", name: "Harper Mitchell", phoneNumber: "+49 30 77777777", picture: "./pictures/profile/profile10.jpg", role: "client", posts: [{ id: "0", picture: "./pictures/community-post/jajce.jpg", description: "A medieval town in the heart of Bosnia", date: "2023-09-15", time: "18:28", cityId: "7", likes: 26, shares: 22, views: 50 }] },
    { id: "7", name: "Henry Carter", phoneNumber: "+82 2 7777 7777", picture: "./pictures/profile/profile11.png", role: "client", posts: [{ id: "0", picture: "./pictures/community-post/bihac.jpg", description: "A sight that leaves no one indifferent", date: "2023-09-15", time: "18:28", cityId: "3", likes: 26, shares: 22, views: 50 }] },
    { id: "8", name: "Lily Cooper", phoneNumber: "+52 55 7777 7777", picture: "./pictures/profile/profile12.jfif", role: "client", posts: [{ id: "0", picture: "./pictures/community-post/kravice.jpg", description: "Scenes that cannot be seen everywhere", date: "2023-09-15", time: "18:28", cityId: "5", likes: 26, shares: 22, views: 50 }] },
    { id: "9", name: "Logan Hill", phoneNumber: "+353 1 888 8888", picture: "./pictures/profile/profile13.jfif", role: "client", posts: [{ id: "0", picture: "./pictures/community-post/mostar.jpg", description: "Beautiful place, can't wait to come again", date: "2023-09-15", time: "18:28", cityId: "1", likes: 26, shares: 22, views: 50 }] }
];

//Creates a profile
function createUser(email, password, role, phone) {
    const id = '' + users.length;

    users.push({
        id: id,
        email: email,
        password: password,
        role: role,
        phone: phone
    });
}

//Removes a profile
function removeUser(idToDelete) {
    users = users.filter(function (profile) {
        return profile.id !== idToDelete;
    });
}


//Controller
function addUser() {
    //code
    createUser(title, dueDate);
    render();
}

function deleteUser(event) {
    const deleteButton = event.target;
    const idToDelete = deleteButton.id;

    removeUser(idToDelete);
    render();
}

function barcode(item) {
    return `ABC-abc-${item.cityId}${item.cityId}${item.tourId}${item.tourId}`;
}