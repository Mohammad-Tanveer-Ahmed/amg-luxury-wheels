import { db } from "./firebase.js";

import {
getDocs,
collection,
deleteDoc,
doc,
updateDoc
}
from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
const container = document.getElementById("carsContainer");

async function loadCars() {

    container.innerHTML = "<p>Loading cars...</p>";

    try {

        const snapshot = await getDocs(collection(db, "cars"));

        if (snapshot.empty) {

            container.innerHTML = `
                <h2>No Cars Yet</h2>
                <p>Your uploaded vehicles will appear here automatically.</p>
                <a href="add-car.html" class="btn btn-primary">
                    Add Your First Car
                </a>
            `;

            return;
        }

        container.innerHTML = "";

        snapshot.forEach(carDoc => {

            const car = carDoc.data();

const id = carDoc.id;

            container.innerHTML += `
                <div class="my-car-card">

                    <img
                        src="${car.images[0]}"
                        class="car-image"
                        alt="${car.brand}">

                    <div class="my-car-info">

                        <span class="status ${car.status.toLowerCase()}">
    ${car.status}
</span>

                        <h3>${car.brand}</h3>

                        <p>${car.model}</p>

                        <p class="car-price">
                            ₹${car.price.toLocaleString("en-IN")}
                        </p>

                        <div class="car-actions">

                            <a
href="add-car.html?id=${id}"
class="btn btn-outline">
Edit
</a>

                           <button
class="btn btn-outline sold-btn"
data-id="${id}"
data-status="${car.status}">
${car.status === "Sold" ? "Mark Available" : "Mark Sold"}
</button>

                            <button
class="btn btn-outline delete-btn"
data-id="${id}">
Delete
</button>

                        </div>

                    </div>

                </div>
            `;

        });

    }

    catch (err) {

        console.error(err);

        container.innerHTML = "<p>Failed to load cars.</p>";

    }

}

loadCars();
document.addEventListener("click", async (e) => {

    if (!e.target.classList.contains("delete-btn")) return;

    const id = e.target.dataset.id;

    const confirmDelete = confirm("Delete this car?");

    if (!confirmDelete) return;

    try {

        await deleteDoc(doc(db, "cars", id));

        alert("Car deleted successfully.");

        loadCars();

    }

    catch (err) {

        console.error(err);

        alert("Failed to delete.");

    }

});
document.addEventListener("click", async (e) => {

    if (!e.target.classList.contains("sold-btn")) return;

    const id = e.target.dataset.id;

    const currentStatus = e.target.dataset.status;

    const newStatus =
        currentStatus === "Available"
            ? "Sold"
            : "Available";

    try {

        await updateDoc(doc(db, "cars", id), {
            status: newStatus
        });

        loadCars();

    }

    catch (err) {

        console.error(err);

        alert("Failed to update status.");

    }

});