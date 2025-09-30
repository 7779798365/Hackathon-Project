// app/signup/page.jsx
"use client";

import { useState } from "react";                         // ✅ required for state
import { useRouter } from "next/navigation";              // ✅ navigation
import { auth, db } from "../../lib/firebase";            // ✅ your firebase init
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth"; // ✅ auth functions
import { setDoc, doc, serverTimestamp } from "firebase/firestore"; // ✅ firestore

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  // ---------- Email signup ----------
  async function handleEmailSignup(e) {
    e.preventDefault();
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCred.user;

      await setDoc(doc(db, "users", user.uid), {
        name,
        email: user.email,
        role: "student",
        enrolledCourses: [],
        createdAt: serverTimestamp()
      });

      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  // ---------- Google signup ----------
  async function handleGoogle() {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      await setDoc(
        doc(db, "users", user.uid),
        {
          name: user.displayName || "",
          email: user.email,
          role: "student",
          enrolledCourses: [],
          createdAt: serverTimestamp()
        },
        { merge: true }  // merge in case doc already exists
      );

      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: "2rem auto" }}>
      <h1>Sign up</h1>

      <form onSubmit={handleEmailSignup}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          required
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
          required
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          required
        />
        <button type="submit">Create account</button>
      </form>

      <hr />

      <button onClick={handleGoogle}>Continue with Google</button>
    </div>
  );
}
