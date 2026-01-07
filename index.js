const express = require('express');
const { initializeApp } = require('firebase/app');
const { getFirestore, doc, getDoc } = require('firebase/firestore');

const app = express();
const firebaseConfig = {
    apiKey: "AIzaSyBhkO4Vsa99QVpHRl7GSUMqaMSP3CxzO0Y",
    authDomain: "practica-tdaw.firebaseapp.com",
    projectId: "practica-tdaw",
    storageBucket: "practica-tdaw.firebasestorage.app",
    messagingSenderId: "595410513136",
    appId: "1:595410513136:web:14ce232de3005966386635"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

app.get('/', async(req, res) =>{
    try{
        const docRef = doc(db, "mensaje", "msg01");
        const docSnap = await getDoc(docRef);
        res.send(`<h1>Mensaje de Docker + Firebase: ${docSnap.data().texto}</h1>`);

    }catch(e){
        res.send("Error al conectar");
    }
});

app.listen(3000, () => console.log('Servidor en el puerto 3000'));