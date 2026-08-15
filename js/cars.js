import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const carsGrid = document.querySelector(".cars-grid");

const searchInput = document.getElementById("searchInput");

const params = new URLSearchParams(window.location.search);

const initialSearch = params.get("search");

if (initialSearch && searchInput) {

    searchInput.value = initialSearch;

}
const fuelFilter = document.getElementById("fuelFilter");
const transmissionFilter = document.getElementById("transmissionFilter");
const yearFilter = document.getElementById("yearFilter");

let allCars = [];

async function loadCars() {

    carsGrid.innerHTML = "<p>Loading...</p>";

    try {

        const snapshot = await getDocs(collection(db, "cars"));

        allCars = [];

        snapshot.forEach(doc => {

            allCars.push({

                id: doc.id,

                ...doc.data()

            });

        });

        applyFilters();

    }

    catch (err) {

        console.error(err);

        carsGrid.innerHTML = "<p>Failed to load cars.</p>";

    }

}

function displayCars(cars) {

    carsGrid.innerHTML = "";

    if (cars.length === 0) {

        carsGrid.innerHTML = `

        <div class="empty-state">

            <h2>No Cars Found</h2>

            <p>No vehicles match your search or filters.</p>

        </div>

        `;

        return;

    }

    cars.forEach(car => {

        carsGrid.innerHTML += `

<div class="car-card">

<div class="car-image-wrapper">

<img
src="${car.images[0]}"
class="car-image"
alt="${car.brand}"
loading="lazy"
decoding="async">

<span class="car-tag">

${car.year}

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

    });

}

function applyFilters() {

    const search = searchInput.value.toLowerCase().trim();

    const fuel = fuelFilter.value;

    const transmission = transmissionFilter.value;

    const year = yearFilter.value;

    const filtered = allCars.filter(car => {

        return (

            car.status !== "Sold" &&

            (search === "" ||

                car.brand.toLowerCase().includes(search) ||

                car.model.toLowerCase().includes(search)

            ) &&

            (!fuel || car.fuel === fuel) &&

            (!transmission || car.transmission === transmission) &&

            (!year || String(car.year) === year)

        );

    });

    displayCars(filtered);

}

searchInput.addEventListener("input", applyFilters);

fuelFilter.addEventListener("change", applyFilters);

transmissionFilter.addEventListener("change", applyFilters);

yearFilter.addEventListener("change", applyFilters);

loadCars();