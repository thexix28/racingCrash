import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.6.0/firebase-auth.js"
import { auth, db, collection, addDoc, getDocs, query, where } from './firebase.js'
import { showMessage } from './showmessage.js'



const signupForm = document.querySelector('#signup-form')
const dragAndDrop= document.querySelector('#dragAndDrop')
//const Firebase= new db()

signupForm.addEventListener('submit' , async (e)=>{
e.preventDefault()

const email = signupForm['signup-email'].value
const password = signupForm['signup-password'].value
const name = signupForm['signup-name'].value
const lastname = signupForm['signup-lastname'].value
const username = signupForm['signup-username'].value

//console.log(email, password)

try {
  let userExists = await verificarUser(username, email);
  console.log(userExists);
  if(!userExists.email && !userExists.username){
    //console.log("entre a registrar")
    const usuarioFirestore = {email: email, username: username, password: password, name: name, lastName: lastname };
    registrarFirestore(usuarioFirestore);
    const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
    showMessage ("Bienvenido  " + userCredentials.user.email , 'success')
  }
  else{
    //console.log("entre a rechazo")

    if(userExists.email && userExists.username){
      showMessage("Ese username y ese correo ya están siendo utilizado", "error");
    }

    else if(userExists.email){
      showMessage("Ese correo ya está siendo utilizado", "error");
    }

    else{
      showMessage("Ese username ya está siendo utilizado", "error");  
    }
  }


} catch (error) {

  if (error.code === 'auth/network-request-failed'){
      showMessage("Correo Invalido", "error")
  } else  if (error.code === 'auth/weak-password'){
      showMessage("Contraseña muy debil", "error")
  } else  if (error.code === 'auth/email-already-in-use'){
      showMessage("Este correo ya está siendo utilizado", "error")
  } 
}


signupForm.reset();
});



const verificarUser = async (username, email)=>{

  let userExists = {
    username: false,
    email: false
  };

  const queryUsername = query(
      collection(db, "users"),
      where("username", '==', username))

  const querySnapshotUsername = await getDocs(queryUsername);
  querySnapshotUsername.forEach((doc) => {
    console.log(doc.data())
      userExists.username = true;
  });  

  const queryEmail = query(
    collection(db, "users"),
    where("email", '==', email))

  const querySnapshotEmail = await getDocs(queryEmail);
  querySnapshotEmail.forEach((doc) => {
    console.log(doc.data())
      userExists.email = true;
  });

  //console.log(userExists);
  return userExists;
}
const registrarFirestore = (user)=>
{
addDoc(collection(db, "users"), user);
}

signupForm.addEventListener('input', (e) => {
  const input = e.target;
  if (input.value !== '') {
    input.classList.remove('is-invalid');
  }
});

signupForm.addEventListener('submit', (e) => {
  const emailInput = signupForm['signup-email'];
  const passwordInput = signupForm['signup-password'];
  const nameInput = signupForm['signup-name'];
  const lastnameInput = signupForm['signup-lastname'];
  const username = signupForm['signup-username']

  if (emailInput.value === '') {
    emailInput.classList.add('is-invalid');
    e.preventDefault();
  }

  if (passwordInput.value === '') {
    passwordInput.classList.add('is-invalid');
    e.preventDefault();
  }

  if (nameInput.value === '') {
    nameInput.classList.add('is-invalid');
    e.preventDefault();
  }

  if (lastnameInput.value === '') {
    lastnameInput.classList.add('is-invalid');
    e.preventDefault();

    if (username.value === '') {
      username.classList.add('is-invalid');
      e.preventDefault();
    }

    if (!emailInput.value.match(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)) {
      emailInput.classList.add('is-invalid');
      e.preventDefault();
    }
  
    if (passwordInput.value.length < 8) {
      passwordInput.classList.add('is-invalid');
      e.preventDefault();
    }
  
    if (nameInput.value.length < 3) {
      nameInput.classList.add('is-invalid');
      e.preventDefault();
    }
  
    if (lastnameInput.value.length < 3) {
      lastnameInput.classList.add('is-invalid');
      e.preventDefault();
    }
  }
});

document.addEventListener('DOMContentLoaded', function () {
  const nameInput = document.getElementById('signup-name');
  const lastnameInput = document.getElementById('signup-lastname');

  nameInput.addEventListener('input', validateName);
  lastnameInput.addEventListener('input', validateLastName);

  function validateName() {
    const value = nameInput.value.trim();
    const isValid = /^[a-zA-Z]+$/.test(value);
    updateValidation(nameInput, isValid);
  }

  function validateLastName() {
    const value = lastnameInput.value.trim();
    const isValid = /^[a-zA-Z]+$/.test(value);
    updateValidation(lastnameInput, isValid);
  }

  function updateValidation(inputElement, isValid) {
    if (isValid) {
      inputElement.classList.remove('is-invalid');
    } else {
      inputElement.classList.add('is-invalid');
    }
  }
});

dragAndDrop.addEventListener("dragover",(e)=>{ 
  e.preventDefault(); 
  dragAndDrop.classList.add("dragAndDrop"); 
}) 


dragAndDrop.addEventListener("dragleave",(e)=>{ 
  dragAndDrop.classList.remove("dragAndDrop"); 
}); 


dragAndDrop.addEventListener("drop",(e)=>{ 
  e.preventDefault(); 

  //console.log(archivos); 
  dragAndDrop.classList.remove("dragAndDrop"); 
})


