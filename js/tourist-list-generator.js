// Array of 50 people with first and last names
const peopleNames = [
    { name: "Alice Johnson", phoneNumber: "+1 (555) 123-4567" },
    { name: "Bob Smith", phoneNumber: "+1 (555) 987-6543" },
    { name: "Charlie Davis", phoneNumber: "+44 20 7123 4567" },
    { name: "David Wilson", phoneNumber: "+61 2 9876 5432" },
    { name: "Ella Martinez", phoneNumber: "+34 91 123 45 67" },
    { name: "Frank Brown", phoneNumber: "+33 1 23 45 67 89" },
    { name: "Grace Taylor", phoneNumber: "+49 30 12345678" },
    { name: "Hannah Lee", phoneNumber: "+82 2 1234 5678" },
    { name: "Isabella Rodriguez", phoneNumber: "+52 55 1234 5678" },
    { name: "Jack Harris", phoneNumber: "+353 1 123 4567" },
    { name: "James Clark", phoneNumber: "+64 9-123 4567" },
    { name: "Liam Lewis", phoneNumber: "+39 02 1234 5678" },
    { name: "Lucy Turner", phoneNumber: "+31 20 123 4567" },
    { name: "Mia Turner", phoneNumber: "+46 8 123 456 78" },
    { name: "Noah Baker", phoneNumber: "+55 11 1234-5678" },
    { name: "Oliver Nelson", phoneNumber: "+47 21 12 34 56" },
    { name: "Olivia White", phoneNumber: "+45 12 34 56 78" },
    { name: "Sophia Scott", phoneNumber: "+41 44 123 45 67" },
    { name: "William Moore", phoneNumber: "+81 3-1234-5678" },
    { name: "Ava Allen", phoneNumber: "+91 11 1234 5678" },
    { name: "Benjamin Wright", phoneNumber: "+1 (555) 111-2222" },
    { name: "Chloe Hall", phoneNumber: "+1 (555) 222-3333" },
    { name: "Daniel Adams", phoneNumber: "+44 20 7777 8888" },
    { name: "Emily King", phoneNumber: "+61 2 8888 7777" },
    { name: "Emma Parker", phoneNumber: "+34 93 888 77 66" },
    { name: "Ethan Morris", phoneNumber: "+33 1 88 77 66 55" },
    { name: "Harper Mitchell", phoneNumber: "+49 30 77777777" },
    { name: "Henry Carter", phoneNumber: "+82 2 7777 7777" },
    { name: "Lily Cooper", phoneNumber: "+52 55 7777 7777" },
    { name: "Logan Hill", phoneNumber: "+353 1 888 8888" },
    { name: "Madison Green", phoneNumber: "+64 9-888 8888" },
    { name: "Mason Walker", phoneNumber: "+39 02 8888 8888" },
    { name: "Matthew Phillips", phoneNumber: "+31 20 777 8888" },
    { name: "Michael Perez", phoneNumber: "+46 8 888 888 88" },
    { name: "Olivia Reed", phoneNumber: "+55 11 8888-8888" },
    { name: "Oliver Wood", phoneNumber: "+47 21 88 88 88" },
    { name: "Olivia Powell", phoneNumber: "+45 12 88 88 88" },
    { name: "Olivia Hayes", phoneNumber: "+41 44 888 88 88" },
    { name: "Sophia Stewart", phoneNumber: "+81 3-8888-8888" },
    { name: "William Bennett", phoneNumber: "+91 11 8888 8888" },
    { name: "Aiden Foster", phoneNumber: "+1 (555) 333-4444" },
    { name: "Ava Murphy", phoneNumber: "+1 (555) 444-5555" },
    { name: "Benjamin Rivera", phoneNumber: "+44 20 9999 8888" },
    { name: "Chloe Gray", phoneNumber: "+61 2 9999 8888" },
    { name: "Daniel Kelly", phoneNumber: "+34 91 999 88 77" },
    { name: "Ella Sanders", phoneNumber: "+33 1 99 88 77 66" },
    { name: "Ethan Price", phoneNumber: "+49 30 99999999" },
    { name: "Harper Russell", phoneNumber: "+82 2 9999 9999" },
    { name: "Henry Long", phoneNumber: "+52 55 9999 9999" },
    { name: "Jackson Davis", phoneNumber: "+353 1 999 9999" }
];

// Function to get a random selection of names
function getRandomNames(count) {
    const shuffledNames = [...peopleNames]; // Create a copy of the original array
    for (let i = shuffledNames.length - 1; i > 0; i--) {
        // Shuffle the array using the Fisher-Yates algorithm
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledNames[i], shuffledNames[j]] = [shuffledNames[j], shuffledNames[i]];
    }
    return shuffledNames.slice(0, count); // Return the first 'count' shuffled names
}

// Example usage: Get 30 random names
// const randomNames = getRandomNames(30);
// console.log(randomNames);
