import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIza....",
  authDomain: "student-system.firebaseapp.com",
  projectId: "student-system",
  storageBucket: "student-system.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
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