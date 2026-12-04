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
  apiKey: "AIzaSyDsKlGUEbghrrWwnAZINDQve46LSq9efCo",
  authDomain: "marisolweb.firebaseapp.com",
  projectId: "marisolweb",
  storageBucket: "marisolweb.firebasestorage.app",
  messagingSenderId: "594761018112",
  appId: "1:594761018112:web:68fa50b3f15717aa7521e5",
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
    aprobado: true, 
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

export async function guardarPregunta({ nombre, pregunta }) {
  await addDoc(collection(db, "preguntas"), {
    nombre,
    pregunta,
    aprobado: true, 
    creadoEn: serverTimestamp(),
  });
}

export async function obtenerPreguntas() {
  const q = query(
    collection(db, "preguntas"),
    where("aprobado", "==", true),
    limit(30)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function guardarRespuesta({ preguntaId, nombre, texto }) {
  await addDoc(collection(db, "respuestas"), {
    preguntaId,
    nombre,
    texto,
    aprobado: true,
    creadoEn: serverTimestamp(),
  });
}

export async function obtenerRespuestas() {
  const q = query(
    collection(db, "respuestas"),
    where("aprobado", "==", true),
    limit(300)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}