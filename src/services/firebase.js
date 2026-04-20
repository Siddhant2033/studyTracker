import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA0Cohkm2kpT8FMXCpDrfldxwuGiGiKKd4",
  authDomain: "prepzone-593ab.firebaseapp.com",
  projectId: "prepzone-593ab",
  storageBucket: "prepzone-593ab.firebasestorage.app",
  messagingSenderId: "1049945464621",
  appId: "1:1049945464621:web:ee5369f9c9de44424fbda4",
  measurementId: "G-4F9V10EMTG"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);