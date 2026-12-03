import { db } from '../config/firebase.js';
import { collection, getDocs, getDoc, addDoc, deleteDoc, doc } from 'firebase/firestore';

const materialsCollection = collection(db, 'materials');

export const getAllMaterialsModel = async () => {
  const snapshot = await getDocs(materialsCollection);
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data()
  }));
};

export const getMaterialByIdModel = async (id) => {
  const docRef = doc(db, 'materials', id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) {
    return null;
  }
  return {
    id: docSnap.id,
    ...docSnap.data()
  };
};

export const createMaterialModel = async (materialData) => {
  const docRef = await addDoc(materialsCollection, materialData);
  return {
    id: docRef.id,
    ...materialData
  };
};

export const deleteMaterialModel = async (id) => {
  const docRef = doc(db, 'materials', id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) {
    return false;
  }
  await deleteDoc(docRef);
  return true;
};