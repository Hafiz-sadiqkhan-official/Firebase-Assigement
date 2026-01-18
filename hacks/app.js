import {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  signInWithPopup,
  googleProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  onAuthStateChanged
} from "./firebase.js";

// // Redirect after login
// onAuthStateChanged(auth, (user) => {
//   if (user) {
//     window.location.href = "dashboard.html";
//   }
// });

// Signup
signupBtn.onclick = () => {
  createUserWithEmailAndPassword(auth, email.value, password.value)
    .then(() => alert("Signup success"))
    .catch(e => alert(e.message));
};

// Login
loginBtn.onclick = () => {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => alert("Login success"))
    .catch(e => alert(e.message));
};

// Google login
googleBtn.onclick = () => {
  signInWithPopup(auth, googleProvider);
};

// Email verify
verifyBtn.onclick = () => {
  if (auth.currentUser) {
    sendEmailVerification(auth.currentUser);
    alert("Verification email sent");
  }
};

// Logout
logoutBtn.onclick = () => {
  signOut(auth);
};

// Phone auth
window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
  size: "normal",
});

phoneBtn.onclick = () => {
  const phone = document.getElementById("phone").value;
  signInWithPhoneNumber(auth, phone, window.recaptchaVerifier)
    .then((confirmationResult) => {
      const code = prompt("Enter OTP:");
      return confirmationResult.confirm(code);
    })
    .catch(err => alert(err.message));
};
