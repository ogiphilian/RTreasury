import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import {
  getStorage,
  getDownloadURL,
  ref,
  uploadBytes
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-storage.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Expose only client SDK handles for the existing no-build web app.
window.rtreasuryFirebase = {
  app,
  auth,
  db,
  storage,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  getDownloadURL,
  ref,
  uploadBytes
};
window.rtreasuryFirebase.uploadEvidence = async (file, transactionId) => {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100);
  const objectRef = ref(storage, "rts/rt04-rw08/transactions/" + transactionId + "/" + Date.now() + "-" + safeName);
  const result = await uploadBytes(objectRef, file, { contentType: file.type });
  return getDownloadURL(result.ref);
};
window.dispatchEvent(new CustomEvent("rtreasury-firebase-ready"));
let initialAuthEventSeen = false;
const authInitFallback = setTimeout(() => {
  if (!initialAuthEventSeen && !auth.currentUser && typeof window.startRtreasurySession === "function") {
    window.startRtreasurySession(null);
  }
}, 5000);
onAuthStateChanged(auth, user => {
  initialAuthEventSeen = true;
  clearTimeout(authInitFallback);
  if (typeof window.startRtreasurySession === "function") window.startRtreasurySession(user);
});
