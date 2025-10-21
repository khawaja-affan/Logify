function getUsersFromLocalStorage() {
  const storedUsers = localStorage.getItem("users");


  return storedUsers ? JSON.parse(storedUsers) : [];


}

function    saveUsersToLocalStorage(users) {
  localStorage.setItem ("users", JSON.stringify(users));
}

let users = getUsersFromLocalStorage();

function  registerUser() {

  const username = document.getElementById("username").value;

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  const confirmPassword = document.getElementById("confirmPassword").value;

  const phoneNumber = document.getElementById("phoneNumber").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match");

    return;

  }

  if (users.some(user => user.email === email)) {

    alert("Email already registered");
    return;
  }

  if (users.some(user => user.phoneNumber === phoneNumber)) {
    alert("Phone number already registered");
    return;
  }

  const newUser = {


    id: Date.now(),
    username,
    email,
              password,
    phoneNumber,


  };

  users.push(newUser);

  saveUsersToLocalStorage(users);
  alert("Registration Successful");

  document.getElementById("registrationForm").reset();
  
  window.location.href  = "login.html";

}

function login() {
  const loginEmail = document.getElementById("loginEmail").value;
  const loginPassword = document.getElementById("loginPassword").value;

  const user = users.find(u => u.email === loginEmail && u.password === loginPassword);

  if (!user) {
    alert("Invalid email or password");
    return;
  }

  localStorage.setItem
  ("loggedInUser", JSON.stringify(user));

  window.location.href = "welcome.html";



}
