import { db } from "./firebase.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const container = document.getElementById("carDetails");

const params = new URLSearchParams(window.location.search);

const id = params.get("id");

async function loadCar() {

    if (!id) {

        container.innerHTML = `

        <div class="empty-state">

            <h2>No Vehicle Selected</h2>

            <p>Select a vehicle from the Available Cars page.</p>

            <a href="cars.html" class="btn btn-primary">

                Browse Cars

            </a>

        </div>

        `;

        return;

    }

    try {

        const snapshot = await getDoc(doc(db, "cars", id));

        if (!snapshot.exists()) {

            container.innerHTML = "<h2>Vehicle not found.</h2>";

            return;

        }

        const car = snapshot.data();

        container.innerHTML = `

<div class="car-details-grid">

<div class="car-gallery">

<div class="gallery">

<img
id="mainImage"
src="${car.images[0]}"
class="main-car-image"
alt="${car.brand}"
loading="eager"
decoding="async">

<div class="thumbnails">

${car.images.map(image => `

<img
src="${image}"
class="thumbnail"
loading="lazy"
decoding="async"
onclick="changeImage('${image}')">

`).join("")}

</div>

</div>

</div>

<div class="car-info">

<h2>${car.brand} ${car.model}</h2>

<h3>₹${car.price.toLocaleString("en-IN")}</h3>

<p><strong>Variant:</strong> ${car.variant}</p>

<p><strong>Year:</strong> ${car.year}</p>

<p><strong>Fuel:</strong> ${car.fuel}</p>

<p><strong>Transmission:</strong> ${car.transmission}</p>

<p><strong>Ownership:</strong> ${car.ownership}</p>

<p><strong>Kilometers:</strong> ${car.kms.toLocaleString()} km</p>

<p><strong>Insurance:</strong> ${car.insurance}</p>

<p><strong>Registration:</strong> ${car.registration}</p>

<p><strong>Location:</strong> ${car.location}</p>

<hr>

<h3>Description</h3>

<p>${car.description}</p>

<h3>Features</h3>

<p>${car.features}</p>

<div class="contact-buttons">

<a
href="tel:+919700717159"
class="btn btn-outline">

📞 Call Now

</a>

<a
href="https://wa.me/919700717159?text=${encodeURIComponent(
`Hello,

I'm interested in the following vehicle:

${car.brand} ${car.model}
Variant: ${car.variant}
Price: ₹${car.price.toLocaleString("en-IN")}

Is it still available?`
)}"
target="_blank"
class="btn btn-primary">

💬 WhatsApp

</a>

</div>

</div>

</div>

`;

    }

    catch (err) {

        console.error(err);

        container.innerHTML = "<p>Failed to load vehicle.</p>";

    }

}

loadCar();
window.changeImage = function(image){

document.getElementById("mainImage").src = image;

}