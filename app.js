// 🔥 FIREBASE IMPORTS
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ⚠️ REPLACE WITH YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyCl1nkJXzJ_K-fYjbw1DX3z7P9UUWLhfIA",
  authDomain: "authapp-131bc.firebaseapp.com",
  projectId: "authapp-131bc",
  storageBucket: "authapp-131bc.firebasestorage.app",
  messagingSenderId: "466792981675",
  appId: "1:466792981675:web:6d6f3dc2bd72241f5143ee",
  measurementId: "G-9J5KPWE43Q"
};
import { initializeApp } from "firebase/app";
const app = initializeApp(firebaseConfig);

// 🚀 INIT
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ✅ VALIDATION
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// 🔐 REGISTER
window.register = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!validateEmail(email)) {
    alert("Invalid email");
    return;
  }

  try {
    await createUserWithEmailAndPassword(auth, email, password);
  } catch (err) {
    alert(err.message);
  }
};

// 🔐 LOGIN
window.login = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (err) {
    alert(err.message);
  }
};

// 🔐 LOGOUT
window.logout = async () => {
  await signOut(auth);
};

// 🔄 AUTH STATE
onAuthStateChanged(auth, (user) => {
  const authSection = document.getElementById("authSection");
  const appSection = document.getElementById("appSection");

  if (user) {
    authSection.classList.add("hidden");
    appSection.classList.remove("hidden");
    loadTasks(user.uid);
  } else {
    authSection.classList.remove("hidden");
    appSection.classList.add("hidden");
  }
});

// ➕ ADD TASK
window.addTask = async () => {
  const input = document.getElementById("taskInput");
  const user = auth.currentUser;

  if (!input.value.trim()) return;

  await addDoc(collection(db, "tasks"), {
    text: input.value,
    userId: user.uid,
    createdAt: new Date()
  });

  input.value = "";
};

// 📡 REAL-TIME TASKS
function loadTasks(userId) {
  const taskList = document.getElementById("taskList");

  onSnapshot(collection(db, "tasks"), (snapshot) => {
    taskList.innerHTML = "";

    snapshot.forEach(doc => {
      const data = doc.data();

      if (data.userId === userId) {
        const li = document.createElement("li");
        li.textContent = data.text;
        taskList.appendChild(li);
      }
    });
  });
}
