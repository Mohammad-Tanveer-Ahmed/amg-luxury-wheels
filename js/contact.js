import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    try {

        await addDoc(collection(db, "enquiries"), {

            name,
            phone,
            email,
            message,

            status: "New",

            createdAt: serverTimestamp()

        });

        alert("Enquiry sent successfully.");

        form.reset();

    }

    catch (err) {

        console.error(err);

        alert("Failed to send enquiry.");

    }

});