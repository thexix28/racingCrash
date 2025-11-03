import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.6.0/firebase-auth.js"
import { auth } from '../app/firebase.js'
import { loginCheck } from '../app/loginCheck.js'
import { getDocs, collection} from "https://www.gstatic.com/firebasejs/10.6.0/firebase-firestore.js"


import '../app/logout.js'
import '../app/firebase.js'
import '../app/signupform.js'
import '../app/loginform.js'
import '../app/signinForm.js'
import '../app/googleLogin.js'
import './animacion.js'


onAuthStateChanged(auth, async (user) =>{

if (user) {
    loginCheck(user)
}else {
    loginCheck(user)
}

})