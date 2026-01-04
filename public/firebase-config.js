// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBtq1iqWGG7p192wjhWc2Iavexn5Vlk3nE",
  authDomain: "x-computer-practicals.firebaseapp.com",
  projectId: "x-computer-practicals",
  storageBucket: "x-computer-practicals.firebasestorage.app",
  messagingSenderId: "471941594861",
  appId: "1:471941594861:web:70ac4ad28f117ac9f596e4",
  measurementId: "G-XE1S60MR41"
};

// Initialize Firebase
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    
    // Initialize Analytics (optional)
    if (typeof firebase.analytics !== 'undefined') {
        const analytics = firebase.analytics();
        console.log('Firebase Analytics initialized');
    }
    
    console.log('Firebase initialized successfully');
} else {
    console.error('Firebase SDK not loaded');
}


