// Import the functions you need from the SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, getDoc, doc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase configuration (No changes needed here)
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

// Login functionality
const loginButton = document.querySelector(".login-btn"); // Matches the "Login" button in cmslogin.html
if (loginButton) {
  loginButton.addEventListener("click", async (event) => {
    event.preventDefault();

    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;
    const role = document.querySelector("#role").value; // Fetch selected role

    // Basic validation
    if (!email || !password || !role) {
      alert("Please fill in all fields");
      return;
    }

    try {
      // Authenticate user
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Fetch user data from Firestore to verify role
      const docRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(docRef);

      if (userDoc.exists()) {
        const userData = userDoc.data();

        // Check if the role matches
        if (userData.role !== role) {
          alert("Selected role does not match your account role.");
          return;
        }

        // Successful login
        alert("Login successful");
        localStorage.setItem("loggedInUserId", user.uid);
        localStorage.setItem("loggedInUserRole", role); // Store role if needed

        // Redirect based on role
        if (role === "admin") {
          window.location.href = "admin.html"; // Redirect to admin-specific page
        } else if (role === "student") {
          window.location.href = "complaints.html"; // Redirect to student-specific page
        }
      } else {
        alert("No user data found. Please contact support.");
      }
    } catch (error) {
      const errorCode = error.code;
      if (errorCode === "auth/wrong-password") {
        alert("Incorrect Email or Password");
      } else if (errorCode === "auth/user-not-found") {
        alert("Account does not exist");
      } else {
        alert("Login failed");
      }
    }
  });
}
