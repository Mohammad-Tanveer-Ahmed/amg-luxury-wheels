import { db } from "./firebase.js";

import {
collection,
getDocs,
deleteDoc,
doc
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const container = document.getElementById("enquiriesContainer");

async function loadEnquiries(){

    container.innerHTML="Loading...";

    try{

        const snapshot=await getDocs(collection(db,"enquiries"));

        if(snapshot.empty){

            container.innerHTML=`
            <div class="empty-state">
                <h2>No Enquiries Yet</h2>
            </div>
            `;

            return;
        }

        container.innerHTML="";

        snapshot.forEach(item=>{

            const enquiry=item.data();

            container.innerHTML+=`

<div class="my-car-card">

<div class="my-car-info">

<h3>${enquiry.name}</h3>

<p><strong>Phone:</strong> ${enquiry.phone}</p>

<p><strong>Email:</strong> ${enquiry.email || "-"}</p>

<p><strong>Message:</strong> ${enquiry.message}</p>

<div class="car-actions">

<a
href="tel:${enquiry.phone}"
class="btn btn-outline">

Call

</a>

<a
href="https://wa.me/9700717159${enquiry.phone}"
target="_blank"
class="btn btn-primary">

WhatsApp

</a>

<button
class="btn btn-outline delete-btn"
data-id="${item.id}">

Delete

</button>

</div>

</div>

</div>

`;

        });

    }

    catch(err){

        console.error(err);

        container.innerHTML="Failed to load enquiries.";

    }

}

loadEnquiries();

document.addEventListener("click",async(e)=>{

if(!e.target.classList.contains("delete-btn")) return;

if(!confirm("Delete this enquiry?")) return;

await deleteDoc(doc(db,"enquiries",e.target.dataset.id));

loadEnquiries();

});