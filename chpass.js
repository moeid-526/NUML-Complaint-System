import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, updatePassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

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

// Handle change password
const changePasswordForm = document.getElementById("changePasswordForm");
changePasswordForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const currentPassword = document.getElementById("currentPassword").value;
  const newPassword = document.getElementById("newPassword").value;

  try {
    // Sign in the user to verify email and current password
    const userCredential = await signInWithEmailAndPassword(auth, email, currentPassword);
    const user = userCredential.user;

    // Update the password
    await updatePassword(user, newPassword);
    alert("Password changed successfully. Please log in again.");
    auth.signOut(); // Sign out after password change
    window.location.href = "cmslogin.html";
  } catch (error) {
    const errorCode = error.code;
    if (errorCode === "auth/user-not-found") {
      alert("There is no account associated with this email.");
    } else if (errorCode === "auth/wrong-password") {
      alert("Your current password is incorrect.");
    } else {
      alert("An error occurred. Please try again.");
    }
  }
});
