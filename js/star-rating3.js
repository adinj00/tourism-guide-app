const selectedRating = document.getElementById('selected-rating');

function makeRatingSystem(tours) {
    tours.forEach((tour) => {
        const stars = tour.querySelectorAll('.fa-star');
        let currentRating = 0;

        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                const rating = star.getAttribute('data-rating');
                selectedRating.textContent = `You rated this product: ${rating} stars`;

                currentRating = rating;
                stars.forEach((s, i) => {
                    if (i <= index) {
                        s.style.color = '#ffd700ab';
                    } else {
                        s.style.color = 'gray';
                    }
                });

                // You can also send the rating to a server here if needed.
            });

            star.addEventListener('mouseover', () => {
                stars.forEach((s, i) => {
                    if (i <= index) {
                        s.style.color = '#ffd700ab'; /* Lighter gold color */
                    } else {
                        s.style.color = 'gray';
                    }
                });
            });

            star.addEventListener('mouseout', () => {
                stars.forEach((s, i) => {
                    if (i < currentRating) {
                        s.style.color = '#ffd700ab';
                    } else {
                        s.style.color = 'gray';
                    }
                });
            });
        });
    });
}

function getRating(tours, mark) {
    tours.forEach((tour) => {
        const stars = tour.querySelectorAll('.fa-star');

        stars.forEach((star, index) => {
            // Set initial star colors based on the data-rating attribute
            const rating = star.getAttribute('data-rating');
            if (rating <= mark) {
                star.style.color = '#ffd700ab';
            } else {
                star.style.color = 'gray';
            }
        });
    });
}