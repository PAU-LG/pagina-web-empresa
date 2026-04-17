// Pegue SU configuración de Firebase
  const firebaseConfig = {
    apiKey: "AIzaSyBJzhBe6aug-jiIWrIdohFfAQ0Vac7Kkoc",
    authDomain: "tareas-app-d3b3f.firebaseapp.com",
    projectId: "tareas-app-d3b3f",
    storageBucket: "tareas-app-d3b3f.firebasestorage.app",
    messagingSenderId: "992633633064",
    appId: "1:992633633064:web:c2d150982a30720653781d",
    measurementId: "G-CK1960SMMY"
  };

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();