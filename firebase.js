// ================================
// CARREGA FIREBASE (SEM document.write)
// ================================
let script1 = document.createElement("script");
script1.src = "https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js";

let script2 = document.createElement("script");
script2.src = "https://www.gstatic.com/firebasejs/8.10.0/firebase-database.js";

// Quando as bibliotecas carregarem, inicializa o Firebase
script2.onload = () => {
    console.log("Inicializando Firebase...");

    firebase.initializeApp({
        apiKey: "AIzaSyA4mxV8XPkfT3J4sUpKoKvWJV_jv5FVFQ",
        authDomain: "horarios-eetepa-a2f6e.firebaseapp.com",
        databaseURL: "https://horarios-eetepa-a2f6e-default-rtdb.firebaseio.com",
        projectId: "horarios-eetepa-a2f6e",
        storageBucket: "horarios-eetepa-a2f6e.appspot.com",
        messagingSenderId: "115690572885",
        appId: "1:115690572885:web:b0656c2fa19997ca1488bd"
    });

    window.db = firebase.database();

    console.log("🔥 Firebase carregado com sucesso!", window.db);
};

script1.onload = () => {
    document.head.appendChild(script2);
};

script2.onload = () => {
    console.log("Inicializando Firebase...");
    firebase.initializeApp(firebaseConfig);
    window.db = firebase.database();
    console.log("🔥 Firebase carregado com sucesso!", window.db);

    // Agora que o Firebase carregou, carregamos o main.js
    let scriptMain = document.createElement("script");
    scriptMain.src = "main.js";
    document.body.appendChild(scriptMain);
};
