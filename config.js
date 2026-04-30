// config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-storage.js";

const firebaseConfig = {
    apiKey: "AIzaSyB5l_cZRx3cxsp9rhceb4MkebFEIZo5MC8",
    authDomain: "school-task-manager-652ca.firebaseapp.com",
    projectId: "school-task-manager-652ca",
    storageBucket: "school-task-manager-652ca.firebasestorage.app",
    messagingSenderId: "591378073355",
    appId: "1:591378073355:web:6899571cb2a4f96c32040e",
    measurementId: "G-7QDPBP7ZF2"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);