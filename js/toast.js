function showAndHideToast() {
    setTimeout(() => {
        toast.classList.remove("hidden");
    }, 500);
    setTimeout(() => {
        toast.classList.remove("hidden-toast");
    }, 1000);
    setTimeout(() => {
        toast.classList.add("hidden-toast");
    }, 3000);
    setTimeout(() => {
        toast.classList.add("hidden");
    }, 3500);
}