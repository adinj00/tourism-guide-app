//Model
let cities = [
    {
        id: "0",
        name: "Sarajevo",
        attractions: ["Baščaršija", "Gazi Husrev-beg Mosque", "Sarajevo War Tunnel", "Latin Bridge", "National Museum of B&H"],
        descriptionEnglish: "Discover the enchanting allure of Sarajevo, where East and West harmoniously converge. Nestled within a valley of breathtaking beauty, this vibrant city is a tapestry of cultures and histories. Lose yourself in its cobblestone streets, adorned with Ottoman-era architecture and Austro-Hungarian influences. Indulge in the rich aromas of traditional Bosnian cuisine wafting from bustling bazaars, and immerse yourself in the echoes of a resilient spirit that has triumphed over adversity. From the historic Bascarsija district to the poignant War Tunnel Museum, Sarajevo's unique blend of old-world charm and modern dynamism promises an unforgettable journey.",
        pictures: ["./pictures/city/sarajevo1.jpg", "./pictures/city/sarajevo2.jpg", "./pictures/city/sarajevo3.jpg"],
        available: true,
        // map: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d92005.4746109185!2d18.3829915!3d43.8937233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4758cbb1ed719bd1%3A0x562ecda6de87b33e!2sSarajevo!5e0!3m2!1sbs!2sba!4v1676330810482!5m2!1sbs!2sba" width="254.92" height="254.92" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d92005.4746109185!2d18.3829915!3d43.8937233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4758cbb1ed719bd1%3A0x562ecda6de87b33e!2sSarajevo!5e0!3m2!1sbs!2sba!4v1676330810482!5m2!1sbs!2sba",
        dateCreated: "2023-01-01",
        dateModified: "",
        duration: 2,
        rating: 4.7,
        meetingPoint: 'Sebilj Fountain',
        tours: [
            {
                id: "0",
                date: "2023-08-09",
                time: "09:00",
                price: 35.00,
                numberOfPlaces: 35,
                numberOfPeopleRegistered: 35
            },
            {
                id: "1",
                date: "2023-08-17",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 40,
                numberOfPeopleRegistered: 36
            },
            {
                id: "2",
                date: "2023-08-23",
                time: "09:00",
                price: 35.00,
                numberOfPlaces: 30,
                numberOfPeopleRegistered: 27
            },
            {
                id: "3",
                date: "2023-08-28",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 35,
                numberOfPeopleRegistered: 30
            },
            {
                id: "4",
                date: "2023-09-04",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 30,
                numberOfPeopleRegistered: 28
            },
            {
                id: "5",
                date: "2023-09-12",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 24
            },
            {
                id: "6",
                date: "2023-09-18",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 15
            },
            {
                id: "7",
                date: "2023-09-26",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 16
            },
            {
                id: "8",
                date: "2023-10-02",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 15
            }
        ]
    },
    {
        id: "1",
        name: "Mostar",
        attractions: ["Stari Most", "Mostar Old Bazaar", "Koski Mehmed Pasha Mosque", "War Photo Exhibition"],
        descriptionEnglish: "Welcome to Mostar, a gem nestled in the heart of Bosnia and Herzegovina. Famous for its iconic Stari Most bridge, which gracefully arches over the Neretva River, Mostar is a symphony of cultural fusion. Wander through its maze-like streets to witness the harmonious blend of Ottoman and medieval European architecture. Immerse yourself in the artistry of local craftsmen and savor traditional Bosnian delicacies in charming cafes. The city's warm hospitality and the turquoise waters of the river create an unforgettable ambiance, while the echoes of its history tell tales of both resilience and unity.",
        pictures: ["./pictures/city/mostar1.jpg", "./pictures/city/mostar2.jpg", "./pictures/city/mostar3.jpg"],
        available: false,
        map: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d46428.61872224364!2d17.78622093525487!3d43.33961108361297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b43a43b6340a9%3A0x14f32b2d4e37c5a!2sMostar%2088000!5e0!3m2!1sbs!2sba!4v1676331449009!5m2!1sbs!2sba" width="254.92" height="254.92" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
        // map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d46428.61872224364!2d17.78622093525487!3d43.33961108361297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b43a43b6340a9%3A0x14f32b2d4e37c5a!2sMostar%2088000!5e0!3m2!1sbs!2sba!4v1676331449009!5m2!1sbs!2sba",
        dateCreated: "2023-01-01",
        dateModified: "",
        duration: 1,
        rating: 4.5,
        meetingPoint: 'Stari Most Bridge',
        tours: [
            {
                id: "0",
                date: "2023-08-07",
                time: "09:00",
                price: 35.00,
                numberOfPlaces: 35,
                numberOfPeopleRegistered: 33
            },
            {
                id: "1",
                date: "2023-08-14",
                time: "09:00",
                price: 35.00,
                numberOfPlaces: 35,
                numberOfPeopleRegistered: 28
            },
            {
                id: "2",
                date: "2023-08-21",
                time: "09:00",
                price: 35.00,
                numberOfPlaces: 30,
                numberOfPeopleRegistered: 26
            },
            {
                id: "3",
                date: "2023-08-29",
                time: "09:00",
                price: 35.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 20
            },
            {
                id: "4",
                date: "2023-09-05",
                time: "09:00",
                price: 35.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 18
            },
            {
                id: "5",
                date: "2023-09-13",
                time: "09:00",
                price: 35.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 19
            },
            {
                id: "6",
                date: "2023-09-19",
                time: "09:00",
                price: 35.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 18
            },
            {
                id: "7",
                date: "2023-09-25",
                time: "09:00",
                price: 35.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 18
            },
            {
                id: "8",
                date: "2023-10-03",
                time: "09:00",
                price: 35.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 18
            }
        ]
    },
    {
        id: "2",
        name: "Počitelj",
        attractions: ["Pocitelj Fortress", "Hajji Alija's Mosque"],
        descriptionEnglish: "Step into the enchanting world of Počitelj, a medieval gem nestled in the heart of Bosnia and Herzegovina. This timeless town captivates with its stunning stone structures, crowned by a magnificent hilltop fortress. Meander through its narrow streets, where history comes alive through intricate stonework and ancient architecture. The iconic Haji-Ali Mosque and Sahat-Kula clock tower stand as testaments to the town's rich heritage. As the sun sets, the warm hues of Počitelj's stone buildings create an unforgettable atmosphere, making it a haven for artists and travelers seeking beauty and inspiration.",
        pictures: ["./pictures/city/pocitelj1.jpg", "./pictures/city/pocitelj2.jpg", "./pictures/city/pocitelj3.jpg"],
        available: true,
        // map: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23291.493360606128!2d17.714653278004235!3d43.13735888141743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b724adab07a8d%3A0xd25439229306d0f6!2zUG_EjWl0ZWxq!5e0!3m2!1sbs!2sba!4v1676331488440!5m2!1sbs!2sba" width="254.92" height="254.92" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23291.493360606128!2d17.714653278004235!3d43.13735888141743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b724adab07a8d%3A0xd25439229306d0f6!2zUG_EjWl0ZWxq!5e0!3m2!1sbs!2sba!4v1676331488440!5m2!1sbs!2sba",
        dateCreated: "2023-01-01",
        dateModified: "",
        duration: 1,
        rating: 4.2,
        meetingPoint: 'Počitelj Fortress',
        tours: [
            {
                id: "0",
                date: "2023-08-08",
                time: "09:00",
                price: 15.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 17
            },
            {
                id: "1",
                date: "2023-08-15",
                time: "09:00",
                price: 15.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 16
            },
            {
                id: "2",
                date: "2023-08-22",
                time: "09:00",
                price: 15.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 14
            },
            {
                id: "3",
                date: "2023-08-30",
                time: "09:00",
                price: 15.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 14
            },
            {
                id: "4",
                date: "2023-09-06",
                time: "09:00",
                price: 15.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 16
            },
            {
                id: "5",
                date: "2023-09-19",
                time: "14:00",
                price: 15.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 14
            },
            {
                id: "6",
                date: "2023-10-03",
                time: "14:00",
                price: 15.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 14
            }
        ]
    },
    {
        id: "3",
        name: "Bihać-Una",
        attractions: ["Una River", "Strbacki Buk Waterfall"],
        descriptionEnglish: "Welcome to Bihać, a gateway to the untouched natural beauty of the Una River region in Bosnia and Herzegovina. As the Una River gracefully winds through the city, you'll find yourself immersed in a haven of lush forests, vibrant meadows, and cascading waterfalls. Explore the Una National Park, where the pristine waters create an inviting playground for kayaking, rafting, and swimming. Admire the harmonious blend of Ottoman and Austro-Hungarian architecture in the city center, where history and modernity coexist. From the majestic Una Falls to the warm hospitality of the locals, Bihać offers a serene escape into the heart of nature and culture.",
        pictures: ["./pictures/city/una1.jpg", "./pictures/city/una2.jpg", "./pictures/city/una3.jpg"],
        available: true,
        // map: `<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d176361.23129378326!2d15.980545854807184!3d44.69121932865356!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476102473329a42b%3A0xcd33920ef44399fe!2sNacionalni%20park%20Una!5e0!3m2!1sbs!2sba!4v1676331669551!5m2!1sbs!2sba" width="254.92" height="254.92" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
        map: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d176361.23129378326!2d15.980545854807184!3d44.69121932865356!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476102473329a42b%3A0xcd33920ef44399fe!2sNacionalni%20park%20Una!5e0!3m2!1sbs!2sba!4v1676331669551!5m2!1sbs!2sba",
        dateCreated: "2023-01-01",
        dateModified: "",
        duration: 2,
        rating: 4.7,
        meetingPoint: 'Una River Promenade',
        tours: [
            {
                id: "0",
                date: "2023-08-11",
                time: "09:00",
                price: 80.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 19
            },
            {
                id: "1",
                date: "2023-08-25",
                time: "09:00",
                price: 80.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 20
            },
            {
                id: "3",
                date: "2023-09-01",
                time: "09:00",
                price: 80.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 22
            },
            {
                id: "4",
                date: "2023-09-08",
                time: "09:00",
                price: 80.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 18
            },
            {
                id: "5",
                date: "2023-09-15",
                time: "09:00",
                price: 80.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 22
            },
            {
                id: "6",
                date: "2023-09-22",
                time: "09:00",
                price: 80.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 18
            },
            {
                id: "7",
                date: "2023-09-29",
                time: "09:00",
                price: 80.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 22
            },
            {
                id: "8",
                date: "2023-10-06",
                time: "09:00",
                price: 80.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 18
            }
        ]
    },
    {
        id: "4",
        name: "Blagaj",
        attractions: ["Blagaj Tekke", "Buna River Spring"],
        descriptionEnglish: "Welcome to Blagaj, a hidden oasis of natural and cultural wonders in Bosnia and Herzegovina. Nestled at the foot of towering cliffs, this picturesque village is centered around the serene Buna River spring. Discover the mesmerizing Blagaj Tekke, a 16th-century Dervish monastery carved into the rockface, offering a spiritual haven amidst breathtaking landscapes. Explore the tranquil waters by taking a boat ride through the cave where the river emerges. Blagaj's charm is further enriched by traditional Bosnian dining beside the river, where you can savor local flavors while soaking in the peaceful ambiance. With its blend of history, nature, and tranquility, Blagaj promises a journey of serenity and awe.",
        pictures: ["./pictures/city/blagaj1.jpg", "./pictures/city/blagaj2.jpg", "./pictures/city/blagaj3.jpg"],
        available: true,
        // map: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2054.689513079062!2d17.9011863810752!3d43.256246647222845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b67a0c4413033%3A0x326e907f7c31942b!2sVrelo%20Bune!5e0!3m2!1sbs!2sba!4v1676331749730!5m2!1sbs!2sba" width="254.92" height="254.92" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2054.689513079062!2d17.9011863810752!3d43.256246647222845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b67a0c4413033%3A0x326e907f7c31942b!2sVrelo%20Bune!5e0!3m2!1sbs!2sba!4v1676331749730!5m2!1sbs!2sba",
        dateCreated: "2023-01-01",
        dateModified: "",
        duration: 1,
        rating: 4.1,
        meetingPoint: 'Blagaj Tekke',
        tours: [
            {
                id: "0",
                date: "2023-08-08",
                time: "14:00",
                price: 15.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 13
            },
            {
                id: "1",
                date: "2023-08-15",
                time: "14:00",
                price: 15.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 16
            },
            {
                id: "2",
                date: "2023-08-22",
                time: "14:00",
                price: 15.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 14
            },
            {
                id: "3",
                date: "2023-08-29",
                time: "14:00",
                price: 15.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 10
            },
            {
                id: "4",
                date: "2023-09-05",
                time: "14:00",
                price: 15.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 10
            },
            {
                id: "5",
                date: "2023-09-13",
                time: "14:00",
                price: 15.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 10
            },
            {
                id: "5",
                date: "2023-09-25",
                time: "14:00",
                price: 15.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 13
            }
        ]
    },
    {
        id: "5",
        name: "Kravica",
        attractions: ["Kravice Waterfalls"],
        descriptionEnglish: "Discover the enchanting Kravica Waterfall, a hidden jewel nestled in the heart of Bosnia and Herzegovina. As you approach, the thunderous sound of cascading water beckons, leading you to a mesmerizing sight of pristine beauty. Surrounded by lush greenery, the turquoise waters create a natural oasis perfect for swimming and relaxation. Capture the moment as the sunlight dances upon the spray, creating rainbows that seem to touch the water's surface. Whether you're seeking adventure or tranquility, Kravica Waterfall promises an unforgettable escape into the embrace of nature's grandeur.",
        pictures: ["./pictures/city/kravica1.jpg", "./pictures/city/kravica2.jpg", "./pictures/city/kravica3.jpg"],
        available: true,
        // map: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2421.6667359768303!2d17.605912414918873!3d43.15602389245579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b0dbd11aad181%3A0xf6bd890e2045e895!2sVodopad%20Kravica!5e1!3m2!1sbs!2sba!4v1676331850010!5m2!1sbs!2sba" width="254.92" height="254.92" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2421.6667359768303!2d17.605912414918873!3d43.15602389245579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b0dbd11aad181%3A0xf6bd890e2045e895!2sVodopad%20Kravica!5e1!3m2!1sbs!2sba!4v1676331850010!5m2!1sbs!2sba",
        dateCreated: "2023-01-01",
        dateModified: "",
        duration: 1,
        rating: 4.0,
        meetingPoint: 'Kravica Waterfall',
        tours: [
            {
                id: "0",
                date: "2023-08-30",
                time: "14:00",
                price: 20.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 13
            },
            {
                id: "1",
                date: "2023-09-06",
                time: "14:00",
                price: 20.00,
                numberOfPlaces: 10,
                numberOfPeopleRegistered: 10
            }
        ]
    },
    {
        id: "6",
        name: "Travnik",
        attractions: ["Plava Voda", "Travnik Castle", "Birthplace of Ivo Andrić"],
        descriptionEnglish: "Welcome to Travnik, a charming Bosnian town that captures the essence of history and culture in every corner. Surrounded by rolling hills and framed by the majestic Vlašić Mountain, Travnik is a visual delight. Walk through its cobbled streets and immerse yourself in the echoes of Ottoman influence, showcased through its grand clock tower and the stunning Plava Voda spring. Visit the birthplace of Nobel laureate Ivo Andrić, now a museum dedicated to his legacy. Indulge in the flavors of Bosnian cuisine at local restaurants, and witness the timeless beauty of the Travnik Castle perched above the town. With its unique blend of architecture, history, and scenic beauty, Travnik offers an unforgettable journey through time.",
        pictures: ["./pictures/city/travnik1.jpg", "./pictures/city/travnik2.jpg", "./pictures/city/travnik3.jpg"],
        available: true,
        // map: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2421.6667359768303!2d17.605912414918873!3d43.15602389245579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b0dbd11aad181%3A0xf6bd890e2045e895!2sVodopad%20Kravica!5e1!3m2!1sbs!2sba!4v1676331850010!5m2!1sbs!2sba" width="254.92" height="254.92" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2421.6667359768303!2d17.605912414918873!3d43.15602389245579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b0dbd11aad181%3A0xf6bd890e2045e895!2sVodopad%20Kravica!5e1!3m2!1sbs!2sba!4v1676331850010!5m2!1sbs!2sba",
        dateCreated: "2023-01-01",
        dateModified: "",
        duration: 1,
        rating: 4.3,
        meetingPoint: 'Travnik Clock Tower',
        tours: [
            {
                id: "0",
                date: "2023-08-12",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 17
            },
            {
                id: "1",
                date: "2023-08-18",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 18
            },
            {
                id: "2",
                date: "2023-08-26",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 19
            },
            {
                id: "3",
                date: "2023-08-31",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 17
            },
            {
                id: "4",
                date: "2023-09-07",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 19
            },
            {
                id: "5",
                date: "2023-09-16",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 12
            },
            {
                id: "6",
                date: "2023-09-21",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 11
            },
            {
                id: "7",
                date: "2023-09-30",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 13
            },
            {
                id: "8",
                date: "2023-10-05",
                time: "09:00",
                price: 30.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 11
            }
        ]
    },
    {
        id: "7",
        name: "Jajce",
        attractions: ["Pliva Waterfall", "Jajce Fortress"],
        descriptionEnglish: "Welcome to Jajce, a picturesque town in Bosnia and Herzegovina that encapsulates history and natural splendor. Set amidst rolling hills and dense forests, Jajce is famous for its breathtaking waterfall, where the Pliva River plunges into the Vrbas River below. Explore the town's historical heart, where medieval ruins, Ottoman architecture, and charming cobbled streets coexist harmoniously. The iconic Jajce Fortress offers panoramic views of the surrounding landscapes. Discover the Catacombs, a unique underground world, and stand in awe of the Mithraic temple's ancient mysteries. With its blend of nature's beauty and rich history, Jajce invites you to uncover its captivating stories and experiences.",
        pictures: ["./pictures/city/jajce1.jpg", "./pictures/city/jajce2.jpg", "./pictures/city/jajce3.jpg"],
        available: true,
        // map: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2421.6667359768303!2d17.605912414918873!3d43.15602389245579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b0dbd11aad181%3A0xf6bd890e2045e895!2sVodopad%20Kravica!5e1!3m2!1sbs!2sba!4v1676331850010!5m2!1sbs!2sba" width="254.92" height="254.92" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2421.6667359768303!2d17.605912414918873!3d43.15602389245579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b0dbd11aad181%3A0xf6bd890e2045e895!2sVodopad%20Kravica!5e1!3m2!1sbs!2sba!4v1676331850010!5m2!1sbs!2sba",
        dateCreated: "2023-01-01",
        dateModified: "",
        duration: 1,
        rating: 4.5,
        meetingPoint: 'Jajce Fortress',
        tours: [
            {
                id: "0",
                date: "2023-08-12",
                time: "14:00",
                price: 35.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 16
            },
            {
                id: "1",
                date: "2023-08-18",
                time: "14:00",
                price: 35.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 20
            },
            {
                id: "2",
                date: "2023-08-26",
                time: "14:00",
                price: 35.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 21
            },

            {
                id: "3",
                date: "2023-08-31",
                time: "14:00",
                price: 35.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 16
            },
            {
                id: "4",
                date: "2023-09-07",
                time: "14:00",
                price: 35.00,
                numberOfPlaces: 25,
                numberOfPeopleRegistered: 21
            },
            {
                id: "5",
                date: "2023-09-16",
                time: "14:00",
                price: 35.00,
                numberOfPlaces: 20,
                numberOfPeopleRegistered: 16
            },
            {
                id: "6",
                date: "2023-09-21",
                time: "14:00",
                price: 35.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 15
            },
            {
                id: "7",
                date: "2023-09-30",
                time: "14:00",
                price: 35.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 14
            },
            {
                id: "8",
                date: "2023-10-05",
                time: "14:00",
                price: 35.00,
                numberOfPlaces: 15,
                numberOfPeopleRegistered: 15
            }
        ]
    }
];

//Creates a city
function createCity(name, descriptionEnglish, pictures, attractions, available, duration, dateCreated) {
    const id = cities.length + 10;

    cities.push({
        id: id,
        name: name,
        descriptionEnglish: descriptionEnglish,
        pictures: pictures,
        attractions: attractions,
        available: available,
        duration: duration,
        dateCreated: dateCreated,
        dateModified: ""
    });
}

//Removes a city
function removeCity(idToDelete) {
    cities = cities.filter(function (city) {
        return city.id !== idToDelete;
    });
}

//Controller
function addCity(name, descriptionEnglish, pictures, attractions, available, dateCreated) {
    //code
    createCity(name, descriptionEnglish, pictures, attractions, available, dateCreated);
    render();
}

const countries = [
    { id: -1, name: "Select", capital: "" },
    { id: 2, name: "Aland Islands", capital: "Mariehamn" },
    { id: 3, name: "Albania", capital: "Tirana" },
    { id: 6, name: "Andorra", capital: "Andorra la Vella" },
    { id: 15, name: "Austria", capital: "Vienna" },
    { id: 21, name: "Belarus", capital: "Minsk" },
    { id: 22, name: "Belgium", capital: "Brussels" },
    { id: 29, name: "Bosnia and Herzegovina", capital: "Sarajevo" },
    { id: 35, name: "Bulgaria", capital: "Sofia" },
    { id: 56, name: "Croatia", capital: "Zagreb" },
    { id: 60, name: "Czech Republic", capital: "Prague" },
    { id: 61, name: "Denmark", capital: "Copenhagen" },
    { id: 70, name: "Estonia", capital: "Tallinn" },
    { id: 73, name: "Faroe Islands", capital: "Torshavn" },
    { id: 75, name: "Finland", capital: "Helsinki" },
    { id: 76, name: "France", capital: "Paris" },
    { id: 83, name: "Germany", capital: "Berlin" },
    { id: 85, name: "Gibraltar", capital: "Gibraltar" },
    { id: 86, name: "Greece", capital: "Athens" },
    { id: 92, name: "Guernsey", capital: "St Peter Port" },
    { id: 98, name: "Holy See (Vatican City State)", capital: "Vatican City" },
    { id: 101, name: "Hungary", capital: "Budapest" },
    { id: 102, name: "Iceland", capital: "Reykjavik" },
    { id: 107, name: "Ireland", capital: "Dublin" },
    { id: 108, name: "Isle of Man", capital: "Douglas, Isle of Man" },
    { id: 110, name: "Italy", capital: "Rome" },
    { id: 113, name: "Jersey", capital: "Saint Helier" },
    { id: 120, name: "Kosovo", capital: "Pristina" },
    { id: 124, name: "Latvia", capital: "Riga" },
    { id: 129, name: "Liechtenstein", capital: "Vaduz" },
    { id: 130, name: "Lithuania", capital: "Vilnius" },
    { id: 131, name: "Luxembourg", capital: "Luxembourg" },
    { id: 133, name: "North Macedonia", capital: "Skopje" },
    { id: 139, name: "Malta", capital: "Valletta" },
    { id: 147, name: "Moldova, Republic of", capital: "Chisinau" },
    { id: 148, name: "Monaco", capital: "Monaco" },
    { id: 150, name: "Montenegro", capital: "Podgorica" },
    { id: 158, name: "Netherlands", capital: "Amsterdam" },
    { id: 168, name: "Norway", capital: "Oslo" },
    { id: 179, name: "Poland", capital: "Warsaw" },
    { id: 180, name: "Portugal", capital: "Lisbon" },
    { id: 184, name: "Romania", capital: "Bucharest" },
    { id: 195, name: "San Marino", capital: "San Marino" },
    { id: 199, name: "Serbia", capital: "Belgrade" },
    { id: 205, name: "Slovakia", capital: "Bratislava" },
    { id: 206, name: "Slovenia", capital: "Ljubljana" },
    { id: 212, name: "Spain", capital: "Madrid" },
    { id: 216, name: "Svalbard and Jan Mayen", capital: "Longyearbyen" },
    { id: 218, name: "Sweden", capital: "Stockholm" },
    { id: 219, name: "Switzerland", capital: "Berne" },
    { id: 236, name: "Ukraine", capital: "Kiev" },
    { id: 238, name: "United Kingdom", capital: "London" },
    { id: 8, name: "Anguilla", capital: "The Valley" },
    { id: 10, name: "Antigua and Barbuda", capital: "St. John's" },
    { id: 13, name: "Aruba", capital: "Oranjestad" },
    { id: 17, name: "Bahamas", capital: "Nassau" },
    { id: 20, name: "Barbados", capital: "Bridgetown" },
    { id: 23, name: "Belize", capital: "Belmopan" },
    { id: 25, name: "Bermuda", capital: "Hamilton" },
    { id: 28, name: "Bonaire, Sint Eustatius", capital: "Kralendijk" },
    { id: 40, name: "Canada", capital: "Ottawa" },
    { id: 42, name: "Cayman Islands", capital: "George Town" },
    { id: 54, name: "Costa Rica", capital: "San Jose" },
    { id: 57, name: "Cuba", capital: "Havana" },
    { id: 58, name: "Curacao", capital: "Willemstad" },
    { id: 63, name: "Dominica", capital: "Roseau" },
    { id: 64, name: "Dominican Republic", capital: "Santo Domingo" },
    { id: 67, name: "El Salvador", capital: "San Salvador" },
    { id: 87, name: "Greenland", capital: "Nuuk" },
    { id: 88, name: "Grenada", capital: "St. George's" },
    { id: 89, name: "Guadeloupe", capital: "Basse-Terre" },
    { id: 91, name: "Guatemala", capital: "Guatemala City" },
    { id: 96, name: "Haiti", capital: "Port-au-Prince" },
    { id: 99, name: "Honduras", capital: "Tegucigalpa" },
    { id: 111, name: "Jamaica", capital: "Kingston" },
    { id: 141, name: "Martinique", capital: "Fort-de-France" },
    { id: 145, name: "Mexico", capital: "Mexico City" },
    { id: 151, name: "Montserrat", capital: "Plymouth" },
    { id: 159, name: "Netherlands Antilles", capital: "Willemstad" },
    { id: 162, name: "Nicaragua", capital: "Managua" },
    { id: 173, name: "Panama", capital: "Panama City" },
    { id: 181, name: "Puerto Rico", capital: "San Juan" },
    { id: 187, name: "Saint Barthelemy", capital: "Gustavia" },
    { id: 189, name: "Saint Kitts and Nevis", capital: "Basseterre" },
    { id: 190, name: "Saint Lucia", capital: "Castries" },
    { id: 191, name: "Saint Martin", capital: "Marigot" },
    { id: 192, name: "Saint Pierre and Miquelon", capital: "Saint-Pierre" },
    { id: 193, name: "Saint Vincent", capital: "Kingstown" },
    { id: 204, name: "St Martin", capital: "Philipsburg" },
    { id: 229, name: "Trinidad and Tobago", capital: "Port of Spain" },
    { id: 233, name: "Turks and Caicos Islands", capital: "Cockburn Town" },
    { id: 239, name: "United States", capital: "Washington" },
    { id: 1, name: "Afghanistan", capital: "Kabul" },
    { id: 12, name: "Armenia", capital: "Yerevan" },
    { id: 16, name: "Azerbaijan", capital: "Baku" },
    { id: 18, name: "Bahrain", capital: "Manama" },
    { id: 19, name: "Bangladesh", capital: "Dhaka" },
    { id: 26, name: "Bhutan", capital: "Thimphu" },
    { id: 33, name: "British Indian Ocean", capital: "Diego Garcia" },
    { id: 34, name: "Brunei Darussalam", capital: "Bandar Seri Begawan" },
    { id: 38, name: "Cambodia", capital: "Phnom Penh" },
    { id: 46, name: "China", capital: "Beijing" },
    { id: 47, name: "Christmas Island", capital: "Flying Fish Cove" },
    { id: 48, name: "Cocos (Keeling) Islands", capital: "West Island" },
    { id: 59, name: "Cyprus", capital: "Nicosia" },
    { id: 82, name: "Georgia", capital: "Tbilisi" },
    { id: 100, name: "Hong Kong", capital: "Hong Kong" },
    { id: 103, name: "India", capital: "New Delhi" },
    { id: 104, name: "Indonesia", capital: "Jakarta" },
    { id: 105, name: "Iran", capital: "Tehran" },
    { id: 106, name: "Iraq", capital: "Baghdad" },
    { id: 109, name: "Israel", capital: "Jerusalem" },
    { id: 112, name: "Japan", capital: "Tokyo" },
    { id: 114, name: "Jordan", capital: "Amman" },
    { id: 115, name: "Kazakhstan", capital: "Astana" },
    { id: 118, name: "Republic of Korea", capital: "Pyongyang" },
    { id: 119, name: "South Korea", capital: "Seoul" },
    { id: 121, name: "Kuwait", capital: "Kuwait City" },
    { id: 122, name: "Kyrgyzstan", capital: "Bishkek" },
    { id: 123, name: "Lao PDC", capital: "Vientiane" },
    { id: 125, name: "Lebanon", capital: "Beirut" },
    { id: 132, name: "Macao", capital: "Macao" },
    { id: 136, name: "Malaysia", capital: "Kuala Lumpur" },
    { id: 137, name: "Maldives", capital: "Male" },
    { id: 149, name: "Mongolia", capital: "Ulan Bator" },
    { id: 154, name: "Myanmar", capital: "Nay Pyi Taw" },
    { id: 157, name: "Nepal", capital: "Kathmandu" },
    { id: 169, name: "Oman", capital: "Muscat" },
    { id: 170, name: "Pakistan", capital: "Islamabad" },
    { id: 172, name: "Palestina", capital: "East Jerusalem" },
    { id: 177, name: "Philippines", capital: "Manila" },
    { id: 182, name: "Qatar", capital: "Doha" },
    { id: 185, name: "Russian Federation", capital: "Moscow" },
    { id: 197, name: "Saudi Arabia", capital: "Riyadh" },
    { id: 203, name: "Singapore", capital: "Singapur" },
    { id: 213, name: "Sri Lanka", capital: "Colombo" },
    { id: 220, name: "Syrian Arab Republic", capital: "Damascus" },
    { id: 221, name: "Taiwan", capital: "Taipei" },
    { id: 222, name: "Tajikistan", capital: "Dushanbe" },
    { id: 224, name: "Thailand", capital: "Bangkok" },
    { id: 225, name: "Timor-Leste", capital: "Dili" },
    { id: 231, name: "Turkey", capital: "Ankara" },
    { id: 232, name: "Turkmenistan", capital: "Ashgabat" },
    { id: 237, name: "United Arab Emirates", capital: "Abu Dhabi" },
    { id: 242, name: "Uzbekistan", capital: "Tashkent" },
    { id: 245, name: "Viet Nam", capital: "Hanoi" },
    { id: 250, name: "Yemen", capital: "Sanaa" },
    { id: 11, name: "Argentina", capital: "Buenos Aires" },
    { id: 27, name: "Bolivia", capital: "Sucre" },
    { id: 32, name: "Brazil", capital: "Brasilia" },
    { id: 45, name: "Chile", capital: "Santiago" },
    { id: 49, name: "Colombia", capital: "Bogota" },
    { id: 65, name: "Ecuador", capital: "Quito" },
    { id: 72, name: "Falkland Islands", capital: "Stanley" },
    { id: 77, name: "French Guiana", capital: "Cayenne" },
    { id: 95, name: "Guyana", capital: "Georgetown" },
    { id: 175, name: "Paraguay", capital: "Asuncion" },
    { id: 176, name: "Peru", capital: "Lima" },
    { id: 215, name: "Suriname", capital: "Paramaribo" },
    { id: 241, name: "Uruguay", capital: "Montevideo" },
    { id: 244, name: "Venezuela", capital: "Caracas" }
];