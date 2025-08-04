//allow us to do some mutations on service side 

import { getApps, initializeApp,cert } from "firebase-admin/app"
import {getAuth} from "firebase-admin/auth";
import {getFirestore} from "firebase-admin/firestore";

const initFirebaseAdmin = () =>{
    const apps = getApps();
    if(!apps.length){
        initializeApp({
            credential: cert({
                projectId: process.env.FIREBASE_PROJECT_ID,
                clientEmail:process.env.FIREBASE_CLIENT_EMAIL,
                privateKey:process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n")
            })
        })
    }
    return {
        auth: getAuth(),
        db:getFirestore()
    }
}

export const {auth, db} = initFirebaseAdmin();



// for auth code look for :-
// https://firebase.google.com/docs/admin/setup?_gl=1*ecweaj*_up*MQ..&gclid=Cj0KCQjwtMHEBhC-ARIsABua5iQsfvKhCUrodq9cN9MugAPFBa8OYATZwO0DkbdQ6gkjNLfex5MGiqgaAnusEALw_wcB&gclsrc=aw.ds&gbraid=0AAAAADpUDOinZKW5w2F5wAIHuwWaGGYJE