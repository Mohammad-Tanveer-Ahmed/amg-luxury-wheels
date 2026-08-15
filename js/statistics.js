import { db } from "./firebase.js";

import {
collection,
getDocs
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const totalCars = document.getElementById("totalCars");
const availableCars = document.getElementById("availableCars");
const soldCars = document.getElementById("soldCars");
const totalEnquiries = document.getElementById("totalEnquiries");

async function loadStatistics() {

    try {

        const carsSnapshot = await getDocs(collection(db, "cars"));
        const enquirySnapshot = await getDocs(collection(db, "enquiries"));

        let total = 0;
        let available = 0;
        let sold = 0;

        carsSnapshot.forEach(doc => {

            total++;

            const car = doc.data();

            if (car.status === "Sold") {

                sold++;

            }

            else {

                available++;

            }

        });

        totalCars.textContent = total;
        availableCars.textContent = available;
        soldCars.textContent = sold;

        totalEnquiries.textContent = enquirySnapshot.size;

    }

    catch (err) {

        console.error(err);

        alert("Failed to load statistics.");

    }

}

loadStatistics();