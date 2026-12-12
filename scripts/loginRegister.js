
let leftMargin = 0;
let swipeToRegisterFormBtn = document.getElementById('swipe-to-register-form-btn');
let swipeToLoginFormBtn = document.getElementById('swipe-to-login-form-btn');

addMargin();

swipeToRegisterFormBtn.addEventListener("click", ()=>{
  leftMargin = leftMargin - 300;
  addMargin();
});

swipeToLoginFormBtn.addEventListener("click", ()=>{
  leftMargin = leftMargin + 300;
  addMargin();
});

function addMargin(){
  document.getElementById('child-container').style.marginLeft = leftMargin + "px";
}

// LOGIKA

let users = JSON.parse(localStorage.getItem("users"));

if(users === null){
  users = [];
}

let inputsRegister = document.querySelectorAll('#form-register input');

const registerBtn = document.getElementById('register-btn');
let password = null;
let repeatedPassword = null;
const errorMsgs = document.querySelectorAll('#form-register .error-msg');

registerBtn.addEventListener("click", ()=>{
  if(checkInputs()){
    createUser();
  }
});

function checkInputs(){

  console.log('*************');
  for(const i of inputsRegister){
    let inputValue = i.value.trim();
    // Brisanje praznih mesta
    inputValue = checkBlankSpace(inputValue);
    // Minimalno 5 karaktera
    if(checkInputValueLength(inputValue)){
      i.nextElementSibling.innerHTML = "Morate uneti minimalno <br> 5 karaktera!";
      i.classList.add('wrongInput');
      continue;
    }
    else{
      i.nextElementSibling.innerHTML = "";
    }

    // Provera inputa pojedinacno

    // Name Surname:
    checkNameSurname(i);

    // Username: 
    checkUsername(i);

    // Email:
    checkEmail(i);

    // Password
    checkPassword(i);

    // Repeated password
    checkRepeatedPassword(i);

    if(password !== repeatedPassword){
      const inputPassword = document.getElementById('lozinka');
      const inputRepeatedPassword = document.getElementById('ponoviLozinku');
      inputRepeatedPassword.nextElementSibling.innerHTML = "Niste uspesno ponovili lozinku!";
      inputRepeatedPassword.classList.add('wrongInput');
      inputPassword.classList.add('wrongInput');
    }
    
    if(i.nextElementSibling.innerHTML === ""){
      i.classList.remove('wrongInput');
    }
    
  }
  let everyInputIsOk = true;
  for(const msg of errorMsgs){
    if(msg.innerHTML !== ""){
      everyInputIsOk = false;
    }
  }
  
  if(everyInputIsOk){
    return true;
  }
}

// Function for creating user
function createUser(){
  let nameSurname = document.getElementById('imePrezime').value;
  let username = document.getElementById('korisnickoIme').value;
  let email = document.getElementById('emailAdresa').value;
  let password = document.getElementById('lozinka').value;
  let user = {
    "id": users.length + 1,
    "nameSurname": nameSurname,
    "username": username,
    "email": email,
    "password": password,
    "favoriteBooks": [],
    "cart": [],
    "orders": [], 
    "address": {
        "street": null,
        "city": null,
        "postalCode": null,
        "phone": null
    }
  }; 
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  console.log(users);
  const successfullRegisterModal = document.getElementById('successfull-register-modal');
  successfullRegisterModal.style.display = "block";
  setTimeout(() => {
    successfullRegisterModal.style.display = "none";
  }, 3000);
}

// Length method
function checkInputValueLength(inputValue, nameSurname = false){
  if(nameSurname){
    if(inputValue.length > 2){
      return true;
    }
    else{
      return false;
    }
  }
  if(inputValue.length > 4){
    return false;
  }
  return true;
}

// Blank fields
function checkBlankSpace(inputValue){
  let result = "";
  for(let i=0; i<inputValue.length; i++){
    if(inputValue[i]===" "&& inputValue[i-1]===" "){
      continue;
    }
    else{
      result = result.concat(inputValue[i]);
    }
  }
  return result;
}

// NameSurname
function checkNameSurname(i){
  if(i.name === "ime_prezime"){
    const ime = i.value.split(' ')[0];
    if(!checkInputValueLength(ime, true)){
      i.nextElementSibling.innerHTML = "Ime mora biti <br> duze od 3 karaktera";
      return;
    }
    const prezime = i.value.split(' ')[1];
    if(!prezime){
      i.nextElementSibling.innerHTML = "Niste uneli prezime!";
      return;
    }
    if(!checkInputValueLength(prezime, true)){
      i.nextElementSibling.innerHTML = "Prezime mora biti <br> duze od 3 karaktera";
      return;
    }
  }
}

// Username
function checkUsername(i){
  if(i.name === "korisnicko_ime"){
    for(const u of users){
      if(u.username === i.value){
        i.nextElementSibling.innerHTML = "Korisnik sa ovim <br> imenom vec postoji!"
        return;
      }
    }
  }
}

// Email
function checkEmail(i){
  if(i.name === "email"){
    if(i.value.includes(" ")){
      i.nextElementSibling.innerHTML = "Email nije ispravan!";
      return;
    }
    let domain = i.value.split('@')[1];
    console.log(domain);
    if(!domain || !domain.includes('.')){
      i.nextElementSibling.innerHTML = "Email nije ispravan!"
      return;
    }
    for(const u of users){
      if(u.email === i.value){
        i.nextElementSibling.innerHTML = "Korisnik sa ovim emailom <br>vec postoji!"
        return;
      }
    }
  }
}

// Password
function checkPassword(i){
  if(i.name === "lozinka"){
    password = i.value;
  }
}

// Repeated Password 
function checkRepeatedPassword(i){
  if(i.name === "ponovi_lozinku"){
    repeatedPassword = i.value;
  }
}

// Guest mode
let loginAsGuestStatment = false;
let loginAsGuestBtn = document.getElementById('login-as-guest-btn');
loginAsGuestBtn.addEventListener("click", ()=>{
  loginAsGuestStatment = true;
  localStorage.setItem('guest', JSON.stringify(loginAsGuestStatment));
  window.location.href = "../index.html";
});

// Login part
const loginBtn = document.getElementById('login-btn');
loginBtn.addEventListener("click", ()=>{
  const emailLogin = document.getElementById('emailLogin').value;
  const passwordLogin = document.getElementById('lozinkaEmail').value;
  if(userExists(emailLogin) === passwordLogin){
    let user =  null;
    for(const u of users){
      if(u.email === emailLogin){
        user = u;
        break;
      }
    }
    console.log(user);
    // let userSuccesfullyLogged = true;
    localStorage.setItem("loggedUser", JSON.stringify(user));
    window.location.href = "../index.html";
  }
  else{
    console.log('Email ili lozinka nisu ispravni!');
  }
});

function userExists(email){
  for(const u of users){
    if(u.email === email){
      return u.password;
    }
  }
}

