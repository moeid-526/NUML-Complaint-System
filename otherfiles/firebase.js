// Import the functions you need from the SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, setDoc, doc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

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



// Sign-Up functionality
const signUpButton = document.querySelector('#submit'); // ID matches the "Sign Up" button in cmssignup.html
if (signUpButton) {
  signUpButton.addEventListener('click', (event) => {
    event.preventDefault();
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;
    const fullName = document.querySelector('#fullname').value;

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        const userData = {
          email: email,
          fullName: fullName,
          createdAt: serverTimestamp(), // Add the server timestamp here
        };

        // Alert user upon successful account creation
        alert('Account Created Successfully');
        
        const docRef = doc(db, "users", user.uid);
        return setDoc(docRef, userData);
      })
      .then(() => {
        window.location.href = 'cmslogin.html'; // Redirect to login page
      })
      .catch((error) => {
        const errorCode = error.code;
        if (errorCode === 'auth/email-already-in-use') {
          alert('Email Address Already Exists!');
        } else {
          // Only show this for unexpected errors
          alert('Unable to create user');
        }
      });
  });
}

// Login functionality
const loginButton = document.querySelector('.login-btn'); // Class matches the "Login" button in cmslogin.html
if (loginButton) {
  loginButton.addEventListener('click', (event) => {
    event.preventDefault();
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        alert('Login successful', 'success');
        localStorage.setItem('loggedInUserId', user.uid);
        // Redirect to a dashboard or main page if needed
        window.location.href = 'complaints.html';
      })
      .catch((error) => {
        const errorCode = error.code;
        if (errorCode === 'auth/wrong-password') {
          alert('Incorrect Email or Password', 'error');
        } else if (errorCode === 'auth/user-not-found') {
          alert('Account does not exist', 'error');
        } else {
          alert('Login failed', 'error');
        }
      });
  });
}
