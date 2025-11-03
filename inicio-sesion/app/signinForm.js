import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.6.0/firebase-auth.js"
import { auth } from './firebase.js'
import { showMessage } from './showmessage.js'

const signInForm = document.querySelector('#login-form')

signInForm.addEventListener('submit' , async (e)=>{
    e.preventDefault()

    const email = signInForm['login-email'].value
    const password = signInForm['login-password'].value

try {
    const credentials =  await signInWithEmailAndPassword(auth, email, password)
    console.log(credentials)
    window.location.href = '/index-juego.html'
} catch (error) {
if(error.code === "auth/wrong-password"){
    showMessage('Contraseña incorrecta', 'error')
    } else if (error.code === "auth/user-not-found"){
        showMessage('Usuario no encontrado', 'error')
    } else if (error.code === "auth/network-request-failed"){
        showMessage('Error en el inicio de sesión, revisar datos', 'error')
    } else {(error.code === "auth/user-not-found")
        showMessage(error.message, 'error')
        
}
signInForm.reset();
}
})