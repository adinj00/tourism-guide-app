const posts = document.querySelector('.post-container');
const toast = document.querySelector('.toast');

const currentUser = users.find(user => user.role == 'client');

const profilePic = document.querySelector('.create-post .picture img');
profilePic.src = currentUser.picture;

const navbar = document.querySelector('.navbar');
const uploadPicForm = document.querySelector('form.upload-picture');

const description = document.querySelector('#description')

const locationBorder = document.querySelector('.select');

const pictureFrame = document.querySelector('.picture.frame');
const uploadField = document.querySelector('.upload-field');
const img = document.querySelector('.picture.frame img');
const message = document.querySelector(".msg");
const fileInput = document.getElementById('file-input');
const removeButton = document.querySelector('.remove');

const pictureUpload = document.querySelector('#picture-upload');
pictureUpload.onclick = uploadPicture;

let picture = null;

uploadField.addEventListener('click', addPic);

function addPic() {
    if (!picture)
        fileInput.click();
}

fileInput.addEventListener("change", function (event) {
    const file = event.currentTarget.files[0];
    console.log(file);
    if (file) {
        picLocation(file.name);
        setTimeout(() => {
            showElements();
        }, 1000);
        uploadField.removeEventListener('click', addPic);
        pictureFrame.classList.remove('red-border');
    }
});

function picLocation(fileName) {
    picture = fileName;
    if (!fileName) {
        hideElements();
    }
    else
        setTimeout(() => {
            img.src = "./pictures/community-post/" + picture;
        }, 1000);
}

removeButton.onclick = removePicture;
function removePicture() {
    picLocation(null);
    uploadField.addEventListener('click', addPic);
}

function hideElements() {
    removeButton.classList.add("hidden");
    img.classList.add("hidden");
    message.classList.remove("hidden");
    uploadField.classList.remove("hidden");
}
function showElements() {
    removeButton.classList.remove("hidden");
    img.classList.remove("hidden");
    message.classList.add("hidden");
    uploadField.classList.add("hidden");
}

const buttonAddPic = document.querySelector('.create-post button.image');
buttonAddPic.onclick = addCommunityPic;
function addCommunityPic() {
    buttonAddPic.firstChild.classList.toggle('fa-image');
    buttonAddPic.firstChild.classList.toggle('fa-xmark');
    if (buttonAddPic.firstChild.classList.contains('fa-xmark'))
        buttonAddPic.firstChild.classList.add('fa-xl');
    else
        buttonAddPic.firstChild.classList.remove('fa-xl');

    if (uploadPicForm.style.maxHeight) {
        uploadPicForm.style.maxHeight = null;
        if (picture || description.value != '' || citySelect.value != -1) {
            removePicture();
            description.value = '';
            citySelect.value = -1;
        }
    } else {
        uploadPicForm.style.maxHeight = uploadPicForm.scrollHeight + "px";
    }
}

function uploadPicture() {
    pictureFrame.classList.remove('red-border');
    locationBorder.classList.remove('red-border');
    if (validateData()) {
        const todayDate = new Date();
        const year = todayDate.getFullYear();
        const month = todayDate.getMonth() + 1;
        const date = todayDate.getDate();
        const dateString = `${year}-${month < 10 ? "0" + month : month}-${date < 10 ? "0" + date : date}`;

        const hour = todayDate.getHours();
        const minute = todayDate.getMinutes();
        const timeString = `${hour >= 10 ? hour : '0' + hour}-${minute >= 10 ? minute : '0' + minute}`;

        currentUser.posts.unshift(
            {
                id: '' + currentUser.posts.length + 10,
                picture: img.src,
                description: description.value.trim(),
                date: dateString, time: timeString,
                cityId: citySelect.value,
                likes: 0,
                shares: 0,
                views: 0
            }
        );
        setTimeout(() => {
            addCommunityPic();
            render();
        }, 1000);
    }
    else {
        toast.textContent = 'Add photo and location';
        if (!picture) {
            pictureFrame.classList.add('red-border');
        }
        if (citySelect.value == -1) {
            locationBorder.classList.add('red-border');
        }
        toast.textContent = 'Photo and location';
        showAndHideToast();
    }
}

function validateData() {
    if (!picture)
        return false;
    if (citySelect.value == -1)
        return false;
    return true;
}

render();
function render() {
    posts.innerHTML = '';

    users.forEach(user => {
        if (user.role == 'client' && user.posts) {
            user.posts.forEach(post => {
                const element = document.createElement("div");
                element.className = "box";

                const city = cities.find(city => city.id == post.cityId);
                element.innerHTML =
                    `<div class="info">
                        <div class="picture profile-small">
                            <img class="profile" src=${user.picture} alt="Profile picture">
                        </div>
                        <div>
                            <h4>${user.name}</h4>
                            <p>${city.name}</p>
                        </div>
                    </div>
                    <p class="date">${post.date}</p>
                    <p class="time">${post.time}</p>
                    <div class='picture small-border'>
                        <img src=${post.picture}>
                    </div>
                    <div class="details">
                        <div>
                            <button id=${user.id}-${post.id} class="heart"><i class="fa-regular fa-heart"></i>${post.likes}</button>
                            <button class="share"><i class="fa-solid fa-share"></i>${post.shares}</button>
                        </div>
                        <span><i class="fa-regular fa-eye"></i>${post.views}</span>
                    </div >
        <p class="description">${post.description}</p>`;

                posts.appendChild(element);
            });
        }
    });

    const likes = document.querySelectorAll('.details .heart');
    const shares = document.querySelectorAll('.details .share');

    likes.forEach(like => {
        like.onclick = likePhoto;
    });
    shares.forEach(share => {
        share.onclick = function () {
            toast.textContent = 'Link copied';
            showAndHideToast();
        }
    });
}


function likePhoto(event) {
    const button = event.currentTarget;
    const [userId, postId] = button.id.split('-');

    let likes;

    const heart = button.firstChild;
    const buttonText = button.lastChild;

    if (heart.classList.contains('fa-regular')) {
        button.classList.add('active');
        likes = ++users.find(user => user.id == userId).posts.find(post => post.id == postId).likes;
        console.log(likes);
    }
    if (heart.classList.contains('fa-solid')) {
        button.classList.remove('active');
        likes = --users.find(user => user.id == userId).posts.find(post => post.id == postId).likes;
    }
    buttonText.textContent = likes;

    heart.classList.toggle('fa-regular');
    heart.classList.toggle('fa-solid');
}
const citySelect = document.querySelector('#city-select');
cities.forEach(optionValue => {
    const option = document.createElement("option");
    option.text = optionValue.name;
    option.value = optionValue.id;
    citySelect.add(option);
});