import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const latestCars = document.getElementById("latestCars");

async function loadCars() {

    latestCars.innerHTML = "<p>Loading...</p>";

    try {

        const snapshot = await getDocs(collection(db, "cars"));

        if (snapshot.empty) {

            latestCars.innerHTML = "<p>No cars available.</p>";

            return;

        }

        let cars = [];

        snapshot.forEach(doc => {

            cars.push({

                id: doc.id,

                ...doc.data()

            });

        });

        cars = cars.sort((a, b) => {

    if (!a.createdAt || !b.createdAt) return 0;

    return b.createdAt.seconds - a.createdAt.seconds;

});
        latestCars.innerHTML = "";

        // Latest Arrivals (latest 6)

        cars.slice(0, 6).forEach(car => {

            latestCars.innerHTML += createCard(car);

        });

    }

    catch (err) {

        console.error(err);

        latestCars.innerHTML = "<p>Failed to load cars.</p>";

    }

}

function createCard(car) {

    return `

<div class="car-card">

<div class="car-image-wrapper">

<img
src="${car.images[0]}"
class="car-image"
alt="${car.brand}"
loading="lazy"
decoding="async">

<span class="car-tag ${car.status.toLowerCase()}">
${car.status}
</span>

</div>

<div class="car-card-content">

<h3>

${car.brand}

<span>${car.model}</span>

</h3>

<p class="car-price">

₹${car.price.toLocaleString("en-IN")}

</p>

<div class="car-specs">

<span>${car.fuel}</span>

<span>${car.transmission}</span>

<span>${car.kms.toLocaleString()} km</span>

</div>

<a
href="car-details.html?id=${car.id}"
class="btn btn-primary">

View Details

</a>

</div>

</div>

`;

}

loadCars();
// ==========================================
// HOME SEARCH
// ==========================================

const homeSearchForm = document.getElementById("homeSearchForm");
const homeSearchInput = document.getElementById("homeSearchInput");

if (homeSearchForm) {

    homeSearchForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const search = homeSearchInput.value.trim();

        window.location.href = `cars.html?search=${encodeURIComponent(search)}`;

    });

}