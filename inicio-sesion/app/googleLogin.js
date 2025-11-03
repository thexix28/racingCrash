import { GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/10.6.0/firebase-auth.js"
import { auth } from './firebase.js'
import { showMessage } from './showmessage.js'


const googleButton = document.querySelector('#googleLogin')

googleButton.addEventListener('click' , async(e)=>{

    const provider= new GoogleAuthProvider()

try {
    const credentials=  await signInWithPopup(auth, provider)
console.log(credentials)
showMessage('Bienvenido' + credentials.user.displayName, 'success')
} catch (error) {
    if (error.code === 'auth/network-request-failed'){
        showMessage("Correo Invalido", "error")}
    console.log(error)
}
})