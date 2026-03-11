const fileInput = document.getElementById('file-input');
const previewContainer = document.getElementById('preview');

fileInput.addEventListener('change', handleFileSelect);

function handleFileSelect(event) {
    const files = event.target.files;
    for (const file of files) {
        const reader = new FileReader();

        reader.onload = function (event) {
            const imageUrl = event.target.result;

            const previewDiv = document.createElement('div');
            previewDiv.classList.add('image-preview');

            const image = new Image();
            image.src = imageUrl;

            const removeButton = document.createElement('button');
            removeButton.classList.add('remove-button');
            removeButton.textContent = 'x';
            removeButton.addEventListener('click', () => {
                previewContainer.removeChild(previewDiv);
            });

            previewDiv.appendChild(image);
            previewDiv.appendChild(removeButton);
            previewContainer.appendChild(previewDiv);
        };

        reader.readAsDataURL(file);
    }
}

const addButton = document.createElement('button');
addButton.classList.add('add-button');
addButton.textContent = '+ Add Picture';
addButton.addEventListener('click', () => {
    fileInput.click();
});

previewContainer.appendChild(addButton);
