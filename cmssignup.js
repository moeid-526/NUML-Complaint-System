// Import the functions you need from the SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, setDoc, doc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDTJr9m_NYP1vS6r13dMSm7hPIC_mONPtg",
  authDomain: "userlogin-2b827.firebaseapp.com",
  projectId: "userlogin-2b827",
  storageBucket: "userlogin-2b827.firebasestorage.app",
  messagingSenderId: "204623720974",
  appId: "1:204623720974:web:71dffe673cdf0efef9c25f",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();
const db = getFirestore();

// Sign-Up functionality
const signUpButton = document.querySelector("#submit");
if (signUpButton) {
  signUpButton.addEventListener("click", (event) => {
    event.preventDefault();

    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;
    const fullName = document.querySelector("#fullname").value;
    const role = document.querySelector("#role").value; // Fetch the selected role

    // Basic form validation
    if (!email || !password || !fullName || !role) {
      alert("Please fill in all fields.");
      return;
    }

    // Attempt to create a user
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;

        const userData = {
          email: email,
          fullName: fullName,
          role: role, // Include role in the user data
          createdAt: serverTimestamp(), // Add server timestamp
        };

        // Set user data in Firestore
        const docRef = doc(db, "users", user.uid);
        return setDoc(docRef, userData);
      })
      .then(() => {
        // Success, redirect to login page
        alert("Account Created Successfully");
        window.location.href = "cmslogin.html";
      })
      .catch((error) => {
        const errorCode = error.code;

        // Handle specific errors
        if (errorCode === "auth/email-already-in-use") {
          alert("Email Address Already Exists!");
        } else if (errorCode === "auth/weak-password") {
          alert("Password is too weak. Please choose a stronger password.");
        } else if (errorCode === "auth/invalid-email") {
          alert("The email address is not valid. Please check and try again.");
        } else {
          alert("Unable to create user. Please try again later.");
        }
      });
  });
}
