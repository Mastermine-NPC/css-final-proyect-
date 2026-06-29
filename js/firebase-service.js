import { db, isFirebaseConfigured, storage } from "./firebase-config.js";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

function requireFirebase() {
  if (!isFirebaseConfigured) {
    throw new Error("Firebase no configurado. Actualiza js/firebase-config.js con los datos de Firebase Console.");
  }
}

function requireValue(value, name) {
  if (!value) {
    throw new Error(`El parametro ${name} es obligatorio.`);
  }
}

function mapProduct(docSnapshot) {
  return {
    id: docSnapshot.id,
    ...docSnapshot.data()
  };
}

export async function getProducts() {
  requireFirebase();
  const productsQuery = query(collection(db, "products"), where("status", "==", "available"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(productsQuery);
  return snapshot.docs.map(mapProduct);
}

export async function getFeaturedProducts() {
  requireFirebase();
  const productsQuery = query(collection(db, "products"), where("status", "==", "available"), where("featured", "==", true), limit(6));
  const snapshot = await getDocs(productsQuery);
  return snapshot.docs.map(mapProduct);
}

export async function getProductById(id) {
  requireFirebase();
  requireValue(id, "id");
  const snapshot = await getDoc(doc(db, "products", id));
  return snapshot.exists() ? mapProduct(snapshot) : null;
}

export async function createProduct(productData) {
  requireFirebase();
  requireValue(productData?.sellerId, "sellerId");
  requireValue(productData?.title, "title");
  const payload = {
    ...productData,
    status: productData.status || "available",
    featured: Boolean(productData.featured),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };
  const reference = await addDoc(collection(db, "products"), payload);
  return reference.id;
}

export async function updateProduct(id, productData) {
  requireFirebase();
  requireValue(id, "id");
  await updateDoc(doc(db, "products", id), {
    ...productData,
    updatedAt: serverTimestamp()
  });
}

export async function deleteProduct(id) {
  requireFirebase();
  requireValue(id, "id");
  await deleteDoc(doc(db, "products", id));
}

export async function getProductsBySeller(userId) {
  requireFirebase();
  requireValue(userId, "userId");
  const productsQuery = query(collection(db, "products"), where("sellerId", "==", userId), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(productsQuery);
  return snapshot.docs.map(mapProduct);
}

export async function createUserProfile(userId, userData) {
  requireFirebase();
  requireValue(userId, "userId");
  await setDoc(doc(db, "users", userId), {
    ...userData,
    updatedAt: serverTimestamp(),
    createdAt: serverTimestamp()
  });
}

export async function getUserProfile(userId) {
  requireFirebase();
  requireValue(userId, "userId");
  const snapshot = await getDoc(doc(db, "users", userId));
  return snapshot.exists() ? snapshot.data() : null;
}

export async function sendContactMessage(data) {
  requireFirebase();
  requireValue(data?.email, "email");
  requireValue(data?.message, "message");
  const reference = await addDoc(collection(db, "contacts"), {
    ...data,
    createdAt: serverTimestamp()
  });
  return reference.id;
}

export async function uploadProductImage(file, userId) {
  requireFirebase();
  requireValue(file, "file");
  requireValue(userId, "userId");
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("La imagen debe ser JPG, PNG o WEBP.");
  }
  if (file.size > MAX_IMAGE_SIZE) {
    throw new Error("La imagen no debe superar 5 MB.");
  }
  const imagePath = `products/${userId}/${Date.now()}-${file.name}`;
  const imageRef = ref(storage, imagePath);
  await uploadBytes(imageRef, file);
  return {
    imageURL: await getDownloadURL(imageRef),
    imagePath
  };
}

export async function deleteProductImage(imagePath) {
  requireFirebase();
  requireValue(imagePath, "imagePath");
  await deleteObject(ref(storage, imagePath));
}
