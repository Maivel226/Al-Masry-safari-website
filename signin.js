const usernamePattern = /^[a-zA-Z0-9]{5,}$/; 
const emailPattern = /^[a-zA-Z0-9]{4,}@.*(gmail\.com|yahoo\.com)$/; 
const passwordPattern = /^(?=.*[A-Z]).{4,}$/; 

// document.getElementById('signInForm').addEventListener('submit', function(event) {
//   event.preventDefault(); 

//   const username = document.getElementById('user').value;
//   const password = document.getElementById('passwordSignIn').value;
//   const storedUser = localStorage.getItem(username);
//   if (storedUser) {
//     const userData = JSON.parse(storedUser);
//     if (userData.password === password) {
//       alert('Sign In successful!');
//     } else {
//       alert('Invalid password.');
//     }
//   } else {
//     alert('Username not found.');
//   }
// });

document.getElementById('signUpForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const username = document.getElementById('userSignUp').value;
  const email = document.getElementById('emailSignUp').value;
  const password = document.getElementById('passwordSignUp').value;

  var user =document.getElementById("user").value
  
  if (!usernamePattern.test(username)) {
    alert('Username must be exactly 5 characters long and can only contain letters and numbers.');
    return; 
  }

  
  if (!emailPattern.test(email)) {
    alert('Email must start with 4 letters , numbers and end with either gmail.com or yahoo.com.');
    return; 
  }

  
  if (!passwordPattern.test(password)) {
    alert('Password must be at least 4 characters long and start with a capital letter.');
    return; 
  }

 
  // const userData = { username: username};
  localStorage.setItem('username', username);
  alert('Sign Up successful!');
  toggleForms(); 
});

function toggleForms() {
  const signInForm = document.getElementById('signInForm');
  const signUpForm = document.getElementById('signUpForm');
  signInForm.classList.toggle('hidden');
  signUpForm.classList.toggle('hidden');
}
document.getElementById('signInForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent form submission
  const usernamesign = document.getElementById('user').value;
  // const passwordsign = document.getElementById('passwordSignIn').value;

  // Retrieve stored data
  const storedUsername = localStorage.getItem('username');
  console.log(storedUsername);
  
  const storedPassword = localStorage.getItem('password');
console.log(storedPassword);

  // Check if the entered credentials match the stored ones
  if ( usernamesign == storedUsername) {
    // Redirect to the home page
    location.assign("home.html")
  } else {
    // Alert user that credentials are incorrect
    alert('Incorrect username or password. Please try again.');
  }
});

document.getElementById('signUpForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent form submission
  const username = document.getElementById('userSignUp').value;
  const email = document.getElementById('emailSignUp').value;
  const password = document.getElementById('passwordSignUp').value;
  // const termsCheckbox = document.getElementById('termsCheckbox').checked;
  
  function signOut() {
    localStorage.removeItem("username")
    location.assign("signin.html")
  }
  if (username && email && password) {
    // Store the new user's data in local storage
    localStorage.setItem('username', username);
    localStorage.setItem('password', password);

    // Redirect to the home page
    window.location.href = 'signin.html';
  } else {
    // Alert user to check the terms checkbox
    alert('Please agree to the Terms & Conditions before proceeding.');
  }
});