// lib/courses.js
import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  serverTimestamp,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "./firebase";

/**
 * createCourse - create a course document (teacher-only usage)
 * @param {Object} param0
 * @returns {string} id of created course
 */
export async function createCourse({ title, description, teacherId }) {
  const ref = await addDoc(collection(db, "courses"), {
    title,
    description,
    teacherId,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/**
 * useCourses - real-time hook returning array of courses
 */
export function useCourses() {
  const [courses, setCourses] = useState([]);
  useEffect(() => {
    const q = query(collection(db, "courses"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) =>
      setCourses(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    return () => unsub();
  }, []);
  return courses;
}