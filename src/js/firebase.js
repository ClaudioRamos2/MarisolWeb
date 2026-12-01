import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from "firebase/firestore";

const app = initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
});

const db = getFirestore(app);

function generarNumeroPedido() {
  const f = new Date();
  const fecha = `${f.getFullYear()}${String(f.getMonth() + 1).padStart(2, "0")}${String(f.getDate()).padStart(2, "0")}`;
  const azar = Math.floor(1000 + Math.random() * 9000);
  return `PED-${fecha}-${azar}`;
}

export async function guardarPedido(datos) {
  const numero = generarNumeroPedido();
  await addDoc(collection(db, "pedidos"), {
    ...datos,
    numero,
    estado: "pendiente",
    creadoEn: serverTimestamp(),
  });
  return numero;
}

export async function guardarTestimonio({ nombre, mensaje, calificacion }) {
  await addDoc(collection(db, "testimonios"), {
    nombre,
    mensaje,
    calificacion,
    aprobado: false,
    creadoEn: serverTimestamp(),
  });
}

export async function obtenerTestimonios() {
  const q = query(
    collection(db, "testimonios"),
    where("aprobado", "==", true),
    limit(12)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}