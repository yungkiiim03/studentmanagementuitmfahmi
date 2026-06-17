import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDxPv0eVfHrnLNF1QyAkDusp0SvDLFy58o",
  authDomain: "studentmanagesysuitm.firebaseapp.com",
  projectId: "studentmanagesysuitm",
  storageBucket: "studentmanagesysuitm.firebasestorage.app",
  messagingSenderId: "614660333650",
  appId: "1:614660333650:web:2fd205fd85d32a19eeff8b",
  measurementId: "G-5RF3DS2813"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.addStudent = async function() {

    const name = document.getElementById("name").value;
    const course = document.getElementById("course").value;

    await addDoc(collection(db, "students"), {
        name: name,
        course: course
    });

    loadStudents();
};

async function loadStudents() {

    const list = document.getElementById("studentList");
    list.innerHTML = "";

    const querySnapshot = await getDocs(collection(db, "students"));

    querySnapshot.forEach((doc) => {
        list.innerHTML += `
            <li>
                ${doc.data().name} - ${doc.data().course}
            </li>
        `;
    });
}

loadStudents();
