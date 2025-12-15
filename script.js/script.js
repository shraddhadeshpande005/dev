
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
  import {getDatabase, ref, set, get,child}from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBOfASvfOw_FQC0nehMFjzwaWi6XL_W1NY",
    authDomain: "devops-project-8936b.firebaseapp.com",
    databaseURL: "https://devops-project-8936b-default-rtdb.firebaseio.com",
    projectId: "devops-project-8936b",
    storageBucket: "devops-project-8936b.firebasestorage.app",
    messagingSenderId: "595380506654",
    appId: "1:595380506654:web:b70b00e6c540f722691e0f",
    measurementId: "G-NKZLE71H87"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
    const db = getDatabase();
    document.getElementById("send message").addEventListener('click',function(e){
        set(ref(db,'user/' +document.getElementById("Name").value),
    {
        name: document.getElementById("Name").value,
        email:document.getElementById("Email").value,
        message:document.getElementById("Message").value
    });
    alert("messagage has sent succesfully"); 
    });