// app/login/page.jsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../lib/firebase";


export default function LoginPage() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const router = useRouter();


async function handleSubmit(e) {
e.preventDefault();
try {
await signInWithEmailAndPassword(auth, email, password);
router.push("/dashboard");
} catch (err) {
console.error(err);
alert(err.message);
}
}


async function handleGoogle() {
try {
const provider = new GoogleAuthProvider();
await signInWithPopup(auth, provider);
router.push("/dashboard");
} catch (err) {
console.error(err);
alert(err.message);
}
}


return (
<div style={{ maxWidth: 420, margin: "2rem auto" }}>
<h1>Log in</h1>
<form onSubmit={handleSubmit}>
<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
<button type="submit">Log in</button>
</form>
<button onClick={handleGoogle}>Sign in with Google</button>
</div>
);
}