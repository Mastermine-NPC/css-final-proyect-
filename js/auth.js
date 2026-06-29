import { auth, isFirebaseConfigured } from "./firebase-config.js";
import { createUserProfile } from "./firebase-service.js";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

function requireFirebase() {
  if (!isFirebaseConfigured) {
    throw new Error("Firebase no configurado.");
  }
}

function translateAuthError(error) {
  const messages = {
    "auth/email-already-in-use": "Correo ya registrado.",
    "auth/invalid-email": "Correo invalido.",
    "auth/weak-password": "Contrasena debil. Usa al menos 6 caracteres.",
    "auth/invalid-credential": "Credenciales incorrectas.",
    "auth/wrong-password": "Credenciales incorrectas.",
    "auth/too-many-requests": "Demasiados intentos. Intenta mas tarde."
  };
  return messages[error.code] || error.message || "Ocurrio un error de autenticacion.";
}

export async function registerUser(userData) {
  try {
    requireFirebase();
    const credential = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
    await updateProfile(credential.user, { displayName: userData.name });
    await createUserProfile(credential.user.uid, {
      name: userData.name,
      email: userData.email,
      campus: userData.campus,
      career: userData.career
    });
    return credential.user;
  } catch (error) {
    throw new Error(translateAuthError(error));
  }
}

export async function loginUser(email, password, rememberSession) {
  try {
    requireFirebase();
    await setPersistence(auth, rememberSession ? browserLocalPersistence : browserSessionPersistence);
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return credential.user;
  } catch (error) {
    throw new Error(translateAuthError(error));
  }
}

export async function logoutUser() {
  requireFirebase();
  await signOut(auth);
}

export function observeAuth(callback) {
  if (!isFirebaseConfigured) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function resetPassword(email) {
  try {
    requireFirebase();
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    throw new Error(translateAuthError(error));
  }
}

export function getCurrentUser() {
  return isFirebaseConfigured ? auth.currentUser : null;
}
