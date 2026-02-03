import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCwIAsE5yF6j5546xxyeL8fVgnabuTTyY8",
    authDomain: "waste-management-system-b0f4e.firebaseapp.com",
    projectId: "waste-management-system-b0f4e",
    storageBucket: "waste-management-system-b0f4e.firebasestorage.app",
    messagingSenderId: "678030664502",
    appId: "1:678030664502:web:f4eced7d55bb75f6bd8997",
    measurementId: "G-KTN3FZJV6Y"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
