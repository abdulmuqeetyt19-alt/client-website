const firebaseConfig = {
  apiKey: "AIzaSyBXzuouhDOMdbM-gN0Idt9FGFuWXOXDXqA",
  authDomain: "final-fmp-37852.firebaseapp.com",
  databaseURL: "https://final-fmp-37852-default-rtdb.firebaseio.com",
  projectId: "final-fmp-37852",
  storageBucket: "final-fmp-37852.firebasestorage.app",
  messagingSenderId: "472327543230",
  appId: "1:472327543230:web:e12f9af9a35f4424adc1ef"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
var db=firebase.database()