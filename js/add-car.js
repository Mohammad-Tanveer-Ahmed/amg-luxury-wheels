import { db } from "./firebase.js";
import {
  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_UPLOAD_PRESET
} from "./cloudinary.js";

import {
addDoc,
updateDoc,
doc,
getDoc,
collection,
serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
async function uploadImages(files) {

    const imageUrls = [];

    for (const file of files) {

        const formData = new FormData();

        formData.append("file", file);
        formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

        const response = await fetch(
            `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
            {
                method: "POST",
                body: formData
            }
        );

        if (!response.ok) {
            throw new Error("Image upload failed.");
        }

        const data = await response.json();

        imageUrls.push(data.secure_url);
    }

    return imageUrls;
}
const form = document.getElementById("addCarForm");
const submitBtn = document.getElementById("submitBtn");

const params = new URLSearchParams(window.location.search);
let existingImages = [];
const editId = params.get("id");
async function loadCarForEdit() {

    if (!editId) return;

    submitBtn.textContent = "Save Changes";

    const docRef = doc(db, "cars", editId);

    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {

        alert("Car not found.");

        window.location.href = "my-cars.html";

        return;

    }

    const car = snapshot.data();
existingImages = car.images || [];
    document.getElementById("brand").value = car.brand;
    document.getElementById("model").value = car.model;
    document.getElementById("variant").value = car.variant;
    document.getElementById("price").value = car.price;
    document.getElementById("year").value = car.year;
    document.getElementById("fuel").value = car.fuel;
    document.getElementById("transmission").value = car.transmission;
    document.getElementById("ownership").value = car.ownership;
    document.getElementById("kms").value = car.kms;
    document.getElementById("insurance").value = car.insurance;
    document.getElementById("registration").value = car.registration;
    document.getElementById("description").value = car.description;
    document.getElementById("features").value = car.features;
    document.getElementById("location").value = car.location;

}

form.addEventListener("submit", async (e) => {

e.preventDefault();

const brand = document.getElementById("brand").value.trim();
const model = document.getElementById("model").value.trim();
const variant = document.getElementById("variant").value.trim();

const price = Number(document.getElementById("price").value);

const year = Number(document.getElementById("year").value);

const fuel = document.getElementById("fuel").value;

const transmission = document.getElementById("transmission").value;

const ownership = document.getElementById("ownership").value.trim();

const kms = Number(document.getElementById("kms").value);

const insurance = document.getElementById("insurance").value.trim();

const registration = document.getElementById("registration").value.trim();

const description = document.getElementById("description").value.trim();

const features = document.getElementById("features").value.trim();

const location = document.getElementById("location").value.trim();
const files = document.getElementById("carImages").files;

let imageUrls = existingImages;

if (files.length > 0) {
    imageUrls = await uploadImages(files);
}

if (!editId && imageUrls.length === 0) {
    alert("Please select at least one image.");
    return;
}
try {

if (editId) {

    await updateDoc(doc(db, "cars", editId), {

        brand,
        model,
        variant,
        price,
        year,
        fuel,
        transmission,
        ownership,
        kms,
        insurance,
        registration,
        description,
        features,
        location,
        images: imageUrls

    });

    alert("Car updated successfully.");

    window.location.href = "my-cars.html";

}

else {

    await addDoc(collection(db, "cars"), {

        brand,
        model,
        variant,
        price,
        year,
        fuel,
        transmission,
        ownership,
        kms,
        insurance,
        registration,
        description,
        features,
        location,
        images: imageUrls,
        status: "Available",
        createdAt: serverTimestamp()

    });

    alert("Car saved successfully.");

    form.reset();

}

}
 catch (err) {

console.error(err);

alert("Failed to save car.");

}

});
loadCarForEdit();