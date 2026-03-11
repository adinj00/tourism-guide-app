function showModal() {
    setTimeout(() => {
        blurBackground.classList.remove("hidden");
    }, 100);
    setTimeout(() => {
        deleteModal.classList.remove("hidden");
    }, 100);
    setTimeout(() => {
        deleteModal.classList.remove("hidden-modal");
    }, 400);
}

function hideModal() {
    setTimeout(() => {
        deleteModal.classList.add("hidden-modal");
    }, 100);
    setTimeout(() => {
        deleteModal.classList.add("hidden");
    }, 400);
    setTimeout(() => {
        blurBackground.classList.add("hidden");
    }, 400);
}